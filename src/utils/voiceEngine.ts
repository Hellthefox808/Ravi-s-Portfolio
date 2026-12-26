/** Voice helpers for reliable browser TTS chunking, local-first voice picking, and STT errors */

export type VoiceLang = "en-IN" | "hi-IN" | "en-US";

export const VOICE_LANG_OPTIONS: Array<{ id: VoiceLang; label: string; hint: string }> = [
  { id: "en-IN", label: "EN-IN", hint: "Indian English" },
  { id: "hi-IN", label: "HI-IN", hint: "Hindi / Hinglish" },
  { id: "en-US", label: "EN-US", hint: "US English" },
];

export const VOICE_TEST_PHRASES: Record<VoiceLang, string> = {
  "en-IN": "Hello! Ravi AI voice output is working properly.",
  "hi-IN": "Namaste! Ravi AI ki voice ab bilkul theek kaam kar rahi hai.",
  "en-US": "Hello! Ravi AI voice output is working properly.",
};

/**
 * Strip Markdown, URLs, and code fences so text-to-speech sounds natural
 * instead of reading syntax characters or raw HTTPS links aloud.
 */
export function cleanTextForSpeech(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, " Code snippet omitted. ")
    .replace(/https?:\/\/[^\s)]+/gi, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^[\s]*[-*•]\s+/gm, "")
    .replace(/[*_#>|]/g, " ")
    .replace(/[·—–]+/g, ", ")
    .replace(/\n+/g, ". ")
    .replace(/\.{2,}/g, ".")
    .replace(/\s+([.,!?;:।])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Split long responses into sentence-sized chunks (<= maxChars) to prevent
 * Chrome/Chromium's Web Speech API ~15s/200-char abrupt cutoff bug.
 * Handles English punctuation (. ! ?) and Hindi danda (।).
 */
export function chunkTextForSpeech(text: string, maxChars = 175): string[] {
  const cleaned = cleanTextForSpeech(text);
  if (!cleaned) return [];
  if (cleaned.length <= maxChars) return [cleaned];

  const sentences = cleaned.match(/[^.!?।]+[.!?।]+|[^.!?।]+$/g) ?? [cleaned];
  const chunks: string[] = [];
  let current = "";

  const pushOversized = (segment: string) => {
    const words = segment.split(/\s+/).filter(Boolean);
    let line = "";
    for (const word of words) {
      if (!line) {
        line = word;
      } else if (line.length + 1 + word.length <= maxChars) {
        line += ` ${word}`;
      } else {
        chunks.push(line);
        line = word;
      }
    }
    if (line) chunks.push(line);
  };

  for (const rawSentence of sentences) {
    const sentence = rawSentence.trim();
    if (!sentence) continue;

    if (sentence.length > maxChars) {
      if (current) {
        chunks.push(current);
        current = "";
      }
      pushOversized(sentence);
      continue;
    }

    if (!current) {
      current = sentence;
    } else if (current.length + 1 + sentence.length <= maxChars) {
      current += ` ${sentence}`;
    } else {
      chunks.push(current);
      current = sentence;
    }
  }

  if (current) chunks.push(current);
  return chunks;
}

/**
 * Select the most reliable available browser voice.
 * Prefers localService OS voices first so TTS plays instantly even on slow/hotspot networks
 * where remote network voices can stall or silently fail.
 */
export function pickPreferredVoice(
  voices: Pick<SpeechSynthesisVoice, "name" | "lang" | "localService">[],
  lang: VoiceLang
): SpeechSynthesisVoice | undefined {
  if (voices.length === 0) return undefined;
  const target = lang.toLowerCase();
  const baseLang = target.split("-")[0] ?? "en";

  const pick = (predicate: (v: Pick<SpeechSynthesisVoice, "name" | "lang" | "localService">) => boolean) =>
    voices.find(predicate) as SpeechSynthesisVoice | undefined;

  return (
    // 1. Exact locale + local OS voice (fastest & most reliable on Windows/macOS/Android)
    pick((v) => v.localService && v.lang.toLowerCase() === target && /heera|neerja|ravi|lekha|kalpana|natural|neural|google/i.test(v.name)) ||
    pick((v) => v.localService && v.lang.toLowerCase() === target) ||
    // 2. Exact locale (any voice, e.g. Chrome Google Hindi / Google UK/IN English)
    pick((v) => v.lang.toLowerCase() === target && /google|natural|neural/i.test(v.name)) ||
    pick((v) => v.lang.toLowerCase() === target) ||
    // 3. Same base language local first, then remote
    pick((v) => v.localService && v.lang.toLowerCase().startsWith(`${baseLang}-`)) ||
    pick((v) => v.lang.toLowerCase().startsWith(`${baseLang}-`)) ||
    // 4. For hi-IN without a Hindi pack, prefer Indian English (en-IN) over US English
    (target === "hi-in"
      ? pick((v) => v.localService && v.lang.toLowerCase() === "en-in") ||
        pick((v) => v.lang.toLowerCase() === "en-in")
      : undefined) ||
    // 5. Reliable English fallback (local first)
    pick((v) => v.localService && v.lang.toLowerCase().startsWith("en-")) ||
    pick((v) => v.lang.toLowerCase().startsWith("en-")) ||
    (voices[0] as SpeechSynthesisVoice)
  );
}

/** Prime Web Speech synthesis inside a user click/tap gesture to satisfy browser autoplay rules. */
export function unlockSpeechSynthesis(): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    const synth = window.speechSynthesis;
    if (synth.paused) synth.resume();
    if (!synth.speaking && !synth.pending) {
      const primer = new SpeechSynthesisUtterance(" ");
      primer.volume = 0;
      primer.rate = 10;
      synth.speak(primer);
    }
  } catch {
    // Ignore unsupported autoplay primer edge cases
  }
}

/** Check whether browser SpeechRecognition is available in the current environment. */
export function isSpeechRecognitionAvailable(): boolean {
  if (typeof window === "undefined") return false;
  const win = window as unknown as {
    SpeechRecognition?: unknown;
    webkitSpeechRecognition?: unknown;
  };
  return Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
}

/** Convert raw Web Speech API error codes into clear, actionable messages. */
export function formatSpeechError(errorCode: string): string | null {
  switch (errorCode) {
    case "no-speech":
      return "Didn't catch any speech. Check your mic and speak closer, then try again.";
    case "aborted":
      return null;
    case "not-allowed":
    case "service-not-allowed":
      return "Microphone permission blocked. Allow mic access in browser settings and retry.";
    case "audio-capture":
      return "No microphone detected. Check your Windows/browser audio input device.";
    case "network":
      return "Speech recognition needs Chrome/Edge cloud access (blocked or unstable network). You can still type and listen to spoken answers.";
    case "language-not-supported":
      return "Selected voice language is not supported by this browser. Try EN-IN or EN-US.";
    default:
      return `Voice input error (${errorCode}). Please try again.`;
  }
}

export function formatTtsError(errorCode: string): string | null {
  switch (errorCode) {
    case "canceled":
    case "interrupted":
      return null;
    case "not-allowed":
      return "Browser blocked audio playback. Click the Listen button directly to play speech.";
    case "audio-busy":
    case "audio-hardware":
      return "Audio output device is busy or unavailable.";
    case "voice-unavailable":
    case "synthesis-unavailable":
      return "No compatible voice is installed for this language. Try switching to EN-US or EN-IN.";
    case "network":
      return "Remote voice failed on this network. Switch to a local OS voice (EN-IN / EN-US).";
    default:
      return `Could not speak reply (${errorCode}). Try switching voice language.`;
  }
}
