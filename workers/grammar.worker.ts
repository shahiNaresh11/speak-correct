import { pipeline, env } from "@huggingface/transformers";

// Disable loading local models since they reside on Hugging Face hub
env.allowLocalModels = false;

let corrector: any = null;

self.onmessage = async (event: MessageEvent) => {
  const { action, text } = event.data;

  if (action === "correct") {
    try {
      if (!corrector) {
        self.postMessage({
          status: "loading",
          progress: 0,
          message: "Initializing model...",
        });

        corrector = await pipeline(
          "text2text-generation",
          "Xenova/t5-base-grammar-correction",
          {
            session_options: {
              graphOptimizationLevel: "disabled",
            },
            progress_callback: (data: any) => {
              if (data.status === "downloading") {
                self.postMessage({
                  status: "progress",
                  file: data.file,
                  progress: data.progress || 0,
                  loaded: data.loaded || 0,
                  total: data.total || 0,
                });
              } else if (data.status === "ready") {
                self.postMessage({
                  status: "loading",
                  progress: 100,
                  message: "Model loaded! Preparing correction...",
                });
              }
            },
          }
        );
      }

      self.postMessage({ status: "correcting" });

      // T5 grammar correction model expects the prefix "grammar: "
      const prompt = `grammar: ${text}`;
      const results = await corrector(prompt, {
        max_new_tokens: 256,
        temperature: 0.0, // Low temperature for deterministic corrections
      });

      const correctedText = results[0]?.generated_text || text;

      self.postMessage({
        status: "success",
        correctedText: correctedText.trim(),
        originalText: text,
      });
    } catch (error: any) {
      console.error("Grammar worker error:", error);
      self.postMessage({
        status: "error",
        error: error.message || "An error occurred during grammar correction.",
      });
    }
  }
};
