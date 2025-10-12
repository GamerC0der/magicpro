"use client";

import dynamic from 'next/dynamic';

const HtmlRenderer = dynamic(() => import('@/components/HtmlRenderer'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-xl font-bold text-gray-900 mb-2">Loading...</h1>
        <p className="text-gray-600">Processing content...</p>
      </div>
    </div>
  )
});

interface HtmlRendererWrapperProps {
  html: string;
}

export default function HtmlRendererWrapper({ html }: HtmlRendererWrapperProps) {
  return <HtmlRenderer html={html} />;
}
