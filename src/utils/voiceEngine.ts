/** Voice helpers for reliable browser TTS chunking and clean speech transcripts */

export type VoiceLang = "en-IN" | "hi-IN" | "en-US";

export const VOICE_LANG_OPTIONS: Array<{ id: VoiceLang; label: string; hint: string }> = [
  { id: "en-IN", label: "EN-IN", hint: "Indian English" },
  { id: "hi-IN", label: "HI-IN", hint: "Hindi / Hinglish" },
  { id: "en-US", label: "EN-US", hint: "US English" },
];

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
    .replace(/\s+([.,!?;:])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Split long responses into sentence-sized chunks (<= maxChars) to prevent
 * Chrome/Chromium's Web Speech API ~15s/200-char abrupt cutoff bug.
 */
export function chunkTextForSpeech(text: string, maxChars = 175): string[] {
  const cleaned = cleanTextForSpeech(text);
  if (!cleaned) return [];
  if (cleaned.length <= maxChars) return [cleaned];

  const sentences = cleaned.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [cleaned];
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

/** Select the best available browser voice matching the chosen language. */
export function pickPreferredVoice(
  voices: SpeechSynthesisVoice[],
  lang: VoiceLang
): SpeechSynthesisVoice | undefined {
  if (voices.length === 0) return undefined;
  const target = lang.toLowerCase();
  const baseLang = target.split("-")[0] ?? "en";

  return (
    voices.find((v) => v.lang.toLowerCase() === target && /google|natural|neural|heera|neerja/i.test(v.name)) ||
    voices.find((v) => v.lang.toLowerCase() === target) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(`${baseLang}-`) && /google|natural/i.test(v.name)) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(`${baseLang}-`)) ||
    voices.find((v) => v.lang.toLowerCase().startsWith("en-")) ||
    voices[0]
  );
}

/** Convert raw Web Speech API error codes into clear, actionable messages. */
export function formatSpeechError(errorCode: string): string | null {
  switch (errorCode) {
    case "no-speech":
      return null;
    case "aborted":
      return null;
    case "not-allowed":
    case "service-not-allowed":
      return "Microphone permission blocked. Allow mic access in browser settings and retry.";
    case "audio-capture":
      return "No microphone detected. Check your audio input device.";
    case "network":
      return "Voice recognition network error. Check your connection or switch to typing.";
    case "language-not-supported":
      return "Selected voice language is not supported by this browser. Try EN-IN or EN-US.";
    default:
      return `Voice input error (${errorCode}). Please try again.`;
  }
}
