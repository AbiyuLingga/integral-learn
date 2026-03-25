'use client';
import React from 'react';
import 'katex/dist/katex.min.css';
import katex from 'katex';

interface MathDisplayProps {
  math: string;
  block?: boolean;
  className?: string;
}

export default function MathDisplay({ math, block = false, className = '' }: MathDisplayProps) {
  let rendered = '';
  try {
    rendered = katex.renderToString(math, {
      displayMode: block,
      throwOnError: false,
      strict: false,
    });
  } catch {
    rendered = `<span style="color:#f87171">${math}</span>`;
  }

  if (block) {
    return (
      <div
        className={`overflow-x-auto ${className}`}
        dangerouslySetInnerHTML={{ __html: rendered }}
      />
    );
  }
  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: rendered }}
    />
  );
}
