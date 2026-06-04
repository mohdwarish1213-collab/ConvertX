import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Image, Upload, Download, FileImage, ShieldCheck, Sparkles, RefreshCw } from 'lucide-react';

export default function JpgToPng() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [fileSize, setFileSize] = useState<string>('');
  const [originalType, setOriginalType] = useState<string>('');
  const [converting, setConverting] = useState<boolean>(false);
  const [convertedUrl, setConvertedUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    // Check if image
    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file (JPEG, WEBP, GIF, etc.).');
      return;
    }

    setFileName(file.name);
    setFileSize((file.size / 1024).toFixed(1) + ' KB');
    setOriginalType(file.type);
    setConvertedUrl(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      if (typeof event.target?.result === 'string') {
        setImageSrc(event.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleConvert = () => {
    if (!imageSrc) return;
    setConverting(true);

    // Create an image object to load the resource
    const img = new window.Image();
    img.src = imageSrc;
    img.onload = () => {
      // Draw onto canvas
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Draw image onto canvas
        ctx.drawImage(img, 0, 0);
        // Export to data URL PNG
        const pngUrl = canvas.toDataURL('image/png');
        setConvertedUrl(pngUrl);
      }
      setConverting(false);
    };
    img.onerror = () => {
      setConverting(false);
      alert('Error loading image for conversion.');
    };
  };

  const handleReset = () => {
    setImageSrc(null);
    setFileName('');
    setFileSize('');
    setOriginalType('');
    setConvertedUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Extract base output name
  const getOutputName = () => {
    const base = fileName.substring(0, fileName.lastIndexOf('.')) || fileName;
    return `${base}_converted.png`;
  };

  return (
    <div id="jpg-to-png-container" className="space-y-8">
      {/* Privacy guarantee banner */}
      <div className="bg-cyan-50 dark:bg-cyan-950/10 border border-cyan-100 dark:border-cyan-950/30 rounded-xl p-4 flex gap-3 text-cyan-800 dark:text-cyan-400">
        <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-bold uppercase tracking-wider">100% Secure Client-Side Conversion</p>
          <p className="text-xs mt-0.5 leading-relaxed opacity-90">
            Your images are processed purely inside your browser. No files are uploaded to any server, guaranteeing total confidentiality and privacy. Works offline!
          </p>
        </div>
      </div>

      {/* Main image conversion interface */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
        {!imageSrc ? (
          /* Staging drag block */
          <div
            id="drag-staging"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-cyan-500 dark:hover:border-cyan-500 rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all bg-slate-50/50 dark:bg-slate-950/30 group"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            <div className="mx-auto w-16 h-16 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-cyan-500 transition-colors shadow-sm mb-4">
              <Upload className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 font-display">
              Drag & Drop your image here
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
              Supports JPEG, JPG, WEBP, BMP, GIF, PNG, SVG files. Files are converted immediately inside your browser memory.
            </p>
            <button
              type="button"
              className="mt-6 px-5 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-white font-medium text-xs rounded-xl shadow-md cursor-pointer transition-all"
            >
              Select Image File
            </button>
          </div>
        ) : (
          /* Conversion staging workspace */
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Left Side: Original Preview */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                  Original Image
                </span>
                <div className="bg-slate-100 dark:bg-slate-950 rounded-xl p-3 border border-slate-150 dark:border-slate-850 flex items-center justify-center max-h-64 overflow-hidden relative group aspect-video">
                  <img
                    src={imageSrc}
                    alt="Original Upload Source"
                    className="max-h-full max-w-full object-contain rounded-lg shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-2 left-2 bg-slate-900/80 backdrop-blur-sm text-white text-[10px] space-x-2 font-mono px-2.5 py-1 rounded-md">
                    <span>{originalType.replace('image/', '').toUpperCase()}</span>
                    <span>•</span>
                    <span>{fileSize}</span>
                  </div>
                </div>
              </div>

              {/* Right Side: Compressed / Converted Output Preview */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                  Converted Result (PNG)
                </span>
                <div className="bg-slate-100 dark:bg-slate-950 rounded-xl p-3 border border-slate-150 dark:border-slate-850 flex items-center justify-center max-h-64 overflow-hidden relative aspect-video">
                  {converting ? (
                    <div className="flex flex-col items-center gap-2">
                      <RefreshCw className="w-8 h-8 text-cyan-500 animate-spin" />
                      <span className="text-xs text-slate-400 font-medium">Encoding raster array...</span>
                    </div>
                  ) : convertedUrl ? (
                    <>
                      <img
                        src={convertedUrl}
                        alt="Exported PNG layout"
                        className="max-h-full max-w-full object-contain rounded-lg shadow-sm"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute bottom-2 left-2 bg-cyan-900/80 backdrop-blur-sm text-white text-[10px] space-x-2 font-mono px-2.5 py-1 rounded-md">
                        <span>PNG FORMAT</span>
                        <span>•</span>
                        <span>Lossless Quality</span>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-slate-400">
                      <FileImage className="w-10 h-10 stroke-1" />
                      <span className="text-xs text-slate-450 text-center px-4 leading-normal">
                        Ready to extract into PNG. Click "Convert Image" to process.
                      </span>
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Action buttons list */}
            <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-150 dark:border-slate-850 pt-6 gap-4">
              <div className="text-left w-full sm:w-auto">
                <p className="text-sm font-bold text-slate-850 dark:text-slate-150 font-display line-clamp-1">
                  {fileName}
                </p>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  File Size: {fileSize}
                </p>
              </div>

              <div className="flex gap-3 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-950 rounded-xl text-xs font-semibold text-slate-500 dark:text-slate-450 cursor-pointer transition-colors shrink-0"
                >
                  Clear File
                </button>

                {!convertedUrl ? (
                  <button
                    type="button"
                    onClick={handleConvert}
                    disabled={converting}
                    className="flex-1 sm:flex-initial px-5 py-2.5 bg-cyan-500 hover:bg-cyan-600 font-semibold text-xs text-white rounded-xl shadow-md cursor-pointer flex items-center justify-center gap-2 transition-transform active:scale-95 shrink-0"
                  >
                    <Sparkles className="w-4 h-4 animate-bounce" />
                    Convert to PNG
                  </button>
                ) : (
                  <a
                    href={convertedUrl}
                    download={getOutputName()}
                    className="flex-1 sm:flex-initial px-5 py-2.5 bg-cyan-600 hover:bg-cyan-700 font-semibold text-xs text-white rounded-xl shadow-md cursor-pointer flex items-center justify-center gap-2 transition-transform active:scale-95 shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    Download PNG
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Guidelines and instructions card */}
      <div className="bg-slate-50 dark:bg-slate-950 border border-slate-155 dark:border-slate-850 rounded-2xl p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-50 font-display flex items-center gap-2">
          <Image className="w-4 h-4 text-cyan-500" />
          Web-Graphics Best Practices
        </h3>
        <ul className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400 list-disc list-inside leading-relaxed">
          <li>
            <strong>Use JPEG</strong> for photographic shots where rich blending gradients dominate and alpha layer borders are absent.
          </li>
          <li>
            <strong>Use PNG</strong> for visual logos, web badges, charts, detailed screenshots, and software mockups that require sharp lines or transparency.
          </li>
          <li>
            Our tool uses high-quality antialiasing when rendering onto the HTML5 Canvas to ensure absolutely no vector detail is sheared or pixelated.
          </li>
        </ul>
      </div>
    </div>
  );
}
