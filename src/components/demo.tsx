"use client";

import { useState, useEffect, useCallback } from "react";
import { PlaceholdersAndVanishInput } from "@/components/ui/placeholders-and-vanish-input";
import { MagicWandContainer } from "@/components/ui/magic-wand";
import { cn } from "@/lib/utils";
import { Coffee, Camera, Dumbbell, ChefHat, Briefcase, Smartphone, ShoppingBag, FileText, BarChart3, Brain, BookOpen, Home, Shirt, Plane, CreditCard, Music, Heart, Gamepad2, Stethoscope, Users, Bitcoin, HeartHandshake, PawPrint, Hammer } from "lucide-react";

export function PlaceholdersAndVanishInputDemo() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [messages, setMessages] = useState<Array<{type: 'user' | 'ai', text: string}>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [usesTailwind, setUsesTailwind] = useState<boolean>(true);
  const [inputValue, setInputValue] = useState('');
  const [showClearModal, setShowClearModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);

  const allExamples = [
    "A landing page for CookIO, an AI cooking recipe site.",
    "Design a mobile app interface for fitness tracking.",
    "Build an e-commerce store for handmade crafts.",
    "Develop a portfolio website for a photographer.",
    "Make a blog platform with modern design and SEO optimization.",
    "Create a modern restaurant website with online reservations.",
    "Build a portfolio for a graphic designer with case studies.",
    "Design a SaaS dashboard for analytics and reporting.",
    "Create a landing page for a meditation app.",
    "Build an online learning platform for coding courses.",
    "Design a real estate website with property listings.",
    "Create a fashion e-commerce store with product filters.",
    "Build a travel blog with destination guides.",
    "Design a banking app interface with secure transactions.",
    "Create a music streaming service landing page.",
    "Build a nonprofit organization website.",
    "Design a gaming website with tournament brackets.",
    "Create a healthcare appointment booking system.",
    "Build a social media dashboard for influencers.",
    "Design a cryptocurrency trading platform.",
    "Create a wedding planning website.",
    "Build a pet care service landing page.",
    "Design a construction company portfolio website.",
    "Create an interactive calculator for loan payments.",
    "Build a tic-tac-toe game with JavaScript.",
    "Design a to-do list app with add, edit, and delete functionality.",
    "Create a weather dashboard that displays current conditions.",
    "Build a simple drawing app with canvas and color picker.",
    "Design a quiz application with multiple choice questions.",
    "Create a BMI calculator with health recommendations.",
    "Build a currency converter with real-time exchange rates.",
    "Design a stopwatch and timer application.",
    "Create a memory card matching game.",
    "Build a recipe finder with ingredient search.",
  ];

  const placeholders = allExamples.slice(0, 6);


  const getRandomExamples = useCallback(() => {
    const shuffled = [...allExamples].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  }, []);

  const [pillExamples, setPillExamples] = useState<string[]>([]);

  useEffect(() => {
    setPillExamples(getRandomExamples());
  }, []);
  const getIconForExample = (example: string) => {
    const lowerExample = example.toLowerCase();
    if (lowerExample.includes('cook') || lowerExample.includes('recipe') || lowerExample.includes('restaurant')) return ChefHat;
    if (lowerExample.includes('project') || lowerExample.includes('dashboard') || lowerExample.includes('analytics')) return Briefcase;
    if (lowerExample.includes('fitness') || lowerExample.includes('health') || lowerExample.includes('workout')) return Dumbbell;
    if (lowerExample.includes('e-commerce') || lowerExample.includes('store') || lowerExample.includes('shop')) return ShoppingBag;
    if (lowerExample.includes('photographer') || lowerExample.includes('portfolio') || lowerExample.includes('graphic')) return Camera;
    if (lowerExample.includes('blog') || lowerExample.includes('platform') || lowerExample.includes('content')) return FileText;
    if (lowerExample.includes('mobile') || lowerExample.includes('app') || lowerExample.includes('interface')) return Smartphone;
    if (lowerExample.includes('saas') || lowerExample.includes('analytics') || lowerExample.includes('reporting')) return BarChart3;
    if (lowerExample.includes('meditation') || lowerExample.includes('mindfulness')) return Brain;
    if (lowerExample.includes('learning') || lowerExample.includes('education') || lowerExample.includes('course')) return BookOpen;
    if (lowerExample.includes('real estate') || lowerExample.includes('property')) return Home;
    if (lowerExample.includes('fashion') || lowerExample.includes('clothing')) return Shirt;
    if (lowerExample.includes('travel') || lowerExample.includes('destination')) return Plane;
    if (lowerExample.includes('banking') || lowerExample.includes('finance') || lowerExample.includes('transaction')) return CreditCard;
    if (lowerExample.includes('music') || lowerExample.includes('streaming')) return Music;
    if (lowerExample.includes('nonprofit') || lowerExample.includes('organization')) return Heart;
    if (lowerExample.includes('gaming') || lowerExample.includes('tournament')) return Gamepad2;
    if (lowerExample.includes('healthcare') || lowerExample.includes('medical') || lowerExample.includes('appointment')) return Stethoscope;
    if (lowerExample.includes('social media') || lowerExample.includes('influencer')) return Users;
    if (lowerExample.includes('cryptocurrency') || lowerExample.includes('trading')) return Bitcoin;
    if (lowerExample.includes('wedding') || lowerExample.includes('planning')) return HeartHandshake;
    if (lowerExample.includes('pet') || lowerExample.includes('animal')) return PawPrint;
    if (lowerExample.includes('construction') || lowerExample.includes('building')) return Hammer;
    if (lowerExample.includes('calculator') || lowerExample.includes('loan') || lowerExample.includes('bmi') || lowerExample.includes('currency')) return Brain;
    if (lowerExample.includes('game') || lowerExample.includes('tic-tac-toe') || lowerExample.includes('memory') || lowerExample.includes('quiz')) return Gamepad2;
    if (lowerExample.includes('todo') || lowerExample.includes('list') || lowerExample.includes('task')) return FileText;
    if (lowerExample.includes('weather') || lowerExample.includes('dashboard')) return BarChart3;
    if (lowerExample.includes('drawing') || lowerExample.includes('canvas')) return Camera;
    if (lowerExample.includes('stopwatch') || lowerExample.includes('timer')) return Dumbbell;
    return Coffee;
  };
  const getShortTitle = (example: string) => {
    if (example.includes('CookIO')) return 'AI Cooking';
    if (example.includes('fitness tracking')) return 'Fitness App';
    if (example.includes('handmade crafts')) return 'Craft Store';
    if (example.includes('photographer')) return 'Photography';
    if (example.includes('blog platform')) return 'Blog Platform';
    if (example.includes('restaurant website')) return 'Restaurant';
    if (example.includes('graphic designer')) return 'Design Portfolio';
    if (example.includes('SaaS dashboard')) return 'SaaS Dashboard';
    if (example.includes('meditation app')) return 'Meditation';
    if (example.includes('learning platform')) return 'Online Learning';
    if (example.includes('real estate')) return 'Real Estate';
    if (example.includes('fashion e-commerce')) return 'Fashion Store';
    if (example.includes('travel blog')) return 'Travel Blog';
    if (example.includes('banking app')) return 'Banking App';
    if (example.includes('music streaming')) return 'Music Service';
    if (example.includes('nonprofit')) return 'Nonprofit';
    if (example.includes('gaming website')) return 'Gaming Site';
    if (example.includes('healthcare')) return 'Healthcare';
    if (example.includes('social media')) return 'Social Dashboard';
    if (example.includes('cryptocurrency')) return 'Crypto Trading';
    if (example.includes('wedding planning')) return 'Wedding Site';
    if (example.includes('pet care')) return 'Pet Care';
    if (example.includes('construction')) return 'Construction';
    if (example.includes('calculator') && example.includes('loan')) return 'Loan Calc';
    if (example.includes('tic-tac-toe')) return 'Tic-Tac-Toe';
    if (example.includes('to-do list')) return 'Todo App';
    if (example.includes('weather dashboard')) return 'Weather App';
    if (example.includes('drawing app')) return 'Drawing App';
    if (example.includes('quiz application')) return 'Quiz App';
    if (example.includes('BMI calculator')) return 'BMI Calc';
    if (example.includes('currency converter')) return 'Currency Conv';
    if (example.includes('stopwatch')) return 'Stopwatch';
    if (example.includes('memory card')) return 'Memory Game';
    if (example.includes('recipe finder')) return 'Recipe Finder';
    return 'Website';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
  };

  const handleInputValueChange = (value: string) => {
    setInputValue(value);
  };
  const onEditSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = inputValue || "";
    console.log("edit submitted:", message);
    if (message.trim() && latestAiMessage?.text) {
      setMessages(prev => [...prev, { type: 'user', text: message }]);
      setIsLoading(true);
      setStreamingContent('');
      setInputValue('');

      try {
        const response = await fetch('/api/generate-html', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message,
            editMode: true,
            previousContent: latestAiMessage.text
          }),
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

          if (content.includes('<head>')) {
            return content.replace('<head>', '<head>\n    <script src="https://cdn.tailwindcss.com"></script>');
          } else if (content.includes('<html>')) {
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

    function disableLinks() {
      const links = document.querySelectorAll('a[href]');
      links.forEach(link => {
        link.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          return false;
        });
        link.style.cursor = 'default';
        link.style.textDecoration = 'none';
        link.style.color = 'inherit';
      });
    }

    window.addEventListener('load', function() {
      loadImages();
      disableLinks();
    });

    const observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          disableLinks();
        }
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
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

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = inputValue || "";
    console.log("submitted:", message);
    if (message.trim()) {
      setMessages(prev => [...prev, { type: 'user', text: message }]);
      setIsSubmitted(true);
      document.body.classList.add('bg-hidden');
      setIsLoading(true);
      setStreamingContent('');
      setTheme('dark');
      setUsesTailwind(true);
      setInputValue('');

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

          if (content.includes('<head>')) {
            return content.replace('<head>', '<head>\n    <script src="https://cdn.tailwindcss.com"></script>');
          } else if (content.includes('<html>')) {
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

    function disableLinks() {
      const links = document.querySelectorAll('a[href]');
      links.forEach(link => {
        link.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          return false;
        });
        link.style.cursor = 'default';
        link.style.textDecoration = 'none';
        link.style.color = 'inherit';
      });
    }

    window.addEventListener('load', function() {
      loadImages();
      disableLinks();
    });

    const observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          disableLinks();
        }
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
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

  const downloadAsHTML = () => {
    if (!latestAiMessage?.text) return;

    const blob = new Blob([latestAiMessage.text], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'generated-page.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className={cn(
      "relative min-h-screen transition-colors duration-500"
    )}>
      {isSubmitted && (
        <button
        onClick={() => setShowClearModal(true)}
        type="button"
        className={cn(
          "absolute top-4 right-4 z-50 h-8 w-8 rounded-full transition duration-200 flex items-center justify-center",
          theme === 'light'
            ? "bg-gray-200 hover:bg-gray-300"
            : "bg-zinc-700 hover:bg-zinc-600"
        )}
        title="Clear and reset"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={theme === 'light' ? "text-gray-600" : "text-gray-300"}
        >
          <path d="M3 6h18" />
          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
        </svg>
      </button>
      )}

      {isSubmitted && (
        <button
          onClick={() => setShowPublishModal(true)}
          type="button"
          className={cn(
            "absolute top-4 left-4 z-50 h-8 px-3 rounded-full transition duration-200 flex items-center gap-2",
            theme === 'light'
              ? "bg-gray-200 hover:bg-gray-300 text-gray-900"
              : "bg-zinc-700 hover:bg-zinc-600 text-white"
          )}
          title="Publish"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={theme === 'light' ? "text-gray-600" : "text-gray-300"}
          >
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="m8.59 13.51 6.83 3.98" />
            <path d="m15.41 6.51-6.82 3.98" />
          </svg>
          <span className="text-sm font-medium">Publish</span>
        </button>
      )}

      {!isSubmitted && (
        <div className={cn(
          "absolute inset-0 flex flex-col justify-center items-center backdrop-blur-sm z-10",
          theme === 'light' ? "bg-white/70" : "bg-black/50"
        )}>
          <h2 className="mb-4 sm:mb-8 text-xl sm:text-4xl text-white">
            Ask Magic<strong>Pro</strong>
          </h2>
          <div className="flex justify-center max-w-6xl w-full mb-6 sm:mb-8">
            <PlaceholdersAndVanishInput
              placeholders={placeholders}
              onChange={handleChange}
              onSubmit={onSubmit}
              theme={theme}
              externalValue={inputValue}
              onValueChange={handleInputValueChange}
            />
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {pillExamples.map((example, index) => {
              const IconComponent = getIconForExample(example);
              const shortTitle = getShortTitle(example);
              return (
                <button
                  key={index}
                  onClick={() => {
                    handleInputValueChange(example);
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-full text-sm transition-colors backdrop-blur-sm border border-white/20"
                >
                  <IconComponent size={16} />
                  {shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      )}
      {isSubmitted && (
        <>
          {isLoading && (
            <div className="absolute inset-0 overflow-hidden">
              {streamingContent ? (
                <iframe
                  srcDoc={streamingContent}
                  className="absolute inset-0 w-full h-full border-0 blur-sm"
                  title="Generated webpage"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals allow-top-navigation allow-downloads"
                />
              ) : null}
              <div className="absolute inset-0 flex items-center justify-center">
                <MagicWandContainer isLoading={true} />
              </div>
            </div>
          )}
          {!isLoading && latestAiMessage ? (
            <iframe
              srcDoc={latestAiMessage.text}
              className="absolute inset-0 w-full h-full border-0"
              title="Generated webpage"
              sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals"
            />
          ) : null}
        </>
      )}
      {isSubmitted && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 w-full max-w-2xl">
          <PlaceholdersAndVanishInput
            placeholders={placeholders}
            onChange={handleChange}
            onSubmit={onEditSubmit}
            theme={theme}
            externalValue={inputValue}
            onValueChange={handleInputValueChange}
          />
        </div>
      )}

      {showClearModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60]">
          <div className={cn(
            "p-6 rounded-lg shadow-lg max-w-sm w-full mx-4",
            theme === 'light' ? "bg-white" : "bg-gray-800"
          )}>
            <h3 className={cn(
              "text-lg font-semibold mb-4",
              theme === 'light' ? "text-gray-900" : "text-white"
            )}>
              Clear Everything?
            </h3>
            <p className={cn(
              "text-sm mb-6",
              theme === 'light' ? "text-gray-600" : "text-gray-300"
            )}>
              This will reset the page and clear all generated content. This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowClearModal(false)}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition duration-200",
                  theme === 'light'
                    ? "bg-gray-200 hover:bg-gray-300 text-gray-900"
                    : "bg-gray-700 hover:bg-gray-600 text-white"
                )}
              >
                Cancel
              </button>
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm font-medium transition duration-200"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      )}

      {showPublishModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60]">
          <div className={cn(
            "p-6 rounded-lg shadow-lg max-w-sm w-full mx-4",
            theme === 'light' ? "bg-white" : "bg-gray-800"
          )}>
            <h3 className={cn(
              "text-lg font-semibold mb-4",
              theme === 'light' ? "text-gray-900" : "text-white"
            )}>
              Publish Content?
            </h3>
            <p className={cn(
              "text-sm mb-6",
              theme === 'light' ? "text-gray-600" : "text-gray-300"
            )}>
              This will publish your generated content. Are you sure you want to proceed?
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowPublishModal(false)}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition duration-200",
                  theme === 'light'
                    ? "bg-gray-200 hover:bg-gray-300 text-gray-900"
                    : "bg-gray-700 hover:bg-gray-600 text-white"
                )}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowPublishModal(false);
                  downloadAsHTML();
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium transition duration-200"
              >
                Publish
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setShowDisclaimerModal(true)}
        type="button"
        className={cn(
          "fixed bottom-4 right-4 z-50 h-8 w-8 rounded-full transition duration-200 flex items-center justify-center",
          theme === 'light'
            ? "bg-gray-200 hover:bg-gray-300 text-gray-600"
            : "bg-zinc-700 hover:bg-zinc-600 text-gray-300"
        )}
        title="Disclaimer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
      </button>

      {showDisclaimerModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4">
          <div className={cn(
            "max-w-md w-full rounded-lg shadow-lg max-h-[80vh] overflow-y-auto",
            theme === 'light' ? "bg-white" : "bg-gray-800"
          )}>
            <div className={cn(
              "p-6 border-b",
              theme === 'light' ? "border-gray-200" : "border-gray-700"
            )}>
              <h3 className={cn(
                "text-lg font-semibold",
                theme === 'light' ? "text-gray-900" : "text-white"
              )}>
                AI Model Disclaimer
              </h3>
            </div>
            <div className={cn(
              "p-6 text-sm leading-relaxed",
              theme === 'light' ? "text-gray-700" : "text-gray-300"
            )}>
              <p className="mb-4">
                AI models generate responses and outputs based on complex algorithms and machine learning techniques, and those responses or outputs may be inaccurate, harmful, biased or indecent.
              </p>
              <p>
                By testing this model, you assume the risk of any harm caused by any response or output of the model. Please do not upload any confidential information or personal data unless expressly permitted.
              </p>
            </div>
            <div className={cn(
              "p-6 border-t flex justify-end",
              theme === 'light' ? "border-gray-200" : "border-gray-700"
            )}>
              <button
                onClick={() => setShowDisclaimerModal(false)}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition duration-200",
                  theme === 'light'
                    ? "bg-gray-200 hover:bg-gray-300 text-gray-900"
                    : "bg-gray-700 hover:bg-gray-600 text-white"
                )}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
