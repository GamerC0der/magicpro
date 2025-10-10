"use client";

import { cn } from "@/lib/utils";

interface ClearModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  theme: 'light' | 'dark';
}

export function ClearModal({ isOpen, onClose, onConfirm, theme }: ClearModalProps) {
  if (!isOpen) return null;

  return (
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
            onClick={onClose}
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
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm font-medium transition duration-200"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
