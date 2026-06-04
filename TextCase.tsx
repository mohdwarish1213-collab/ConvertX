import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Weight, ArrowRightLeft, Sparkles, Copy, Check } from 'lucide-react';

export default function KgToLbs() {
  const [kg, setKg] = useState<string>('70');
  const [lbs, setLbs] = useState<string>('154.32');
  const [copied, setCopied] = useState<boolean>(false);
  const [activeFormula, setActiveFormula] = useState<'kgToLbs' | 'lbsToKg'>('kgToLbs');

  const KG_TO_LBS_CONST = 2.2046226218;

  const handleKgChange = (value: string) => {
    setKg(value);
    setActiveFormula('kgToLbs');
    if (value === '') {
      setLbs('');
      return;
    }
    const parsed = parseFloat(value);
    if (!isNaN(parsed)) {
      setLbs((parsed * KG_TO_LBS_CONST).toFixed(3));
    } else {
      setLbs('');
    }
  };

  const handleLbsChange = (value: string) => {
    setLbs(value);
    setActiveFormula('lbsToKg');
    if (value === '') {
      setKg('');
      return;
    }
    const parsed = parseFloat(value);
    if (!isNaN(parsed)) {
      setKg((parsed / KG_TO_LBS_CONST).toFixed(3));
    } else {
      setKg('');
    }
  };

  const handleCopy = () => {
    const text = activeFormula === 'kgToLbs' 
      ? `${kg} kg is equal to ${lbs} lbs`
      : `${lbs} lbs is equal to ${kg} kg`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Static Conversion Table data for quick reference
  const quickTable = [1, 5, 10, 20, 50, 70, 100, 150];

  return (
    <div id="kg-to-lbs-container" className="space-y-8">
      {/* Interactive Conversion Box */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center relative">
          
          {/* Kilograms block */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Kilograms (KG)
            </label>
            <div className="relative">
              <input
                id="kg-input"
                type="number"
                value={kg}
                onChange={(e) => handleKgChange(e.target.value)}
                placeholder="Enter kilograms..."
                className="w-full pl-4 pr-12 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 font-medium text-lg text-slate-900 dark:text-white transition-all"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400 dark:text-slate-600">
                KG
              </span>
            </div>
          </div>

          {/* Toggle / Arrow visual overlay in Center */}
          <div className="flex justify-center md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-10 my-2 md:my-0">
            <div className="bg-cyan-50 dark:bg-cyan-950/30 text-cyan-500 rounded-full p-3 border border-cyan-100 dark:border-cyan-950 transition-all shadow-md">
              <ArrowRightLeft className="w-5 h-5" />
            </div>
          </div>

          {/* Pounds block */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Pounds (LBS)
            </label>
            <div className="relative">
              <input
                id="lbs-input"
                type="number"
                value={lbs}
                onChange={(e) => handleLbsChange(e.target.value)}
                placeholder="Enter pounds..."
                className="w-full pl-4 pr-12 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 font-medium text-lg text-slate-900 dark:text-white transition-all"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400 dark:text-slate-600">
                LBS
              </span>
            </div>
          </div>

        </div>

        {/* Live Calculation Step Display */}
        {kg && lbs && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-cyan-50/50 dark:bg-slate-950 border border-cyan-100/50 dark:border-slate-850 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex gap-3">
              <div className="p-2 sm:p-3 bg-cyan-500/10 text-cyan-500 rounded-lg h-fit">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">
                  Live Mathematical Steps
                </p>
                <p className="text-slate-900 dark:text-slate-100 font-medium text-base sm:text-lg mt-1">
                  {activeFormula === 'kgToLbs' ? (
                    <span>
                      {kg} kg <span className="text-cyan-500">× 2.2046</span> = <strong className="text-cyan-500">{lbs}</strong> lbs
                    </span>
                  ) : (
                    <span>
                      {lbs} lbs <span className="text-cyan-500">÷ 2.2046</span> = <strong className="text-cyan-500">{kg}</strong> kg
                    </span>
                  )}
                </p>
              </div>
            </div>
            
            <button
              onClick={handleCopy}
              className="w-full sm:w-auto px-4 py-2.5 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white rounded-lg font-medium text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-cyan-405" />
                  Copied Result!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Formula output
                </>
              )}
            </button>
          </motion.div>
        )}
      </div>

      {/* Quick Reference Grid Table */}
      <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl p-6">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-50 font-display flex items-center gap-2 mb-4">
          <Weight className="w-4 h-4 text-cyan-500" />
          Kilograms to Pounds Equivalents Table
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
          Handy quick-reference table for common package, fitness, and shipping weights.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickTable.map((num) => (
            <div 
              key={num} 
              onClick={() => handleKgChange(num.toString())}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-cyan-500 dark:hover:border-cyan-500 p-3 rounded-lg text-center cursor-pointer transition-all group"
            >
              <div className="text-xs text-slate-400 group-hover:text-cyan-500 transition-colors font-semibold">
                {num} KG
              </div>
              <div className="text-sm font-bold text-slate-800 dark:text-slate-100 mt-1">
                {(num * KG_TO_LBS_CONST).toFixed(2)} lbs
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
