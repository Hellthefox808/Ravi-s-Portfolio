import React from "react";

interface MarkdownContentProps {
  content: string;
  className?: string;
}

function isSafeUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" || parsed.protocol === "http:" || parsed.protocol === "mailto:";
  } catch {
    return false;
  }
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*|https?:\/\/[^\s)<>]+)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${idx++}`;

    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong key={key} className="font-semibold text-white">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(
        <code
          key={key}
          className="rounded-md border border-white/10 bg-white/[0.08] px-1.5 py-[1px] font-mono text-[0.88em] leading-snug text-sky-200"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      parts.push(
        <em key={key} className="italic text-slate-200">
          {token.slice(1, -1)}
        </em>
      );
    } else if (isSafeUrl(token)) {
      parts.push(
        <a
          key={key}
          href={token}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sky-300 underline decoration-sky-300/40 underline-offset-2 hover:text-white transition-colors break-all"
        >
          {token}
        </a>
      );
    } else {
      parts.push(token);
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

export default function MarkdownContent({ content, className = "" }: MarkdownContentProps) {
  if (!content) return null;

  const lines = content.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let inCodeBlock = false;
  let codeLines: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? "";
    const trimmed = line.trim();

    if (trimmed.startsWith("```")) {
      if (inCodeBlock) {
        blocks.push(
          <pre
            key={`code-${i}`}
            className="my-3 overflow-x-auto rounded-xl border border-white/10 bg-[#03060c] p-3.5 font-mono text-[11px] leading-relaxed text-sky-100"
          >
            <code>{codeLines.join("\n")}</code>
          </pre>
        );
        codeLines = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    if (trimmed === "---") {
      blocks.push(<hr key={`hr-${i}`} className="my-4 border-white/10" />);
      continue;
    }

    if (line.startsWith("#### ")) {
      blocks.push(
        <h5 key={`h4-${i}`} className="mt-3 mb-1 font-mono text-xs font-semibold uppercase tracking-wider text-slate-200">
          {renderInline(line.slice(5), `h4-${i}`)}
        </h5>
      );
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(
        <h4 key={`h3-${i}`} className="mt-4 mb-1.5 font-display text-sm font-semibold text-sky-200">
          {renderInline(line.slice(4), `h3-${i}`)}
        </h4>
      );
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(
        <h3 key={`h2-${i}`} className="mt-5 mb-2 border-b border-white/10 pb-1 font-display text-base font-bold text-white">
          {renderInline(line.slice(3), `h2-${i}`)}
        </h3>
      );
      continue;
    }

    if (line.startsWith("# ")) {
      blocks.push(
        <h2 key={`h1-${i}`} className="mt-2 mb-3 font-display text-lg font-bold tracking-tight text-white">
          {renderInline(line.slice(2), `h1-${i}`)}
        </h2>
      );
      continue;
    }

    if (trimmed.startsWith("> ")) {
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className="my-2 border-l-2 border-sky-300/40 pl-3 text-xs leading-relaxed text-slate-300"
        >
          {renderInline(trimmed.slice(2), `bq-${i}`)}
        </blockquote>
      );
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const text = trimmed.replace(/^[-*]\s+/, "");
      const checkboxMatch = text.match(/^\[( |x|X)\]\s+(.*)$/);
      if (checkboxMatch) {
        const checked = checkboxMatch[1]?.toLowerCase() === "x";
        blocks.push(
          <div key={`chk-${i}`} className="my-1 flex items-start gap-2 pl-1 text-xs leading-relaxed text-slate-300">
            <span
              aria-hidden="true"
              className={`mt-1 inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border text-[9px] ${
                checked ? "border-sky-300 bg-sky-300/20 text-white" : "border-white/25"
              }`}
            >
              {checked ? "✓" : ""}
            </span>
            <span>{renderInline(checkboxMatch[2] ?? "", `chk-${i}`)}</span>
          </div>
        );
      } else {
        blocks.push(
          <div key={`li-${i}`} className="my-1 flex items-start gap-2 pl-1.5 text-xs leading-relaxed text-slate-300">
            <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-300/80" />
            <span>{renderInline(text, `li-${i}`)}</span>
          </div>
        );
      }
      continue;
    }

    const numMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
    if (numMatch) {
      blocks.push(
        <div key={`ol-${i}`} className="my-1 flex items-start gap-2 pl-1 text-xs leading-relaxed text-slate-300">
          <span className="mt-0.5 shrink-0 rounded bg-white/8 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-sky-200">
            {numMatch[1]}
          </span>
          <span>{renderInline(numMatch[2] ?? "", `ol-${i}`)}</span>
        </div>
      );
      continue;
    }

    if (trimmed === "") {
      blocks.push(<div key={`sp-${i}`} className="h-1.5" />);
      continue;
    }

    blocks.push(
      <p key={`p-${i}`} className="my-1 text-xs leading-relaxed text-slate-300">
        {renderInline(line, `p-${i}`)}
      </p>
    );
  }

  if (inCodeBlock && codeLines.length > 0) {
    blocks.push(
      <pre
        key="code-tail"
        className="my-3 overflow-x-auto rounded-xl border border-white/10 bg-[#03060c] p-3.5 font-mono text-[11px] leading-relaxed text-sky-100"
      >
        <code>{codeLines.join("\n")}</code>
      </pre>
    );
  }

  return <div className={`space-y-0.5 break-words ${className}`}>{blocks}</div>;
}
