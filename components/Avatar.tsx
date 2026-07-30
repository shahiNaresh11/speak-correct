"use client";

import Image from "next/image";

interface AvatarProps {
  isListening: boolean;
}

export default function Avatar({ isListening }: AvatarProps) {
  return (
    <div className="mt-[150px] flex flex-col items-center relative z-10">
      <div
        className={`relative w-32 h-32 rounded-full flex items-center justify-center p-1 bg-gradient-to-tr from-purple-500 via-violet-600 to-fuchsia-500 transition-all duration-500 ${
          isListening
            ? "listening-pulse scale-105"
            : "hover:scale-102 shadow-lg shadow-purple-950/30"
        }`}
      >
        <div className="w-full h-full rounded-full overflow-hidden border-2 border-zinc-900 bg-zinc-900 relative">
          <Image
            src="/avatar.png"
            alt="Voice Assistant Avatar"
            fill
            sizes="128px"
            className="object-cover object-center pointer-events-none"
            priority
          />
        </div>

        {/* Animated active microphone indicator badge */}
        {isListening && (
          <span className="absolute -bottom-1 -right-1 flex h-6 w-6">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-6 w-6 bg-emerald-500 border-2 border-zinc-950 items-center justify-center">
              <svg
                className="w-3 h-3 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z"
                />
              </svg>
            </span>
          </span>
        )}
      </div>

      {/* Pulse Sound Wave Animation */}
      <div className="h-8 flex items-center justify-center gap-1.5 mt-4">
        {isListening ? (
          <>
            <span className="sound-bar sound-bar-1 w-1 bg-purple-500 rounded-full"></span>
            <span className="sound-bar sound-bar-2 w-1 bg-violet-400 rounded-full"></span>
            <span className="sound-bar sound-bar-3 w-1 bg-fuchsia-500 rounded-full"></span>
            <span className="sound-bar sound-bar-4 w-1 bg-pink-400 rounded-full"></span>
            <span className="sound-bar sound-bar-5 w-1 bg-purple-400 rounded-full"></span>
            <span className="text-xs text-purple-400 font-medium ml-2 uppercase tracking-widest animate-pulse">
              Listening...
            </span>
          </>
        ) : (
          <span className="text-xs text-zinc-400 font-medium tracking-wide uppercase">
            Click microphone to speak
          </span>
        )}
      </div>
    </div>
  );
}
