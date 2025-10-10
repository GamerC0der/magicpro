"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function PlaceholdersAndVanishInput({
  placeholders,
  onChange,
  onSubmit,
  theme = 'dark',
  externalValue,
  onValueChange,
  onSlashCommand,
}: {
  placeholders: string[];
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
  theme?: 'light' | 'dark';
  externalValue?: string;
  onValueChange?: (value: string) => void;
  onSlashCommand?: (command: string) => void;
}) {
  const [currentPlaceholder, setCurrentPlaceholder] = useState(0);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startAnimation = useCallback(() => {
    intervalRef.current = setInterval(() => {
      setCurrentPlaceholder((prev) => (prev + 1) % placeholders.length);
    }, 3000);
  }, [placeholders.length]);

  const handleVisibilityChange = useCallback(() => {
    if (document.visibilityState !== "visible" && intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    } else if (document.visibilityState === "visible") {
      startAnimation();
    }
  }, [startAnimation]);

  useEffect(() => {
    startAnimation();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [startAnimation, handleVisibilityChange]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const newDataRef = useRef<Array<{x: number; y: number; r: number; color: string}>>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const [internalValue, setInternalValue] = useState("");
  const [animating, setAnimating] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showSlashCommands, setShowSlashCommands] = useState(false);
  const [slashCommands] = useState(['/Images']);

  const value = externalValue !== undefined ? externalValue : internalValue;

  const draw = useCallback(() => {
    if (!inputRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 800;
    canvas.height = 800;
    ctx.clearRect(0, 0, 800, 800);
    const computedStyles = getComputedStyle(inputRef.current);

    const fontSize = parseFloat(computedStyles.getPropertyValue("font-size"));
    ctx.font = `${fontSize * 2}px ${computedStyles.fontFamily}`;
    ctx.fillStyle = "#FFF";
    ctx.fillText(value, 16, 40);

    const imageData = ctx.getImageData(0, 0, 800, 800);
    const pixelData = imageData.data;
    const newData: Array<{x: number; y: number; color: [number, number, number, number]}> = [];

    for (let t = 0; t < 800; t++) {
      const i = 4 * t * 800;
      for (let n = 0; n < 800; n++) {
        const e = i + 4 * n;
        if (
          pixelData[e] !== 0 &&
          pixelData[e + 1] !== 0 &&
          pixelData[e + 2] !== 0
        ) {
          newData.push({
            x: n,
            y: t,
            color: [
              pixelData[e],
              pixelData[e + 1],
              pixelData[e + 2],
              pixelData[e + 3],
            ],
          });
        }
      }
    }

    newDataRef.current = newData.map(({ x, y, color }) => ({
      x,
      y,
      r: 1,
      color: `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${color[3]})`,
    }));
  }, [value]);

  useEffect(() => {
    draw();
  }, [value, draw]);

  useEffect(() => {
    if (inputRef.current && externalValue !== undefined) {
      inputRef.current.value = externalValue;
    }
  }, [externalValue]);

  const animate = (start: number) => {
    const animateFrame = (pos: number = 0) => {
      requestAnimationFrame(() => {
        const newArr = [];
        for (let i = 0; i < newDataRef.current.length; i++) {
          const current = newDataRef.current[i];
          if (current.x < pos) {
            newArr.push(current);
          } else {
            if (current.r <= 0) {
              current.r = 0;
              continue;
            }
            current.x += Math.random() > 0.5 ? 1 : -1;
            current.y += Math.random() > 0.5 ? 1 : -1;
            current.r -= 0.05 * Math.random();
            newArr.push(current);
          }
        }
        newDataRef.current = newArr;
      });
    };
    animateFrame(start);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab" && showSlashCommands && slashCommands.length > 0) {
      e.preventDefault();
      const command = slashCommands[0]; 
      setInternalValue(command);
      onValueChange?.(command);
      onSlashCommand?.(command);
      setShowSlashCommands(false);
      return;
    }

    if (e.key === "Escape" && showSlashCommands) {
      setShowSlashCommands(false);
      return;
    }

    if (e.key === "Enter" && !animating) {
      vanishAndSubmit();
      if (onSubmit && inputRef.current?.form) {
        const fakeEvent = {
          preventDefault: () => {},
          target: inputRef.current.form,
          currentTarget: inputRef.current.form,
        } as unknown as React.FormEvent<HTMLFormElement>;
        onSubmit(fakeEvent);
      }
    }
  };

  const vanishAndSubmit = () => {
    setAnimating(true);
    setSubmitted(true);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    draw();

    const value = inputRef.current?.value || "";
    if (value && inputRef.current) {
      const maxX = newDataRef.current.reduce(
        (prev, current) => (current.x > prev ? current.x : prev),
        0
      );
      animate(maxX);
      setInternalValue("");
      onValueChange?.("");

      setTimeout(() => {
        setAnimating(false);
      }, 1000);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    vanishAndSubmit();
    onSubmit?.(e);
  };
  return (
    <form
      className={cn(
        "w-full relative max-w-xl mx-auto h-12 rounded-full overflow-hidden shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),_0px_1px_0px_0px_rgba(25,28,33,0.02),_0px_0px_0px_1px_rgba(25,28,33,0.08)] transition duration-200",
        theme === 'light'
          ? value ? "bg-gray-50" : "bg-white"
          : value ? "bg-zinc-700" : "bg-zinc-800"
      )}
      onSubmit={handleSubmit}
    >
      <canvas
        className={cn(
          "absolute pointer-events-none  text-base transform scale-50 top-[20%] left-2 sm:left-8 origin-top-left filter invert dark:invert-0 pr-20",
          !animating ? "opacity-0" : "opacity-100"
        )}
        ref={canvasRef}
      />
      <input
        onChange={(e) => {
          if (!animating) {
            const newValue = e.target.value;
            setInternalValue(newValue);
            onValueChange?.(newValue);
            onChange?.(e);

            setShowSlashCommands(newValue === "/");
          }
        }}
        onKeyDown={handleKeyDown}
        ref={inputRef}
        value={value}
        type="text"
        placeholder={submitted ? "Enter your prompt..." : ""}
        className={cn(
          "w-full relative text-sm sm:text-base z-50 border-none bg-transparent h-full rounded-full focus:outline-none focus:ring-0 pl-4 sm:pl-10 pr-4",
          theme === 'light' ? "text-black" : "text-white",
          animating && "text-transparent"
        )}
      />


      <div className="absolute inset-0 flex items-center rounded-full pointer-events-none">
        <AnimatePresence mode="wait">
          {!value && !submitted && (
            <motion.p
              initial={{
                y: 5,
                opacity: 0,
              }}
              key={`current-placeholder-${currentPlaceholder}`}
              animate={{
                y: 0,
                opacity: 1,
              }}
              exit={{
                y: -15,
                opacity: 0,
              }}
              transition={{
                duration: 0.3,
                ease: "linear",
              }}
              className={cn(
                "text-sm sm:text-base font-normal pl-4 sm:pl-12 text-left w-[calc(100%-2rem)] truncate",
                theme === 'light' ? "text-neutral-500" : "text-zinc-500"
              )}
            >
              {placeholders[currentPlaceholder]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Slash Command Suggestions */}
      <AnimatePresence>
        {showSlashCommands && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 w-full max-w-xl mx-auto z-50"
          >
            <div className={cn(
              "rounded-lg border shadow-lg overflow-hidden",
              theme === 'light'
                ? "bg-white border-gray-200"
                : "bg-zinc-800 border-zinc-700"
            )}>
              {slashCommands.map((command, index) => (
                <div
                  key={command}
                  className={cn(
                    "px-4 py-2 text-sm cursor-pointer flex items-center justify-between",
                    theme === 'light'
                      ? "text-gray-900 hover:bg-gray-50"
                      : "text-white hover:bg-zinc-700"
                  )}
                  onClick={() => {
                    setInternalValue(command);
                    onValueChange?.(command);
                    onSlashCommand?.(command);
                    setShowSlashCommands(false);
                    inputRef.current?.focus();
                  }}
                >
                  <span>{command}</span>
                  <span className={cn(
                    "text-xs px-2 py-1 rounded",
                    theme === 'light'
                      ? "bg-gray-100 text-gray-600"
                      : "bg-zinc-700 text-zinc-300"
                  )}>
                    Tab
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
