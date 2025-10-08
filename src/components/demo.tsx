"use client";

import { useState } from "react";
import { PlaceholdersAndVanishInput } from "@/components/ui/placeholders-and-vanish-input";
import { cn } from "@/lib/utils";

export function PlaceholdersAndVanishInputDemo() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [messages, setMessages] = useState<Array<{type: 'user' | 'ai', text: string}>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [usesTailwind, setUsesTailwind] = useState<boolean>(true);

  const placeholders = [
    "A landing page for CookIO, an AI cooking recipe site.",
    "Create a dashboard for project management with real-time collaboration.",
    "Design a mobile app interface for fitness tracking.",
    "Build an e-commerce store for handmade crafts.",
    "Develop a portfolio website for a photographer.",
    "Make a blog platform with modern design and SEO optimization.",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
  };
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = e.currentTarget.querySelector('input');
    const message = input?.value || "";
    console.log("submitted:", message);
    if (message.trim()) {
      setMessages(prev => [...prev, { type: 'user', text: message }]);
      setIsSubmitted(true);
      setIsLoading(true);
      setStreamingContent('');
      setTheme('dark');
      setUsesTailwind(true);

      try {
        const response = await fetch('/api/generate-html', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ message }),
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const reader = response.body?.getReader();
        const decoder = new TextDecoder();
        let accumulatedContent = '';
        let lastUpdateContent = '';
        let charCount = 0;
        let themeDetected = false;
        let tailwindDetected = false;

        const injectTailwindIfNeeded = (content: string, usesTailwind: boolean) => {
          if (!usesTailwind) return content;

          if (content.includes('tailwindcss.com') || content.includes('tailwind')) {
            return content;
          }

          if (content.includes('<head>')) {
            return content.replace('<head>', '<head>\n    <script src="https://cdn.tailwindcss.com"></script>');
          }

          if (content.includes('<html>')) {
            return content.replace('<html>', '<html>\n<head>\n    <script src="https://cdn.tailwindcss.com"></script>\n</head>');
          }

          return content;
        };

        const injectImageScript = (content: string) => {
          const imageScript = `
  <script>
    async function loadImages() {
      const imageElements = document.querySelectorAll('[data-image-query]');
      for (const element of imageElements) {
        const query = element.getAttribute('data-image-query');
        try {
          const response = await fetch('/api/search-images?q=' + encodeURIComponent(query));
          const data = await response.json();
          if (data.images && data.images.length > 0) {
            const imageUrl = data.images[Math.floor(Math.random() * data.images.length)];
            if (element.tagName.toLowerCase() === 'img') {
              element.src = imageUrl;
              element.classList.remove('hidden');
            } else {
              element.style.backgroundImage = 'url(' + imageUrl + ')';
            }
          }
        } catch (error) {
          console.error('Failed to load image:', error);
        }
      }
    }
    window.addEventListener('load', loadImages);
  </script>`;

          let processedContent = content.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');

          if (processedContent.includes('</body>')) {
            return processedContent.replace('</body>', imageScript + '\n</body>');
          } else if (processedContent.includes('<body>')) {
            return processedContent.replace('<body>', '<body>' + imageScript);
          } else {
            return processedContent + imageScript;
          }
        };

        if (reader) {
          while (true) {
            const { done, value } = await reader.read();

            if (done) break;

            const chunk = decoder.decode(value, { stream: true });
            accumulatedContent += chunk;
            charCount += chunk.length;

            if (!themeDetected) {
              const streamingThemeMatch = accumulatedContent.match(/^THEME:\s*(light|dark)/i);
              if (streamingThemeMatch) {
                const detectedTheme = streamingThemeMatch[1].toLowerCase() as 'light' | 'dark';
                setTheme(detectedTheme);
                themeDetected = true;
              }
            }

            if (!tailwindDetected) {
              const tailwindMatch = accumulatedContent.match(/TAILWIND:\s*(TRUE|FALSE)/i);
              if (tailwindMatch) {
                const usesTailwindValue = tailwindMatch[1].toUpperCase() === 'TRUE';
                setUsesTailwind(usesTailwindValue);
                tailwindDetected = true;
              }
            }

            let displayContent = accumulatedContent;
            if (themeDetected && tailwindDetected) {
              displayContent = accumulatedContent.replace(/^THEME:\s*(light|dark)\s*TAILWIND:\s*(TRUE|FALSE)\s*---\s*/i, '');
              displayContent = injectTailwindIfNeeded(displayContent, usesTailwind);
              displayContent = injectImageScript(displayContent);
            } else if (themeDetected) {
              displayContent = accumulatedContent.replace(/^THEME:\s*(light|dark)\s*---\s*/i, '');
              displayContent = injectImageScript(displayContent);
            }

            const shouldUpdate = (
              charCount <= 5 ||
              (charCount - (charCount % 25)) !== ((charCount - chunk.length) - ((charCount - chunk.length) % 25))
            );

            if (shouldUpdate && displayContent !== lastUpdateContent) {
              lastUpdateContent = displayContent;
              setStreamingContent(displayContent);
            }
          }

          let finalDisplayContent = accumulatedContent;
          if (themeDetected && tailwindDetected) {
            finalDisplayContent = accumulatedContent.replace(/^THEME:\s*(light|dark)\s*TAILWIND:\s*(TRUE|FALSE)\s*---\s*/i, '');
            finalDisplayContent = injectTailwindIfNeeded(finalDisplayContent, usesTailwind);
            finalDisplayContent = injectImageScript(finalDisplayContent);
          } else if (themeDetected) {
            finalDisplayContent = accumulatedContent.replace(/^THEME:\s*(light|dark)\s*---\s*/i, '');
            finalDisplayContent = injectImageScript(finalDisplayContent);
          }
          setStreamingContent(finalDisplayContent);
        }

        let finalContent = injectTailwindIfNeeded(
          accumulatedContent.replace(/^THEME:\s*(light|dark)\s*TAILWIND:\s*(TRUE|FALSE)\s*---\s*/i, '').trim(),
          usesTailwind
        );
        finalContent = injectImageScript(finalContent);

        setMessages(prev => [...prev, { type: 'ai', text: finalContent }]);
      } catch (error) {
        setMessages(prev => [...prev, { type: 'ai', text: '<p>Error: Could not generate HTML content</p>' }]);
      } finally {
        setIsLoading(false);
        setStreamingContent('');
      }
    }
  };

  const latestAiMessage = messages.filter(m => m.type === 'ai').slice(-1)[0];

  return (
    <div className={cn(
      "relative min-h-screen transition-colors duration-500",
      theme === 'light' ? "bg-gray-50" : "bg-black"
    )}>
      {!isSubmitted && (
        <div className={cn(
          "absolute inset-0 flex flex-col justify-center items-center backdrop-blur-sm z-10",
          theme === 'light' ? "bg-white/70" : "bg-black/50"
        )}>
          <h2 className="mb-4 sm:mb-8 text-xl sm:text-4xl text-white">
            Ask MagicPro
          </h2>
          <div className="flex justify-center max-w-6xl w-full">
            <PlaceholdersAndVanishInput
              placeholders={placeholders}
              onChange={handleChange}
              onSubmit={onSubmit}
              theme={theme}
            />
          </div>
        </div>
      )}
      {isSubmitted && (
        <>
          {isLoading && streamingContent ? (
            <>
              <iframe
                srcDoc={streamingContent}
                className="absolute inset-0 w-full h-full border-0 blur-sm"
                title="Generated webpage"
              />
              <div className={cn(
                "absolute inset-0 flex items-center justify-center text-xl backdrop-blur-sm",
                theme === 'light' ? "text-gray-800 bg-white/70" : "text-white bg-black/50"
              )}>
                Generating...
              </div>
            </>
          ) : isLoading && !streamingContent ? (
            <div className={cn(
              "absolute inset-0 flex items-center justify-center text-xl backdrop-blur-sm",
              theme === 'light' ? "text-gray-800 bg-white/70" : "text-white bg-black/50"
            )}>
              Generating...
            </div>
          ) : latestAiMessage ? (
            <iframe
              srcDoc={latestAiMessage.text}
              className="absolute inset-0 w-full h-full border-0"
              title="Generated webpage"
            />
          ) : null}
        </>
      )}
      {isSubmitted && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 w-full max-w-2xl">
          <PlaceholdersAndVanishInput
            placeholders={placeholders}
            onChange={handleChange}
            onSubmit={onSubmit}
            theme={theme}
          />
        </div>
      )}
    </div>
  );
}
