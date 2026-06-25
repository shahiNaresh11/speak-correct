"use client";

import { RefObject } from "react";

interface TranscriptAreaProps {
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  transcript: string;
  interimTranscript: string;
  setTranscript: (text: string) => void;
}

export default function TranscriptArea({
  textareaRef,
  transcript,
  interimTranscript,
  setTranscript,
}: TranscriptAreaProps) {
  const displayValue = transcript || interimTranscript ? `${transcript}${interimTranscript}` : "";

  return (
    <div className="relative">
      <textarea
        ref={textareaRef}
        value={displayValue}
        onChange={(e) => setTranscript(e.target.value)}
        placeholder="Your spoken words will appear here in real-time. You can also edit this text manually..."
        className="w-full h-64 bg-zinc-950/50 border border-zinc-800/80 focus:border-purple-600/50 focus:outline-none rounded-xl p-4 text-zinc-200 placeholder-zinc-500 font-mono text-sm leading-relaxed resize-none transition-all duration-300"
      />
      {!transcript && !interimTranscript && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center p-6 gap-2">
          <svg
            className="w-10 h-10 text-zinc-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z"
            />
          </svg>
          <p className="text-xs text-zinc-500 max-w-sm">
            Click &ldquo;Start Speaking&rdquo; above and allow microphone access to dictate text.
          </p>
        </div>
      )}
    </div>
  );
}
