"use client";

import { Syntax } from "@/web/syntax";
import { useState } from "react";
import { Icon } from "@iconify/react";

interface CodeBlockProps {
  children: string;
  language?: string;
  filename?: string;
}

export function CodeBlock({
  children,
  language = "typescript",
  filename,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="code-block-container">
      <div className="code-block-header">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div>
            <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></div>
            <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
          </div>
          {filename && <span className="text-neutral-300">{filename}</span>}
          {language && !filename && (
            <span className="text-neutral-400 text-xs">{language}</span>
          )}
        </div>
        <button onClick={copyToClipboard} className="copy-button">
          {copied ? (
            <>
              <Icon icon="lucide:check" className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Copied!</span>
            </>
          ) : (
            <>
              <Icon icon="lucide:copy" className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Copy</span>
            </>
          )}
        </button>
      </div>
      <pre
        style={{ margin: 0, borderTopLeftRadius: 0, borderTopRightRadius: 0 }}
      >
        <code>
          <Syntax code={children} lang={language} dark />
        </code>
      </pre>
    </div>
  );
}
