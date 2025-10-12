"use client";

import { useEffect, useState } from 'react';

interface HtmlRendererProps {
  html: string;
}

export default function HtmlRenderer({ html }: HtmlRendererProps) {
  const [processedHtml, setProcessedHtml] = useState<string>('');

  useEffect(() => {
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch) {
      setProcessedHtml(bodyMatch[1]);
      return;
    }

    const htmlMatch = html.match(/<html[^>]*>([\s\S]*?)<\/html>/i);
    if (htmlMatch) {
      setProcessedHtml(htmlMatch[1]);
      return;
    }

    setProcessedHtml(html);
  }, [html]);

  if (!processedHtml) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-bold text-gray-900 mb-2">Loading...</h1>
          <p className="text-gray-600">Processing content...</p>
        </div>
      </div>
    );
  }

  return <div dangerouslySetInnerHTML={{ __html: processedHtml }} />;
}
