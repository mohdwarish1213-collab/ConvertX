import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Type, Sparkles, Copy, Check, Scissors, AlertCircle, FileText } from 'lucide-react';

export default function WordCount() {
  const [text, setText] = useState<string>('');
  const [stats, setStats] = useState({
    words: 0,
    characters: 0,
    charactersNoSpaces: 0,
    sentences: 0,
    paragraphs: 0,
    readingTime: 0
  });
  const [keywords, setKeywords] = useState<{ word: string; count: number; pct: number }[]>([]);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    analyzeText(text);
  }, [text]);

  const analyzeText = (rawText: string) => {
    if (!rawText.trim()) {
      setStats({
        words: 0,
        characters: 0,
        charactersNoSpaces: 0,
        sentences: 0,
        paragraphs: 0,
        readingTime: 0
      });
      setKeywords([]);
      return;
    }

    const chars = rawText.length;
    const charsNoSpaces = rawText.replace(/\s/g, '').length;
    
    // Words match via regex split
    const wordArr = rawText.trim().split(/\s+/).filter(w => w.length > 0);
    const words = wordArr.length;

    // Sentences match
    const sentences = rawText.split(/[.!?]+/).filter(s => s.trim().length > 0).length;

    // Paragraphs split
    const paragraphs = rawText.split(/\n+/).filter(p => p.trim().length > 0).length;

    // Reading time (average speed 200 WPM)
    const readingTime = Math.ceil(words / 200);

    setStats({
      words,
      characters: chars,
      charactersNoSpaces: charsNoSpaces,
      sentences,
      paragraphs,
      readingTime
    });

    // Compute top keyword density
    const stopWords = new Set(['the', 'and', 'a', 'to', 'of', 'in', 'is', 'it', 'you', 'that', 'this', 'for', 'on', 'with', 'as', 'at', 'by', 'an', 'be', 'or', 'are', 'was', 'if', 'has', 'from', 'but', 'not']);
    const frequencies: { [key: string]: number } = {};
    
    wordArr.forEach(w => {
      const cleaned = w.toLowerCase().replace(/[^a-zA-Z0-9]/g, '');
      if (cleaned && cleaned.length > 2 && !stopWords.has(cleaned)) {
        frequencies[cleaned] = (frequencies[cleaned] || 0) + 1;
      }
    });

    const sortedKeywords = Object.entries(frequencies)
      .map(([word, count]) => ({
        word,
        count,
        pct: Number(((count / words) * 100).toFixed(1))
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    setKeywords(sortedKeywords);
  };

  const transformCase = (type: 'upper' | 'lower' | 'trim') => {
    if (type === 'upper') {
      setText(text.toUpperCase());
    } else if (type === 'lower') {
      setText(text.toLowerCase());
    } else if (type === 'trim') {
      setText(text.replace(/\s+/g, ' ').trim());
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="word-count-container" className="space-y-6">
      {/* Visual Analytics grid */}
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-4 rounded-xl text-center">
          <span className="text-xs text-slate-400 font-bold uppercase block">Words</span>
          <span className="text-2xl font-black text-cyan-500 block mt-1">{stats.words}</span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-4 rounded-xl text-center">
          <span className="text-xs text-slate-400 font-bold uppercase block">Characters</span>
          <span className="text-2xl font-black text-slate-800 dark:text-slate-100 block mt-1">{stats.characters}</span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-4 rounded-xl text-center">
          <span className="text-xs text-slate-400 font-bold uppercase block">No Spaces</span>
          <span className="text-2xl font-black text-slate-800 dark:text-slate-100 block mt-1">{stats.charactersNoSpaces}</span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-4 rounded-xl text-center">
          <span className="text-xs text-slate-400 font-bold uppercase block">Sentences</span>
          <span className="text-2xl font-black text-slate-800 dark:text-slate-100 block mt-1">{stats.sentences}</span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-4 rounded-xl text-center">
          <span className="text-xs text-slate-400 font-bold uppercase block">Paragraphs</span>
          <span className="text-2xl font-black text-slate-800 dark:text-slate-100 block mt-1">{stats.paragraphs}</span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-4 rounded-xl text-center">
          <span className="text-xs text-slate-400 font-bold uppercase block">Read Time</span>
          <span className="text-2xl font-black text-cyan-500 block mt-1">{stats.readingTime} min</span>
        </div>
      </div>

      {/* Editor area block */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="space-y-4">
          <textarea
            id="word-count-textarea"
            rows={8}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type, write, or paste your text article here to analyze statistics..."
            className="w-full p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 text-slate-900 dark:text-white leading-relaxed focus:bg-white resize-y transition-all"
          />

          <div className="flex flex-wrap gap-2.5 items-center justify-between border-t border-slate-100 dark:border-slate-850 pt-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => transformCase('upper')}
                className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-200 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
              >
                UPPERCASE
              </button>
              <button
                type="button"
                onClick={() => transformCase('lower')}
                className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-200 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
              >
                lowercase
              </button>
              <button
                type="button"
                onClick={() => transformCase('trim')}
                className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-200 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
              >
                Collapse Spaces
              </button>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setText('')}
                className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-450 hover:bg-slate-50 dark:hover:bg-slate-950 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={handleCopy}
                disabled={text.length === 0}
                className="px-4 py-2 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm transition-all disabled:opacity-50"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-cyan-405" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Text
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Top Keywords Analysis Box */}
      {keywords.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl p-6"
        >
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50 font-display flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-cyan-500" />
            Top Keyword Frequency & SEO Density
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {keywords.map((kw, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl shadow-sm">
                <div className="text-xs font-bold font-mono text-slate-700 dark:text-slate-250 truncate">
                  {kw.word}
                </div>
                <div className="flex items-baseline gap-2 mt-1.5">
                  <span className="text-sm font-black text-slate-800 dark:text-slate-100">{kw.count}x</span>
                  <span className="text-[10px] text-cyan-500 font-semibold font-mono">{kw.pct}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-950 h-1.5 rounded-full mt-2.5 overflow-hidden">
                  <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${Math.min(kw.pct * 4, 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
