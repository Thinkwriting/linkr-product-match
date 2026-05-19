"use client";

import { useLayoutEffect, useRef } from "react";

import { T } from "../../data/tokens";

interface TextSlotProps {
  value: string;
  placeholder: string;
  onChange: (next: string) => void;
  onSubmit?: () => void;
  disabled?: boolean;
}

/**
 * 行内自适应宽度的文字槽位 —— mad-libs 句子里「竞品 / 产品」这类自由文本输入。
 * 视觉对齐 mock 的 .slot-input：米灰底、与下拉槽位同款。宽度由一个隐藏的
 * ghost span 量出 `value || placeholder` 的实际宽度后写回 input。
 */
export function TextSlot({ value, placeholder, onChange, onSubmit, disabled }: TextSlotProps) {
  const ghostRef = useRef<HTMLSpanElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    const ghost = ghostRef.current;
    const input = inputRef.current;
    if (!ghost || !input) return;
    input.style.width = `${ghost.offsetWidth + 10}px`;
  }, [value, placeholder]);

  return (
    <span className="text-slot-wrap">
      <span className="text-slot-ghost" ref={ghostRef} aria-hidden>
        {value || placeholder}
      </span>
      <input
        ref={inputRef}
        className="text-slot-input"
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            onSubmit?.();
          }
        }}
      />
      <style jsx>{`
        .text-slot-wrap {
          position: relative;
          display: inline-block;
          vertical-align: baseline;
        }
        .text-slot-ghost {
          position: absolute;
          visibility: hidden;
          white-space: pre;
          left: 0;
          top: 0;
          font-size: 16.5px;
          font-weight: 600;
          padding: 0 9px;
        }
        .text-slot-input {
          border: 0;
          outline: 0;
          background: ${T.slot};
          border-radius: 7px;
          font-size: 16.5px;
          font-weight: 600;
          line-height: 1.5;
          color: ${T.nearBlack};
          padding: 2px 9px;
          min-width: 60px;
          transition:
            background 150ms,
            box-shadow 150ms;
        }
        .text-slot-input::placeholder {
          color: ${T.stone};
          font-weight: 600;
        }
        .text-slot-input:hover {
          background: ${T.parchment};
        }
        .text-slot-input:focus {
          background: white;
          box-shadow: inset 0 0 0 1.5px ${T.terracotta};
        }
      `}</style>
    </span>
  );
}
