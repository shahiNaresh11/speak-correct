self.onmessage = async (event: MessageEvent) => {
  const { action, text, apiUrl } = event.data;

  if (action === "correct") {
    try {
      self.postMessage({ status: "correcting" });

      const url = apiUrl || "http://localhost:8000/correct";
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      self.postMessage({
        status: "success",
        correctedText: data.corrected,
        originalText: text,
      });
    } catch (error: any) {
      console.error("Grammar worker error:", error);
      self.postMessage({
        status: "error",
        error: `Failed to connect to the correction server. Make sure your FastAPI backend is running at ${
          apiUrl || "http://localhost:8000/correct"
        }. Error: ${error.message || error}`,
      });
    }
  }
};

export {};

