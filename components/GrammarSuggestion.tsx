"use client";

interface GrammarSuggestionProps {
  originalText: string | null;
  correctedText: string | null;
  isCorrecting: boolean;
  loadingProgress: { file: string; progress: number; message: string } | null;
  onAccept: () => void;
  onDiscard: () => void;
}

export default function GrammarSuggestion({
  originalText,
  correctedText,
  isCorrecting,
  loadingProgress,
  onAccept,
  onDiscard,
}: GrammarSuggestionProps) {
  // Loading / progress state
  if (isCorrecting) {
    return (
      <div className="px-1 py-2 flex flex-col gap-2 animate-pulse bg-zinc-900/40 border border-zinc-800/40 rounded-xl p-3">
        <div className="flex items-center gap-2 text-zinc-400 text-xs">
          <svg
            className="w-3.5 h-3.5 text-purple-400 animate-spin"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span className="font-medium text-zinc-300">
            {loadingProgress ? loadingProgress.message : "Checking grammar..."}
          </span>
        </div>
        {loadingProgress && loadingProgress.progress > 0 && (
          <div className="w-full bg-zinc-800 rounded-full h-1.5 overflow-hidden mt-1">
            <div
              className="bg-gradient-to-r from-purple-500 to-fuchsia-500 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(loadingProgress.progress, 100)}%` }}
            />
          </div>
        )}
      </div>
    );
  }

  // Nothing to show
  if (!correctedText || !originalText) return null;

  const isAlreadyCorrect =
    correctedText.toLowerCase().trim() === originalText.toLowerCase().trim();

  // Text is already correct
  if (isAlreadyCorrect) {
    return (
      <div className="px-3 py-2 bg-emerald-950/20 border border-emerald-900/30 rounded-xl flex items-center justify-between text-xs text-emerald-400 font-medium transition-all duration-300">
        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4 flex-shrink-0 text-emerald-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
          <span>Grammar looks perfect!</span>
        </div>
        <button
          onClick={onDiscard}
          className="text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer text-[10px] uppercase font-bold tracking-wider"
        >
          Dismiss
        </button>
      </div>
    );
  }

  // Show inline suggestion in green below the input text
  return (
    <div className="px-4 py-3 bg-emerald-950/20 border border-emerald-900/30 rounded-xl flex flex-col gap-2 transition-all duration-300">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <svg
              className="w-3.5 h-3.5 text-emerald-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z"
              />
            </svg>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400/90">
              Better Form
            </span>
          </div>
          <p className="text-sm font-medium text-emerald-400 leading-relaxed font-mono mt-0.5">
            {correctedText}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0 self-center">
          <button
            onClick={onAccept}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md hover:shadow-emerald-900/30 transition-all duration-200 cursor-pointer active:scale-95"
            title="Apply suggested correction"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
            Apply
          </button>
          <button
            onClick={onDiscard}
            className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-zinc-300 transition-all duration-200 cursor-pointer"
            title="Dismiss suggestion"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
