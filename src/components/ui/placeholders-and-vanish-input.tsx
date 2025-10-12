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
        "w-full relative max-w-xl mx-auto h-14 rounded-full overflow-hidden transition-all duration-300",
        "backdrop-blur-2xl border-2 shadow-2xl hover:shadow-3xl",
        theme === 'light'
          ? value
            ? "bg-white/20 hover:bg-white/30 border-white/30 hover:border-white/50"
            : "bg-white/15 hover:bg-white/25 border-white/25 hover:border-white/40"
          : value
            ? "bg-zinc-800/60 hover:bg-zinc-800/70 border-zinc-600/50 hover:border-zinc-500/60"
            : "bg-zinc-900/40 hover:bg-zinc-800/50 border-zinc-700/40 hover:border-zinc-600/50"
      )}
      onSubmit={handleSubmit}
    >
      <canvas
        className={cn(
          "absolute pointer-events-none text-base transform scale-50 top-[20%] left-2 sm:left-8 origin-top-left pr-20",
          "drop-shadow-lg filter transition-all duration-300",
          !animating ? "opacity-0 scale-0" : "opacity-100 scale-100",
          theme === 'light' ? "invert" : "invert-0"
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
          "w-full relative text-sm sm:text-base z-50 border-none h-full rounded-full focus:outline-none focus:ring-0 pl-4 sm:pl-10 pr-16",
          "placeholder:text-gray-400/70 focus:placeholder:text-gray-300/50 transition-all duration-300",
          theme === 'light' ? "text-gray-900 placeholder:text-gray-500/70" : "text-white placeholder:text-gray-300/70",
          animating && "text-transparent"
        )}
      />

      <a
        href="/edit"
        className={cn(
          "absolute right-2 top-1/2 transform -translate-y-1/2 z-50 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200",
          "hover:scale-110 active:scale-95",
          theme === 'light'
            ? "bg-white/20 hover:bg-white/30 text-gray-700 hover:text-gray-900"
            : "bg-zinc-700/50 hover:bg-zinc-600/70 text-white hover:text-gray-100"
        )}
        title="Open HTML Editor"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="16,18 22,12 16,6"></polyline>
          <polyline points="8,6 2,12 8,18"></polyline>
        </svg>
      </a>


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
