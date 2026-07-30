"use client";

import { useState, useEffect, useRef, useCallback } from "react";

export interface Language {
  code: string;
  name: string;
}

export interface LoadingProgress {
  file: string;
  progress: number;
  message: string;
}

export const languages: Language[] = [
  { code: "en-US", name: "English (US)" },
  { code: "en-GB", name: "English (UK)" },
  { code: "es-ES", name: "Español (España)" },
  { code: "fr-FR", name: "Français (France)" },
  { code: "de-DE", name: "Deutsch (Deutschland)" },
  { code: "it-IT", name: "Italiano (Italia)" },
  { code: "hi-IN", name: "हिन्दी (India)" },
  { code: "zh-CN", name: "中文 (简体)" },
  { code: "ja-JP", name: "日本語 (日本)" },
  { code: "pt-BR", name: "Português (Brasil)" },
];

export function useSpeech() {
  const [transcript, setTranscript] = useState<string>("");
  const [interimTranscript, setInterimTranscript] = useState<string>("");
  const [isListening, setIsListening] = useState<boolean>(false);
  const [supported, setSupported] = useState<boolean>(true);
  const [language, setLanguage] = useState<string>("en-US");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [isPlayingText, setIsPlayingText] = useState<boolean>(false);

  // Grammar correction states
  const [isCorrecting, setIsCorrecting] = useState<boolean>(false);
  const [loadingProgress, setLoadingProgress] = useState<LoadingProgress | null>(null);
  const [correctedText, setCorrectedText] = useState<string | null>(null);
  const [originalText, setOriginalText] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const workerRef = useRef<Worker | null>(null);
  const prevListeningRef = useRef<boolean>(false);
  const languageRef = useRef<string>(language);
  const transcriptRef = useRef<string>("");

  // Initialize Web Worker for grammar correction
  useEffect(() => {
    const worker = new Worker(
      new URL("../workers/grammar.worker.ts", import.meta.url)
    );

    worker.onmessage = (event: MessageEvent) => {
      const data = event.data;
      switch (data.status) {
        case "loading":
          setIsCorrecting(true);
          setLoadingProgress({
            file: "grammar-model",
            progress: data.progress,
            message: data.message,
          });
          break;
        case "progress":
          setIsCorrecting(true);
          setLoadingProgress({
            file: data.file,
            progress: data.progress,
            message: `Downloading model weights... (${Math.round(data.progress)}%)`,
          });
          break;
        case "correcting":
          setIsCorrecting(true);
          setLoadingProgress(null);
          break;
        case "success":
          setIsCorrecting(false);
          setLoadingProgress(null);
          setOriginalText(data.originalText);
          setCorrectedText(data.correctedText);

          // Auto-speak correction if text differs
          if (
            data.correctedText.toLowerCase().trim() !==
            data.originalText.toLowerCase().trim()
          ) {
            const synth = window.speechSynthesis;
            if (synth) {
              // Small delay to let the UI update first
              setTimeout(() => {
                const msg = new SpeechSynthesisUtterance(
                  `The better form of this is: ${data.correctedText}`
                );
                msg.lang = languageRef.current;
                msg.rate = 0.95;
                synth.speak(msg);
              }, 400);
            }
          }
          break;
        case "error":
          setIsCorrecting(false);
          setLoadingProgress(null);
          setError(data.error);
          break;
      }
    };

    workerRef.current = worker;

    return () => {
      worker.terminate();
    };
  }, []);

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (!SpeechRecognition) {
        setSupported(false);
        return;
      }

      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = language;

      rec.onresult = (event: any) => {
        let interim = "";
        let final = "";

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript + " ";
          } else {
            interim += event.results[i][0].transcript;
          }
        }

        if (final) {
          setTranscript((prev) => prev + final);
        }
        setInterimTranscript(interim);
      };

      rec.onerror = (event: any) => {
        console.error("Speech Recognition Error:", event.error);
        if (event.error === "not-allowed") {
          setError("Microphone access denied. Please enable microphone permissions in your browser.");
        } else if (event.error === "network") {
          setError("Network error occurred. The Web Speech API requires an active internet connection on some browsers.");
        } else {
          setError(`Error occurred: ${event.error}`);
        }
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
        setInterimTranscript("");
      };

      recognitionRef.current = rec;
    }

    // Cleanup on unmount or language change
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          // ignore
        }
      }
    };
  }, [language]);

  // Keep refs in sync
  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  useEffect(() => {
    transcriptRef.current = transcript;
  }, [transcript]);

  // Scroll textarea to bottom when transcript changes
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.scrollTop = textareaRef.current.scrollHeight;
    }
  }, [transcript, interimTranscript]);

  // Auto-trigger grammar check when user stops speaking
  useEffect(() => {
    if (prevListeningRef.current && !isListening) {
      // User just stopped speaking
      const textToCheck = transcriptRef.current;
      if (textToCheck && textToCheck.trim().length > 0) {
        // Only run grammar check if the language is English
        if (!languageRef.current.startsWith("en")) {
          prevListeningRef.current = isListening;
          return;
        }
        // Small delay to let final transcript settle
        const timer = setTimeout(() => {
          setCorrectedText(null);
          setOriginalText(null);
          setIsCorrecting(true);
          workerRef.current?.postMessage({
            action: "correct",
            text: transcriptRef.current.trim(),
            apiUrl: process.env.NEXT_PUBLIC_API_URL,
          });
        }, 500);
        prevListeningRef.current = isListening;
        return () => clearTimeout(timer);
      }
    }
    prevListeningRef.current = isListening;
  }, [isListening]);

  const toggleListening = () => {
    if (!supported) return;

    setError(null);
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current?.start();
        setIsListening(true);
      } catch (err: any) {
        console.error("Failed to start speech recognition", err);
        setError("Could not start speech recognition. Please refresh and try again.");
        setIsListening(false);
      }
    }
  };

  const handleCopy = async () => {
    const textToCopy = transcript || interimTranscript;
    if (!textToCopy) return;

    try {
      await navigator.clipboard.writeText(textToCopy.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text:", err);
    }
  };

  const handleClear = () => {
    setTranscript("");
    setInterimTranscript("");
    setCorrectedText(null);
    setOriginalText(null);
  };

  const handleDownload = () => {
    const textToDownload = transcript || interimTranscript;
    if (!textToDownload) return;

    const element = document.createElement("a");
    const file = new Blob([textToDownload.trim()], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "speech-transcript.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handlePlayTTS = () => {
    if (typeof window === "undefined") return;
    const synth = window.speechSynthesis;
    if (!synth) {
      setError("Text-to-Speech is not supported in this browser.");
      return;
    }

    if (synth.speaking) {
      synth.cancel();
      setIsPlayingText(false);
      return;
    }

    const textToSpeak = transcript || interimTranscript;
    if (!textToSpeak) {
      const msg = new SpeechSynthesisUtterance("There is no text to play. Please speak or type first.");
      msg.lang = language;
      synth.speak(msg);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = language;
    utterance.onend = () => setIsPlayingText(false);
    utterance.onerror = () => setIsPlayingText(false);

    setIsPlayingText(true);
    synth.speak(utterance);
  };

  const checkGrammar = () => {
    const textToCheck = transcript || interimTranscript;
    if (!textToCheck.trim()) return;

    // Verify language is English before sending
    if (!language.startsWith("en")) {
      setError("Grammar correction is currently only supported for English.");
      return;
    }

    setError(null);
    setCorrectedText(null);
    setOriginalText(null);
    setIsCorrecting(true);

    workerRef.current?.postMessage({
      action: "correct",
      text: textToCheck.trim(),
      apiUrl: process.env.NEXT_PUBLIC_API_URL,
    });
  };

  const acceptCorrection = () => {
    if (correctedText) {
      setTranscript(correctedText);
      setCorrectedText(null);
      setOriginalText(null);
    }
  };

  const discardCorrection = () => {
    setCorrectedText(null);
    setOriginalText(null);
  };

  return {
    transcript,
    setTranscript,
    interimTranscript,
    isListening,
    supported,
    language,
    setLanguage,
    error,
    setError,
    copied,
    isPlayingText,
    languages,
    toggleListening,
    handleCopy,
    handleClear,
    handleDownload,
    handlePlayTTS,
    textareaRef,
    // Grammar addition
    isCorrecting,
    loadingProgress,
    correctedText,
    originalText,
    checkGrammar,
    acceptCorrection,
    discardCorrection,
  };
}
