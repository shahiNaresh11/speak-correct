"use client";

interface ToolbarProps {
  transcript: string;
  interimTranscript: string;
  isPlayingText: boolean;
  copied: boolean;
  isCorrecting: boolean;
  isListening: boolean;
  handlePlayTTS: () => void;
  handleCopy: () => void;
  handleDownload: () => void;
  handleClear: () => void;
  checkGrammar: () => void;
}

export default function Toolbar({
  transcript,
  interimTranscript,
  isPlayingText,
  copied,
  isCorrecting,
  isListening,
  handlePlayTTS,
  handleCopy,
  handleDownload,
  handleClear,
  checkGrammar,
}: ToolbarProps) {
  const hasText = !!(transcript || interimTranscript);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
      {/* Play TTS Button */}
      <button
        onClick={handlePlayTTS}
        disabled={!hasText}
        className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-purple-400 font-medium transition-colors disabled:opacity-40 disabled:hover:text-zinc-400 cursor-pointer"
        title="Play text as speech"
      >
        {isPlayingText ? (
          <>
            <svg
              className="w-4 h-4 text-purple-500 animate-pulse"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 5.25v13.5m-7.5-13.5v13.5"
              />
            </svg>
            Stop Playback
          </>
        ) : (
          <>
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
                d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z"
              />
            </svg>
            Play Speech
          </>
        )}
      </button>

      {/* Check Grammar Button */}
      <button
        onClick={checkGrammar}
        disabled={!hasText || isListening || isCorrecting}
        className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-purple-400 font-medium transition-colors disabled:opacity-40 disabled:hover:text-zinc-400 cursor-pointer"
        title="Check grammar using AI"
      >
        {isCorrecting ? (
          <>
            <svg
              className="w-4 h-4 text-purple-500 animate-spin"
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
            Checking...
          </>
        ) : (
          <>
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
                d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z"
              />
            </svg>
            Check Grammar
          </>
        )}
      </button>

      {/* Editing and Utility Actions */}
      <div className="flex items-center gap-4">
        {/* Copy Button */}
        <button
          onClick={handleCopy}
          disabled={!hasText}
          className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-purple-400 font-medium transition-colors disabled:opacity-40 disabled:hover:text-zinc-400 cursor-pointer"
        >
          {copied ? (
            <>
              <svg
                className="w-4 h-4 text-emerald-400"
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
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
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
                  d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0A2.25 2.25 0 0 1 13.5 5.25h-3a2.25 2.25 0 0 1-2.166-1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.346.102.637.31.83.597l.75 1.125A2.25 2.25 0 0 1 17.25 8.25V18.75A2.25 2.25 0 0 1 15 21H9a2.25 2.25 0 0 1-2.25-2.25V8.25a2.25 2.25 0 0 1 .484-1.39l.75-1.125a2.248 2.248 0 0 1 .83-.597"
                />
              </svg>
              Copy
            </>
          )}
        </button>

        {/* Download Button */}
        <button
          onClick={handleDownload}
          disabled={!hasText}
          className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-purple-400 font-medium transition-colors disabled:opacity-40 disabled:hover:text-zinc-400 cursor-pointer"
          title="Download text as .txt"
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
              d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
            />
          </svg>
          Download
        </button>

        {/* Clear Button */}
        <button
          onClick={handleClear}
          disabled={!hasText}
          className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-red-400 font-medium transition-colors disabled:opacity-40 disabled:hover:text-zinc-400 cursor-pointer"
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
              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
            />
          </svg>
          Clear
        </button>
      </div>
    </div>
  );
}
