import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownUp, Copy, Check, ShieldCheck, AlertTriangle } from 'lucide-react';

export default function Base64Tool() {
  const [inputVal, setInputVal] = useState<string>('FluxKit is the ultimate online converter platform!');
  const [outputVal, setOutputVal] = useState<string>('Rmx1eEtpdCBpcyB0aGUgdWx0aW1hdGUgb25saW5lIGNvbnZlcnRlciBwbGF0Zm9ybSE=');
  const [copied, setCopied] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');

  const handleEncode = (val: string) => {
    setInputVal(val);
    setErrorMsg('');
    try {
      // Handle multi-byte unicode strings perfectly
      const encoded = btoa(encodeURIComponent(val).replace(/%([0-9A-F]{2})/g, (match, p1) => {
        return String.fromCharCode(parseInt(p1, 16));
      }));
      setOutputVal(encoded);
    } catch (e) {
      setErrorMsg('Failed to encode string input.');
    }
  };

  const handleDecode = (val: string) => {
    setOutputVal(val);
    setErrorMsg('');
    try {
      if (!val.trim()) {
        setInputVal('');
        return;
      }
      const decoded = decodeURIComponent(atob(val).split('').map((c) => {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      setInputVal(decoded);
    } catch (e) {
      setErrorMsg('Invalid Base64 format string sequence entered.');
    }
  };

  const swapMode = () => {
    const nextMode = mode === 'encode' ? 'decode' : 'encode';
    setMode(nextMode);
    setErrorMsg('');
    const tempInput = inputVal;
    setInputVal(outputVal);
    setOutputVal(tempInput);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(mode === 'encode' ? outputVal : inputVal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="base64-tool-container" className="space-y-6">
      
      {/* Mode selectors */}
      <div className="flex bg-slate-105 border border-slate-200 dark:border-slate-800 p-1 rounded-xl w-full sm:w-80 font-semibold text-xs">
        <button
          onClick={() => { if (mode !== 'encode') swapMode(); }}
          className={`flex-1 py-2 rounded-lg cursor-pointer transition-all ${mode === 'encode' ? 'bg-white dark:bg-slate-900 text-cyan-500 shadow-sm' : 'text-slate-400'}`}
        >
          Text → Base64 (Encode)
        </button>
        <button
          onClick={() => { if (mode !== 'decode') swapMode(); }}
          className={`flex-1 py-2 rounded-lg cursor-pointer transition-all ${mode === 'decode' ? 'bg-white dark:bg-slate-900 text-cyan-500 shadow-sm' : 'text-slate-400'}`}
        >
          Base64 → Text (Decode)
        </button>
      </div>

      {/* Inputs grids */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Source Text Side */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 block">
            {mode === 'encode' ? 'Plain ASCII/Unicode Text Input' : 'Raw Base64 Encoded Format'}
          </label>
          <textarea
            id="base64-source"
            rows={7}
            value={mode === 'encode' ? inputVal : outputVal}
            onChange={(e) => mode === 'encode' ? handleEncode(e.target.value) : handleDecode(e.target.value)}
            className="w-full p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 font-mono text-xs font-medium resize-none text-slate-900 dark:text-white"
            placeholder={mode === 'encode' ? 'Enter text, messages, or string structures...' : 'Paste Base64 code sequence...'}
          />
        </div>

        {/* Output Text Side */}
        <div className="space-y-2 relative">
          <label className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 block">
            {mode === 'encode' ? 'Raw Base64 Encoded Format' : 'Plain ASCII/Unicode Text Output'}
          </label>
          <div className="relative">
            <textarea
              id="base64-output"
              rows={7}
              readOnly
              value={mode === 'encode' ? outputVal : inputVal}
              className="w-full p-4 pr-12 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none font-mono text-xs font-medium resize-none text-slate-900 dark:text-white"
              placeholder="Output will display here..."
            />
            {/* Copy inline icon */}
            <button
              onClick={handleCopy}
              disabled={!(mode === 'encode' ? outputVal : inputVal)}
              className="absolute right-3.5 top-3.5 p-2 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-lg shadow-sm hover:text-cyan-500 dark:hover:text-cyan-500 text-slate-400 cursor-pointer transition-all disabled:opacity-50"
            >
              {copied ? <Check className="w-4 h-4 text-cyan-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

      </div>

      {/* Error Displays */}
      {errorMsg && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-xl p-3.5 flex gap-2 text-xs font-semibold"
        >
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </motion.div>
      )}

      {/* Developer explanation helper */}
      <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-4 rounded-xl flex gap-3 text-slate-500 dark:text-slate-400">
        <ShieldCheck className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed">
          Base64 maps binary structures into standard 64 printable US-ASCII alphabetical characters. Perfect for embedding small web-graphics directly in files, sending secure access heads, or storing complex database rows.
        </p>
      </div>
    </div>
  );
}
