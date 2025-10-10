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
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium transition duration-200"
          >
            Publish
          </button>
        </div>
      </div>
    </div>
  );
}
