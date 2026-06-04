import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RefreshCw, Copy, Check, Terminal, FileCheck2, AlertTriangle, Minimize } from 'lucide-react';

export default function JsonFormatter() {
  const [json, setJson] = useState<string>('{"brand":"FluxKit","type":"utility","features":["offline","private","superfast"],"metadata":{"version":1.2,"active":true}}');
  const [indent, setIndent] = useState<number>(2);
  const [copied, setCopied] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [syntaxValid, setSyntaxValid] = useState<boolean | null>(true);

  const formatJson = () => {
    setErrorMessage('');
    setSyntaxValid(null);
    if (!json.trim()) {
      setSyntaxValid(true);
      return;
    }
    try {
      const parsed = JSON.parse(json);
      const formatted = JSON.stringify(parsed, null, indent);
      setJson(formatted);
      setSyntaxValid(true);
    } catch (err: any) {
      setSyntaxValid(false);
      setErrorMessage(err.message || 'Invalid JSON syntax format.');
    }
  };

  const minifyJson = () => {
    setErrorMessage('');
    setSyntaxValid(null);
    if (!json.trim()) {
      setSyntaxValid(true);
      return;
    }
    try {
      const parsed = JSON.parse(json);
      const minified = JSON.stringify(parsed);
      setJson(minified);
      setSyntaxValid(true);
    } catch (err: any) {
      setSyntaxValid(false);
      setErrorMessage(err.message || 'Invalid JSON syntax format.');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadSample = () => {
    const sample = {
      name: "FluxKit Tool Platform",
      category: "Developer Utilities",
      tools_list: ["JSON Formatter", "Base64 Encoder", "Markdown Parser"],
      client_side_only: true,
      performance: {
        seo_score: 100,
        core_web_vitals: "Ideal"
      }
    };
    setJson(JSON.stringify(sample, null, indent));
    setSyntaxValid(true);
    setErrorMessage('');
  };

  return (
    <div id="json-formatter-container" className="space-y-6">
      
      {/* Utilities Action bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-150 dark:border-slate-850">
        <div className="flex flex-wrap items-center gap-2">
          
          <button
            onClick={formatJson}
            className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg text-xs font-bold cursor-pointer font-sans shadow-sm flex items-center gap-1.5 transition-all"
          >
            <FileCheck2 className="w-4 h-4" />
            Format / Beautify
          </button>

          <button
            onClick={minifyJson}
            className="px-4 py-2 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white rounded-lg text-xs font-bold cursor-pointer flex items-center gap-1.5 transition-all"
          >
            <Minimize className="w-3.5 h-3.5" />
            Minify JSON
          </button>

          <button
            onClick={loadSample}
            className="px-3 py-2 border border-slate-205 hover:bg-slate-100 text-slate-500 dark:text-slate-400 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
          >
            Load Sample
          </button>

        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Spacing:</span>
            <select
              value={indent}
              onChange={(e) => setIndent(parseInt(e.target.value))}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 text-slate-705 p-1 rounded-md focus:ring-1 focus:ring-cyan-500 text-xs font-bold"
            >
              <option value={2}>2 Spaces</option>
              <option value={4}>4 Spaces</option>
            </select>
          </div>

          <button
            onClick={handleCopy}
            disabled={!json.trim()}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-650 dark:bg-slate-800 dark:hover:bg-slate-750 dark:text-slate-350 rounded-lg font-bold flex items-center gap-1.5 cursor-pointer select-none transition-colors disabled:opacity-50"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-cyan-500" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            Copy code
          </button>
        </div>
      </div>

      {/* Editor & validation diagnostics */}
      <div className="relative">
        <textarea
          id="json-textarea"
          rows={11}
          value={json}
          onChange={(e) => setJson(e.target.value)}
          className="w-full p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 font-mono text-xs font-medium resize-y text-slate-900 dark:text-white leading-normal"
          placeholder='Enter RAW or unformatted JSON strings e.g. {"a":1,"b":2} ...'
        />

        {/* Validation badge overlay */}
        {syntaxValid !== null && (
          <div className="absolute right-4.5 bottom-4.5">
            {syntaxValid ? (
              <span className="px-2.5 py-1 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-extrabold text-[10px] uppercase font-mono tracking-wider rounded border border-cyan-500/20 shadow-sm flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5" />
                Validated OK
              </span>
            ) : (
              <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-905 text-slate-500 dark:text-slate-400 font-extrabold text-[10px] uppercase font-mono tracking-wider rounded border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                Syntax Error
              </span>
            )}
          </div>
        )}
      </div>

      {/* Error Output block */}
      {errorMessage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-slate-105 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-xl p-4 flex gap-2 text-xs font-semibold font-mono leading-relaxed"
        >
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>
            {errorMessage}
          </span>
        </motion.div>
      )}

      {/* Trust factors */}
      <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-xl text-xs text-slate-500 dark:text-slate-400">
        <p className="leading-relaxed">
          <strong>Tip:</strong> Always surround database object keys and literal values with standard double Quotes (`"`) to comply with strict official ECMA-404 JSON format structural specifications. Single Quotes or naked keys are rejected under standard format rules.
        </p>
      </div>
    </div>
  );
}
