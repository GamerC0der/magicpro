"use client";

import { cn } from "@/lib/utils";

interface PublishModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  theme: 'light' | 'dark';
}

export function PublishModal({ isOpen, onClose, onConfirm, theme }: PublishModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60]">
      <div className={cn(
        "p-6 rounded-lg shadow-2xl max-w-sm w-full mx-4",
        "backdrop-blur-2xl border border-white/20",
        theme === 'light' ? "bg-white/80" : "bg-gray-800/80"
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
            onClick={onClose}
            className={cn(
              "px-4 py-2 rounded-md text-sm font-medium transition-all duration-300",
              "backdrop-blur-2xl bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30",
              "shadow-lg hover:shadow-xl hover:scale-105 active:scale-95",
              theme === 'light'
                ? "text-gray-900 hover:text-black"
                : "text-white hover:text-gray-100"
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
              "text-blue-100 hover:text-white"
            )}
          >
            Publish
          </button>
        </div>
      </div>
    </div>
  );
}
