"use client";

import { usePathname } from "next/navigation";

export default function TerminalBackground() {
  const pathname = usePathname();
  const shouldShowIframe = pathname === '/';

  if (!shouldShowIframe) {
    return null;
  }

  return (
    <iframe
      src="/terminal-bg"
      className="fixed top-0 left-0 w-screen h-screen -z-50 border-0 pointer-events-none transition-opacity duration-500"
      style={{ opacity: 'var(--bg-opacity, 1)' }}
      title="Terminal Background"
    />
  );
}
