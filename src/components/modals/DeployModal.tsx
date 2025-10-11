"use client";

import { cn } from "@/lib/utils";

interface DeployModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  theme: 'light' | 'dark';
  repoName: string;
}

export function DeployModal({ isOpen, onClose, onConfirm, theme, repoName }: DeployModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60]">
      <div className={cn(
        "p-6 rounded-lg shadow-2xl max-w-sm w-full mx-4",
        "backdrop-blur-2xl border border-white/20",
        "bg-gray-800/80"
      )}>
        <h3 className={cn(
          "text-lg font-semibold mb-4",
          "text-white"
        )}>
          Deploy to MagicCloud
        </h3>
        <p className={cn(
          "text-sm mb-6",
          "text-gray-300"
        )}>
          This creates a shareable link on MagicCloud.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            className={cn(
              "px-4 py-2 rounded-md text-sm font-medium transition-all duration-300",
              "backdrop-blur-2xl bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30",
              "shadow-lg hover:shadow-xl hover:scale-105 active:scale-95",
              "text-white hover:text-gray-100"
            )}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={cn(
              "px-4 py-2 rounded-md text-sm font-medium transition-all duration-300",
              "backdrop-blur-2xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/30 hover:border-blue-400/50",
              "shadow-lg hover:shadow-xl hover:scale-105 active:scale-95",
              "text-white"
            )}
          >
            Deploy
          </button>
        </div>
      </div>
    </div>
  );
}
