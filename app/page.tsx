"use client";

import { useSpeech } from "@/hooks/useSpeech";
import Avatar from "@/components/Avatar";
import ControlPanel from "@/components/ControlPanel";
import TranscriptArea from "@/components/TranscriptArea";
import Toolbar from "@/components/Toolbar";
import GrammarSuggestion from "@/components/GrammarSuggestion";

export default function Home() {
  const {
    transcript,
    setTranscript,
    interimTranscript,
    isListening,
    supported,
    language,
    setLanguage,
    error,
    copied,
    isPlayingText,
    languages,
    toggleListening,
    handleCopy,
    handleClear,
    handleDownload,
    handlePlayTTS,
    textareaRef,
    // Grammar correction
    isCorrecting,
    loadingProgress,
    correctedText,
    originalText,
    checkGrammar,
    acceptCorrection,
    discardCorrection,
  } = useSpeech();

  return (
    <main className="min-h-screen w-full flex flex-col items-center bg-zinc-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.25),rgba(255,255,255,0))] text-zinc-100 px-4 pb-20 select-none">
      {/* Avatar Container: Exactly 150px from top */}
      <Avatar isListening={isListening} />

      {/* Main Container - Just below Avatar */}
      <div className="w-full max-w-2xl mt-4 flex flex-col gap-4 relative z-10">
        {/* Alerts / Error Messages */}
        {error && (
          <div className="bg-red-950/40 border border-red-800/50 backdrop-blur-md rounded-xl p-3 text-sm text-red-300 flex items-center gap-3">
            <svg
              className="w-5 h-5 flex-shrink-0 text-red-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
              />
            </svg>
            <p>{error}</p>
          </div>
        )}

        {!supported && (
          <div className="bg-amber-950/40 border border-amber-800/50 backdrop-blur-md rounded-xl p-4 text-sm text-amber-300 flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <svg
                className="w-5 h-5 flex-shrink-0 text-amber-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.008v.008H12v-.008Z"
                />
              </svg>
              <h4 className="font-semibold">Web Speech API Not Supported</h4>
            </div>
            <p className="text-zinc-300">
              Your browser doesn&apos;t support speech recognition. Please switch
              to Google Chrome, Microsoft Edge, or Apple Safari for the best
              experience.
            </p>
          </div>
        )}

        {/* Input/Output Display Area Card */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-md rounded-2xl p-5 shadow-2xl flex flex-col gap-4">
          {/* Controls Bar: Listening mic, Language selection */}
          <ControlPanel
            isListening={isListening}
            supported={supported}
            toggleListening={toggleListening}
            language={language}
            setLanguage={setLanguage}
            languages={languages}
          />

          {/* Text Area */}
          <TranscriptArea
            textareaRef={textareaRef}
            transcript={transcript}
            interimTranscript={interimTranscript}
            setTranscript={setTranscript}
          />

          {/* Grammar Suggestion Panel */}
          <GrammarSuggestion
            originalText={originalText}
            correctedText={correctedText}
            isCorrecting={isCorrecting}
            loadingProgress={loadingProgress}
            onAccept={acceptCorrection}
            onDiscard={discardCorrection}
          />

          {/* Bottom Toolbar */}
          <Toolbar
            transcript={transcript}
            interimTranscript={interimTranscript}
            isPlayingText={isPlayingText}
            copied={copied}
            isCorrecting={isCorrecting}
            isListening={isListening}
            handlePlayTTS={handlePlayTTS}
            handleCopy={handleCopy}
            handleDownload={handleDownload}
            handleClear={handleClear}
            checkGrammar={checkGrammar}
          />
        </div>
      </div>
    </main>
  );
}
