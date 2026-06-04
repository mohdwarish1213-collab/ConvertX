import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Palette, Copy, Check, Info, ShieldCheck, Contrast } from 'lucide-react';

export default function HexToRgb() {
  const [hex, setHex] = useState<string>('#00F4C8');
  const [rgb, setRgb] = useState<{ r: number; g: number; b: number }>({ r: 0, g: 244, b: 200 });
  const [rgba, setRgba] = useState<string>('rgba(0, 244, 200, 1)');
  const [opacity, setOpacity] = useState<number>(1);
  const [copiedText, setCopiedText] = useState<string>('');
  const [isValid, setIsValid] = useState<boolean>(true);

  useEffect(() => {
    convertHexToRgb(hex, opacity);
  }, [hex, opacity]);

  const convertHexToRgb = (hexStr: string, opValue: number) => {
    let cleanHex = hexStr.trim().replace('#', '');
    if (cleanHex.length === 3) {
      cleanHex = cleanHex.split('').map(char => char + char).join('');
    }

    const reg = /^[0-9A-Fa-f]{6}$/;
    if (!reg.test(cleanHex)) {
      setIsValid(false);
      return;
    }

    setIsValid(true);
    const r = parseInt(cleanHex.substring(0, 2), 16);
    const g = parseInt(cleanHex.substring(2, 4), 16);
    const b = parseInt(cleanHex.substring(4, 6), 16);

    setRgb({ r, g, b });
    setRgba(`rgba(${r}, ${g}, ${b}, ${opValue})`);
  };

  const handleHexChange = (val: string) => {
    setHex(val);
  };

  const calculateLuminance = (r: number, g: number, b: number) => {
    const a = [r, g, b].map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
  };

  const getContrastRatio = (lum1: number, lum2: number) => {
    const brightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);
    return (brightest + 0.05) / (darkest + 0.05);
  };

  const whiteContrast = parseFloat(getContrastRatio(calculateLuminance(rgb.r, rgb.g, rgb.b), 1).toFixed(2));
  const blackContrast = parseFloat(getContrastRatio(calculateLuminance(rgb.r, rgb.g, rgb.b), 0).toFixed(2));

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const samplePalette = [
    '#00F4C8', '#FF6B6B', '#FFD166', '#06D6A0', '#118AB2', '#073B4C', '#8338EC', '#F15BB5'
  ];

  return (
    <div id="hex-rgb-container" className="space-y-6">
      
      {/* Visual Color block & Inputs */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Inputs Section */}
          <div className="space-y-5">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-705 dark:text-slate-300">
                HEX Color Value
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    id="hex-input"
                    type="text"
                    value={hex}
                    onChange={(e) => handleHexChange(e.target.value)}
                    placeholder="#FFFFFF"
                    maxLength={7}
                    className={`w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950 border ${isValid ? 'border-slate-205 dark:border-slate-800 focus:ring-cyan-500' : 'border-rose-500 focus:ring-rose-500'} rounded-xl focus:outline-none focus:ring-2 font-mono text-base font-semibold`}
                  />
                  {/* Color circle visual indicator */}
                  <div 
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5.5 h-5.5 rounded-full border border-slate-200 shadow-inner"
                    style={{ backgroundColor: isValid ? hex : '#FFFFFF' }}
                  />
                </div>
                {/* Visual Picker */}
                <input
                  type="color"
                  value={isValid && hex.startsWith('#') && hex.length === 7 ? hex : '#00F4C8'}
                  onChange={(e) => setHex(e.target.value)}
                  className="w-14 h-14 p-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer"
                />
              </div>
              {!isValid && (
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Please enter a valid 3 or 6-digit hex code.</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium text-slate-700 dark:text-slate-300">
                <span>Opacity (Alpha)</span>
                <span className="font-mono">{opacity}</span>
              </div>
              <input
                id="opacity-slider"
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={opacity}
                onChange={(e) => setOpacity(parseFloat(e.target.value))}
                className="w-full accent-cyan-500 bg-slate-100 dark:bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Large Color Canvas Preview & Values outputs */}
          <div className="flex flex-col justify-between p-5 rounded-2xl relative border border-slate-200 dark:border-slate-800" style={{ backgroundColor: isValid ? rgba : 'transparent' }}>
            {/* Checkerboard background spacer */}
            <div className="absolute inset-0 rounded-2xl -z-10 bg-slate-100 dark:bg-slate-950 opacity-20" style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 0)', backgroundSize: '12px 12px' }} />

            <div className="space-y-3 bg-white/9w dark:bg-slate-950/90 backdrop-blur-md rounded-xl p-4 border border-white/40 dark:border-slate-800/40 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">RGB format</span>
                  <div className="text-sm sm:text-base font-black font-mono text-slate-900 dark:text-white mt-0.5">
                    rgb({rgb.r}, {rgb.g}, {rgb.b})
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`, 'RGB')}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg transition-all cursor-pointer"
                >
                  {copiedText === 'RGB' ? <Check className="w-4 h-4 text-cyan-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="h-px bg-slate-100 dark:bg-slate-805" />

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">RGBA CSS format</span>
                  <div className="text-sm sm:text-base font-black font-mono text-slate-900 dark:text-white mt-0.5">
                    {rgba}
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(rgba, 'RGBA')}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg transition-all cursor-pointer"
                >
                  {copiedText === 'RGBA' ? <Check className="w-4 h-4 text-cyan-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* WCAG Accessibility Contrast Auditer Check */}
      <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl p-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50 font-display flex items-center gap-2 mb-4">
          <Contrast className="w-4 h-4 text-cyan-500" />
          WCAG 2.1 Accessibility & Contrast Verification
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 font-bold block">Contrast on WHITE Background</span>
              <span className="text-xl font-mono font-black mt-1 block text-slate-805 dark:text-slate-100">
                {whiteContrast}:1
              </span>
            </div>
            <div className={`px-3 py-1.5 rounded-lg text-xs font-bold ${whiteContrast >= 4.5 ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400' : 'bg-slate-100 dark:bg-slate-850 text-slate-500 dark:text-slate-400'}`}>
              {whiteContrast >= 4.5 ? 'PASS (AA)' : 'FAIL'}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 font-bold block">Contrast on BLACK Background</span>
              <span className="text-xl font-mono font-black mt-1 block text-slate-805 dark:text-slate-100">
                {blackContrast}:1
              </span>
            </div>
            <div className={`px-3 py-1.5 rounded-lg text-xs font-bold ${blackContrast >= 4.5 ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400' : 'bg-slate-100 dark:bg-slate-850 text-slate-500 dark:text-slate-400'}`}>
              {blackContrast >= 4.5 ? 'PASS (AA)' : 'FAIL'}
            </div>
          </div>

        </div>
      </div>

      {/* Designer Presets swatch */}
      <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl p-6">
        <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-3">
          Popular Designer Paint Swatches (Click to load)
        </span>
        <div className="flex flex-wrap gap-2.5">
          {samplePalette.map((color) => (
            <button
              key={color}
              onClick={() => handleHexChange(color)}
              className="w-10 h-10 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:scale-110 active:scale-95 transition-transform"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
