"use client";

import { useState, useEffect, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { PlaceholdersAndVanishInput } from "@/components/ui/placeholders-and-vanish-input";
import { MagicWandContainer } from "@/components/ui/magic-wand";
import { cn } from "@/lib/utils";
import { useStreamingResponse } from "@/hooks/useStreamingResponse";
import { ClearModal } from "@/components/modals/ClearModal";
import { DisclaimerModal } from "@/components/modals/DisclaimerModal";
import { DeployModal } from "@/components/modals/DeployModal";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Coffee, Camera, Dumbbell, ChefHat, Briefcase, Smartphone, ShoppingBag, FileText, BarChart3, Brain, BookOpen, Home, Shirt, Plane, CreditCard, Music, Heart, Gamepad2, Stethoscope, Users, Bitcoin, HeartHandshake, PawPrint, Hammer, Code, MoreHorizontal } from "lucide-react";

export function PlaceholdersAndVanishInputDemo() {
  const pathname = usePathname();
  const router = useRouter();
  const shouldHideBackground = pathname !== '/' && !pathname.startsWith('/404');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [messages, setMessages] = useState<Array<{type: 'user' | 'ai', text: string}>>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [usesTailwind, setUsesTailwind] = useState<boolean>(true);
  const [inputValue, setInputValue] = useState('');
  const [showClearModal, setShowClearModal] = useState(false);
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);
  const [showDeployModal, setShowDeployModal] = useState(false);
  const [deployRepoName, setDeployRepoName] = useState<string>('');
  const [deployedUrl, setDeployedUrl] = useState<string>('');
  const [githubUser, setGithubUser] = useState<{
    id: number;
    login: string;
    name: string;
    avatar_url: string;
  } | null>(null);

  const {
    isLoading,
    streamingContent,
    processStreamingResponse,
    setIsLoading,
  } = useStreamingResponse({
    onThemeDetected: setTheme,
    onTailwindDetected: setUsesTailwind,
  });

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

  useEffect(() => {
    const checkForGithubCode = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('github_code');

      if (code && !githubUser) {
        try {
          const response = await fetch('/api/github-user', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ code }),
          });

          const result = await response.json();

          if (result.success) {
            setGithubUser(result.user);
            window.history.replaceState({}, document.title, window.location.pathname);
          } else {
            console.error('Failed to get GitHub user info:', result.error);
          }
        } catch (error) {
          console.error('Error fetching GitHub user info:', error);
        }
      }
    };

    checkForGithubCode();
  }, [githubUser]);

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

  const handleSlashCommand = (command: string) => {
    if (command === '/Images') {
      console.log('Images command activated');
    }
  };
  const onEditSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let message = inputValue || "";
    let enableImages = false;
    let imageSearchQuery = "";

    if (message.trim().startsWith('/Images')) {
      enableImages = true;
      const afterCommand = message.trim().substring('/Images'.length).trim();

      if (afterCommand) {
        imageSearchQuery = afterCommand;
        message = `Modify the website to include images related to: ${afterCommand}`;
      } else {
        message = message.trim().substring('/Images'.length).trim();
      }
    }

    console.log("edit submitted:", message, enableImages ? `(with images${imageSearchQuery ? ` - search: "${imageSearchQuery}"` : ''})` : "");
    if (message.trim() && latestAiMessage?.text) {
      setMessages(prev => [...prev, { type: 'user', text: inputValue }]);
      setIsLoading(true);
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
            previousContent: latestAiMessage.text,
            enableImages,
            imageSearchQuery
          }),
        });

        const finalContent = await processStreamingResponse(response, usesTailwind);
        setMessages(prev => [...prev, { type: 'ai', text: finalContent }]);
      } catch (error) {
        setMessages(prev => [...prev, { type: 'ai', text: '<p>Error: Could not generate HTML content</p>' }]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let message = inputValue || "";
    let enableImages = false;
    let imageSearchQuery = "";

    if (message.trim().startsWith('/Images')) {
      enableImages = true;
      const afterCommand = message.trim().substring('/Images'.length).trim();

      if (afterCommand) {
        imageSearchQuery = afterCommand;
        message = `Create a website featuring images related to: ${afterCommand}`;
      } else {
        message = message.trim().substring('/Images'.length).trim();
      }
    }

    console.log("submitted:", message, enableImages ? `(with images${imageSearchQuery ? ` - search: "${imageSearchQuery}"` : ''})` : "");
    if (message.trim()) {
      setMessages(prev => [...prev, { type: 'user', text: inputValue }]);
      setIsSubmitted(true);
      document.body.classList.add('bg-hidden');
      setIsLoading(true);
      setTheme('dark');
      setUsesTailwind(true);
      setInputValue('');

      try {
        const response = await fetch('/api/generate-html', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ message, enableImages, imageSearchQuery }),
        });

        const finalContent = await processStreamingResponse(response, usesTailwind);
        setMessages(prev => [...prev, { type: 'ai', text: finalContent }]);
      } catch (error) {
        setMessages(prev => [...prev, { type: 'ai', text: '<p>Error: Could not generate HTML content</p>' }]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const latestAiMessage = messages.filter(m => m.type === 'ai').slice(-1)[0];

  const downloadAsHTML = () => {
    if (!latestAiMessage?.text) return;

    const fileName = 'generated-page.html';
    const mimeType = 'text/html';

    const blob = new Blob([latestAiMessage.text], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDeploy = async () => {
    if (!latestAiMessage?.text) return;

    try {
      const response = await fetch('/api/deploy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ html: latestAiMessage.text }),
      });

      if (!response.ok) {
        throw new Error('Failed to deploy');
      }

      const data = await response.json();
      setDeployedUrl(data.url);
      setShowDeployModal(false);
    } catch (error) {
      console.error('Deploy error:', error);
    }
  };

  const handleEdit = () => {
    if (!latestAiMessage?.text) return;
    localStorage.setItem('editHtml', latestAiMessage.text);
    router.push('/edit');
  };


  return (
    <div className={cn(
      "relative min-h-screen transition-colors duration-500"
    )}>

      {githubUser && (
        <div className="absolute top-4 right-4 z-50 flex items-center gap-3">
          <button
            onClick={() => window.open(`https://github.com/${githubUser.login}`, '_blank')}
            className="flex items-center gap-2 px-3 py-2 rounded-full backdrop-blur-3xl bg-white/5 hover:bg-white/10 border border-white/20 transition-all duration-300 cursor-pointer"
            title="View GitHub profile"
          >
            <img
              src={githubUser.avatar_url}
              alt={githubUser.login}
              className="w-6 h-6 rounded-full"
            />
            <span className="text-sm font-medium text-white hover:text-gray-100">
              {githubUser.name || githubUser.login}
            </span>
          </button>
          <button
            onClick={() => {
              setGithubUser(null);
              window.location.reload();
            }}
            type="button"
            className="h-8 w-8 rounded-full transition-all duration-300 flex items-center justify-center backdrop-blur-3xl bg-white/5 hover:bg-white/10 border border-white/20 text-white/70 hover:text-white"
            title="Sign out"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16,17 21,12 16,7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>
      )}

      {messages.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className={cn(
                "absolute top-4 left-4 z-50 h-10 px-4 rounded-full transition-all duration-300 flex items-center gap-2",
                "backdrop-blur-3xl bg-white/5 hover:bg-white/10",
                "shadow-2xl hover:shadow-3xl hover:scale-105 active:scale-95",
                "font-medium text-sm",
                theme === 'light'
                  ? "text-gray-900 hover:text-black"
                  : "text-white hover:text-gray-100"
              )}
              title="Actions"
            >
              <MoreHorizontal size={16} />
              Actions
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-48 bg-gray-800 border-gray-700"
          >
            <DropdownMenuItem
              onClick={handleEdit}
              className="cursor-pointer text-gray-100 hover:bg-gray-700"
            >
              <Code className="mr-2 h-4 w-4" />
              Edit Code
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                if (!githubUser) return;
                setDeployRepoName(`magicpro-${crypto.randomUUID()}`);
                setShowDeployModal(true);
              }}
              disabled={!githubUser}
              className={cn(
                "cursor-pointer",
                !githubUser && "opacity-50 cursor-not-allowed",
                "text-gray-100 hover:bg-gray-700 disabled:hover:bg-transparent"
              )}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .962 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.962 0z"/>
                <path d="M20 3v4"/>
                <path d="M22 5h-4"/>
                <path d="M4 17v2"/>
                <path d="M5 18H3"/>
              </svg>
              Deploy
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}

      {deployedUrl && (
        <div className="absolute top-16 left-4 z-50 flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-3xl bg-green-500/20 border border-green-400/30 text-green-100 text-sm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22,4 12,14.01 9,11.01"/>
          </svg>
          <span>Deployed: </span>
          <a
            href={`${deployedUrl}.html`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:no-underline font-medium"
          >
            {deployedUrl}.html
          </a>
          <button
            onClick={() => setDeployedUrl('')}
            className="ml-2 hover:bg-white/10 rounded-full p-1"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      )}

      {!githubUser && (
        <button
        onClick={() => window.location.href = '/api/deploy-github'}
        type="button"
        className={cn(
          "absolute top-4 right-4 z-50 h-10 px-4 rounded-full transition-all duration-300 flex items-center gap-2",
          "backdrop-blur-3xl bg-white/5 hover:bg-white/10",
          "shadow-2xl hover:shadow-3xl hover:scale-105 active:scale-95",
          "font-medium text-sm",
          theme === 'light'
            ? "text-gray-900 hover:text-black"
            : "text-white hover:text-gray-100"
        )}
        title="Sign in with GitHub"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
        <span>Sign in</span>
      </button>
      )}

      {isSubmitted && (
        <button
        onClick={() => setShowClearModal(true)}
        type="button"
        className={cn(
          "absolute bottom-4 left-4 z-50 h-10 w-10 rounded-full transition-all duration-300 flex items-center justify-center",
          "backdrop-blur-3xl bg-white/5 hover:bg-white/10",
          "shadow-2xl hover:shadow-3xl hover:scale-110 active:scale-95",
          theme === 'light'
            ? "text-gray-700 hover:text-gray-900"
            : "text-gray-200 hover:text-white"
        )}
        title="Clear and reset"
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
          className={theme === 'light' ? "text-gray-600" : "text-gray-300"}
        >
          <path d="M3 6h18" />
          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
        </svg>
      </button>
      )}


      {!isSubmitted && !shouldHideBackground && (
        <div className={cn(
          "absolute inset-0 flex flex-col justify-center items-center z-10",
          theme === 'light' ? "bg-white/90" : "bg-black/70"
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
              onSlashCommand={handleSlashCommand}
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
                  className="flex items-center gap-2 px-4 py-2 bg-white/15 hover:bg-white/25 text-white rounded-full text-sm transition-all duration-300 backdrop-blur-md border border-white/25 hover:border-white/40 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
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
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-black/50 backdrop-blur-sm rounded-lg px-6 py-3 text-white text-lg font-medium animate-pulse">
                  Generating...
                </div>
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
            onSlashCommand={handleSlashCommand}
          />
        </div>
      )}

      <ClearModal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        onConfirm={() => window.location.reload()}
        theme={theme}
      />


      <button
        onClick={() => setShowDisclaimerModal(true)}
        type="button"
        className={cn(
          "fixed bottom-4 right-4 z-50 h-10 w-10 rounded-full transition-all duration-300 flex items-center justify-center",
          "backdrop-blur-3xl bg-white/5 hover:bg-white/10",
          "shadow-2xl hover:shadow-3xl hover:scale-110 active:scale-95",
          theme === 'light'
            ? "text-gray-700 hover:text-gray-900"
            : "text-gray-200 hover:text-white"
        )}
        title="Disclaimer"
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
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
      </button>

      <DisclaimerModal
        isOpen={showDisclaimerModal}
        onClose={() => setShowDisclaimerModal(false)}
        theme={theme}
      />

      <DeployModal
        isOpen={showDeployModal}
        onClose={() => setShowDeployModal(false)}
        onConfirm={handleDeploy}
        theme={theme}
        repoName={deployRepoName}
      />
    </div>
  );
}
