"use client";

import { cn } from "@/lib/utils";

interface DisclaimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'light' | 'dark';
}

export function DisclaimerModal({ isOpen, onClose, theme }: DisclaimerModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4">
      <div className={cn(
        "max-w-md w-full rounded-lg shadow-2xl max-h-[80vh] overflow-y-auto",
        "backdrop-blur-2xl border border-white/20",
        theme === 'light' ? "bg-white/80" : "bg-gray-800/80"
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
          "p-6 border-t flex justify-between items-center",
          theme === 'light' ? "border-gray-200" : "border-gray-700"
        )}>
          <div className={cn(
            "text-xs font-medium",
            theme === 'light' ? "text-gray-600" : "text-gray-400"
          )}>
            Powered by Kimi K2
          </div>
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
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
