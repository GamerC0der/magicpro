import { useState, useCallback } from 'react';
import { injectTailwindIfNeeded, injectImageScript } from '@/lib/utils';

interface StreamingResponseOptions {
  onThemeDetected?: (theme: 'light' | 'dark') => void;
  onTailwindDetected?: (usesTailwind: boolean) => void;
  onStreamingContent?: (content: string) => void;
  onFinalContent?: (content: string) => void;
}

export function useStreamingResponse(options: StreamingResponseOptions = {}) {
  const [isLoading, setIsLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');

  const processStreamingResponse = useCallback(async (
    response: Response,
    usesTailwind: boolean = true
  ) => {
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

    if (reader) {
      setIsLoading(true);
      setStreamingContent('');

      try {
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
              options.onThemeDetected?.(detectedTheme);
              themeDetected = true;
            }
          }

          if (!tailwindDetected) {
            const tailwindMatch = accumulatedContent.match(/TAILWIND:\s*(TRUE|FALSE)/i);
            if (tailwindMatch) {
              const usesTailwindValue = tailwindMatch[1].toUpperCase() === 'TRUE';
              options.onTailwindDetected?.(usesTailwindValue);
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
            options.onStreamingContent?.(displayContent);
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
        options.onFinalContent?.(finalDisplayContent);

        return finalDisplayContent;
      } finally {
        setIsLoading(false);
        setStreamingContent('');
      }
    }

    return '';
  }, [options]);

  return {
    isLoading,
    streamingContent,
    processStreamingResponse,
    setIsLoading,
  };
}
