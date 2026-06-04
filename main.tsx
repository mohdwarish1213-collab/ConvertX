import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Type, Copy, Check, Scissors, RotateCcw } from 'lucide-react';

export default function TextCase() {
  const [text, setText] = useState<string>('Convert any string layout into coding casing formats automatically!');
  const [copied, setCopied] = useState<boolean>(false);

  const camelCase = (str: string) => {
    return str
      .toLowerCase()
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .split(/\s+/)
      .map((word, idx) => {
        if (idx === 0) return word;
        return word.charAt(0).toUpperCase() + word.slice(1);
      })
      .join('');
  };

  const titleCase = (str: string) => {
    return str
      .toLowerCase()
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const snakeCase = (str: string) => {
    return str
      .toLowerCase()
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .trim()
      .split(/\s+/)
      .join('_');
  };

  const kebabCase = (str: string) => {
    return str
      .toLowerCase()
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .trim()
      .split(/\s+/)
      .join('-');
  };

  const transform = (type: 'upper' | 'lower' | 'title' | 'camel' | 'snake' | 'kebab') => {
    let result = '';
    switch (type) {
      case 'upper':
        result = text.toUpperCase();
        break;
      case 'lower':
        result = text.toLowerCase();
        break;
      case 'title':
        result = titleCase(text);
        break;
      case 'camel':
        result = camelCase(text);
        break;
      case 'snake':
        result = snakeCase(text);
        break;
      case 'kebab':
        result = kebabCase(text);
        break;
    }
    setText(result);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="text-case-container" className="space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        
        <textarea
          id="text-case-textarea"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 font-medium text-slate-800 dark:text-slate-100"
          placeholder="Paste or type string characters here..."
        />

        {/* Casing action grid and copies */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-100 dark:border-slate-850 pt-4 gap-4">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 w-full sm:w-auto">
            <button
              onClick={() => transform('upper')}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-650 rounded-lg text-xs font-bold cursor-pointer transition-colors"
            >
              UPPERCASE
            </button>
            <button
              onClick={() => transform('lower')}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-650 rounded-lg text-xs font-bold cursor-pointer transition-colors"
            >
              lowercase
            </button>
            <button
              onClick={() => transform('title')}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-650 rounded-lg text-xs font-bold cursor-pointer transition-colors"
            >
              Title Case
            </button>
            <button
              onClick={() => transform('camel')}
              className="px-3 py-2 bg-slate-105 hover:bg-slate-200 text-slate-650 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors"
            >
              camelCase
            </button>
            <button
              onClick={() => transform('snake')}
              className="px-3 py-2 bg-slate-105 hover:bg-slate-200 text-slate-650 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors"
            >
              snake_case
            </button>
            <button
              onClick={() => transform('kebab')}
              className="px-3 py-2 bg-slate-105 hover:bg-slate-200 text-slate-650 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors"
            >
              kebab-case
            </button>
          </div>

          <div className="flex gap-2.5 w-full sm:w-auto justify-end">
            <button
              onClick={() => setText('')}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-500 cursor-pointer"
            >
              Reset
            </button>
            <button
              onClick={handleCopy}
              disabled={text.length === 0}
              className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm transition-all disabled:opacity-50"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-cyan-405" />
                  Copied Text!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Output
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
