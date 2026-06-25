"use client";

import { Language } from "@/hooks/useSpeech";

interface ControlPanelProps {
  isListening: boolean;
  supported: boolean;
  toggleListening: () => void;
  language: string;
  setLanguage: (lang: string) => void;
  languages: Language[];
}

export default function ControlPanel({
  isListening,
  supported,
  toggleListening,
  language,
  setLanguage,
  languages,
}: ControlPanelProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/60 pb-4">
      {/* Toggle Mic Button */}
      <button
        onClick={toggleListening}
        disabled={!supported}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
          isListening
            ? "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/20 active:scale-98 cursor-pointer"
            : "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-900/20 active:scale-98 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
        }`}
      >
        {isListening ? (
          <>
            <svg
              className="w-5 h-5 animate-pulse"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 9V5.25A3.75 3.75 0 0 0 12 1.5a3.75 3.75 0 0 0-3.75 3.75V9m7.5 0V13.5m-7.5-4.5V13.5m7.5 0a3.75 3.75 0 1 1-7.5 0m7.5 0v1.5m-7.5-1.5v1.5m0 0a3.75 3.75 0 0 0 7.5 0m-7.5 0h7.5"
              />
            </svg>
            Stop Listening
          </>
        ) : (
          <>
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z"
              />
            </svg>
            Start Speaking
          </>
        )}
      </button>

      {/* Language Selector */}
      <div className="flex items-center gap-2">
        <label
          htmlFor="language-select"
          className="text-xs font-semibold uppercase tracking-wider text-zinc-400"
        >
          Language:
        </label>
        <select
          id="language-select"
          value={language}
          disabled={isListening}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-zinc-800 border border-zinc-700/80 rounded-lg px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-purple-500 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
