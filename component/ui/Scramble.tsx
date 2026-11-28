"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useInView } from "motion/react";

export interface ScrambleTextOptions {
  text: string;
  className?: string;
  characters?: string;
  intervalMs?: number;
  revealStep?: number;
  viewportThreshold?: number;
}

interface ScrambleTextProps {
  options: ScrambleTextOptions;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function renderCharacterSlots(value: string, keyPrefix: string) {
  return value.split("\n").map((line, lineIndex) => (
    <span
      key={`${keyPrefix}-line-${lineIndex}`}
      className="flex min-h-[1.2em] flex-wrap"
    >
      {Array.from(line).map((character, characterIndex) => (
        <span
          key={`${keyPrefix}-${lineIndex}-${characterIndex}`}
          className="flex h-[1.2em] w-[1ch] shrink-0 items-center justify-center overflow-hidden leading-none"
        >
          {character === " " || character === "\t" ? "\u00a0" : character}
        </span>
      ))}
    </span>
  ));
}

export default function ScrambleText({ options }: ScrambleTextProps) {
  const textLength = Array.from(options.text).length;
  const interval = 150 / textLength; // Adjust the divisor to control speed

  const {
    text,
    className = "",
    characters = CHARS,
    intervalMs = interval,
    revealStep = 1 / 3,
    viewportThreshold = 0.5,
  } = options;
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(textRef, { amount: viewportThreshold });

  const triggerScramble = useCallback(() => {
    const textCharacters = Array.from(text);
    let iteration = 0;

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDisplayText(
        textCharacters
          .map((char, index) => {
            if (/\s/.test(char)) return char;
            if (index < iteration) return textCharacters[index];
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join("")
      );

      if (iteration >= textCharacters.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
      }

      iteration += revealStep;
    }, intervalMs);
  }, [characters, intervalMs, revealStep, text]);

  useEffect(() => {
    if (isInView) triggerScramble();

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isInView, triggerScramble]);

  return (
    <span
      ref={textRef}
      onMouseEnter={triggerScramble}
      className={`relative inline-block max-w-full align-middle font-mono leading-[1.2] cursor-pointer select-none ${className}`}
    >
      <span aria-hidden="true" className="invisible flex flex-col">
        {renderCharacterSlots(text, "reserved")}
      </span>
      <span aria-hidden="true" className="absolute inset-0 flex flex-col">
        {renderCharacterSlots(displayText, "display")}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
