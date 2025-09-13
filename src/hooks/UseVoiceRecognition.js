import { useEffect, useCallback, useRef } from "react";

export const useVoiceRecognition = () => {
  const recognitionRef = useRef(null);
  const isListeningRef = useRef(false);

  const updateColorsBasedOnTime = useCallback(() => {
    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();
    const root = document.documentElement;

    const timeDisplay = document.getElementById("time-display");
    if (timeDisplay) {
      timeDisplay.textContent = `${hour}:${minute.toString().padStart(2, "0")}`;
    }

    if (hour >= 6 && hour < 18) {
      root.style.setProperty("--color-background", "hsl(48, 40%, 92%)");
      root.style.setProperty("--color-foreground", "hsl(30, 25%, 25%)");
      root.style.setProperty("--color-accent", "hsl(80, 20%, 30%)");
      root.style.setProperty("--color-surface", "hsl(48, 40%, 98%)");
      root.style.setProperty("--color-surface-1", "hsl(48, 40%, 96%)");
      root.style.setProperty("--color-border", "hsl(48, 30%, 85%)");
    } else if (hour >= 18 && hour < 22) {
      root.style.setProperty("--color-background", "hsl(45, 35%, 85%)");
      root.style.setProperty("--color-foreground", "hsl(30, 25%, 25%)");
      root.style.setProperty("--color-accent", "hsl(100, 15%, 65%)");
      root.style.setProperty("--color-surface", "hsl(45, 35%, 92%)");
      root.style.setProperty("--color-surface-1", "hsl(45, 35%, 90%)");
      root.style.setProperty("--color-border", "hsl(45, 25%, 75%)");
    } else {
      root.style.setProperty("--color-background", "hsl(30, 25%, 25%)");
      root.style.setProperty("--color-foreground", "hsl(48, 40%, 92%)");
      root.style.setProperty("--color-accent", "hsl(70, 25%, 35%)");
      root.style.setProperty("--color-surface", "hsl(30, 20%, 35%)");
      root.style.setProperty("--color-surface-1", "hsl(30, 20%, 30%)");
      root.style.setProperty("--color-border", "hsl(30, 15%, 40%)");
    }
  }, []);

  const processVoiceCommand = useCallback((transcript) => {
    const systemResponse = document.getElementById("system-response");
    if (!systemResponse) return;

    const commandGroups = {
      next: [
        "next",
        "continue",
        "proceed",
        "forward",
        "skip",
        "advance",
        "move on",
      ],
      back: [
        "back",
        "previous",
        "return",
        "go back",
        "before",
        "last",
        "rewind",
      ],
      help: [
        "help",
        "support",
        "assist",
        "what can i do",
        "options",
        "commands",
        "what to say",
      ],
    };

    const normalizedTranscript = transcript.toLowerCase().trim();

    let matchedCommand = null;
    for (const [action, variations] of Object.entries(commandGroups)) {
      if (variations.some((word) => normalizedTranscript.includes(word))) {
        matchedCommand = action;
        break;
      }
    }

    if (matchedCommand === "next") {
      const continueBtn = document.querySelector(
        ".primary-btn:not([disabled])"
      );
      if (continueBtn) continueBtn.click();
      systemResponse.textContent = "Moving forward...";
    } else if (matchedCommand === "back") {
      const backBtn = document.querySelector(".secondary-btn");
      if (backBtn) backBtn.click();
      systemResponse.textContent = "Going back...";
    } else if (matchedCommand === "help") {
      systemResponse.textContent =
        'Try saying: "Next", "Back", or "Help" in your language';
    } else {
      systemResponse.textContent = `I heard: "${transcript}". Try "next", "back", or "help".`;
    }
  }, []);

  const initSpeechRecognition = useCallback(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      const voiceStatus = document.getElementById("voice-status");
      if (voiceStatus)
        voiceStatus.textContent = "Voice not supported in this browser";
      return null;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.lang = navigator.language || "en-US";

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .slice(-1)[0][0]
        .transcript.toLowerCase()
        .trim();

      const userTranscript = document.getElementById("user-transcript");
      if (userTranscript) userTranscript.textContent = transcript;

      if (event.results[0].isFinal) {
        processVoiceCommand(transcript);
      }
    };

    recognition.onerror = (event) => {
      if (event.error !== "no-speech") {
        const voiceStatus = document.getElementById("voice-status");
        if (voiceStatus) {
          voiceStatus.textContent = `Error: ${event.error}`;
          console.log(event.error);
        }
      }
    };

    recognition.onend = () => {
      if (isListeningRef.current) {
        setTimeout(() => recognition.start(), 500);
      }
    };

    return recognition;
  }, [processVoiceCommand]);

  useEffect(() => {
    updateColorsBasedOnTime();
    const colorInterval = setInterval(updateColorsBasedOnTime, 60000);

    const recognition = initSpeechRecognition();
    if (recognition) {
      recognitionRef.current = recognition;
      isListeningRef.current = true;

      try {
        recognition.start();
        const voiceStatus = document.getElementById("voice-status");
        if (voiceStatus) voiceStatus.textContent = "Listening...";
        document.body.classList.add("listening");
      } catch (error) {
        console.log("Voice recognition starting...");
      }
    }

    return () => {
      clearInterval(colorInterval);
      isListeningRef.current = false;
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (error) {}
      }
      document.body.classList.remove("listening");
    };
  }, [initSpeechRecognition, updateColorsBasedOnTime]);

  return null;
};
