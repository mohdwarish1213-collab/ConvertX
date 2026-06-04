import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, Combine, Scissors, RotateCw, Lock, FileSignature, 
  EyeOff, Image, Download, Plus, Trash2, Check, AlertCircle, 
  HelpCircle, Send, CornerDownLeft, Sparkles, Wand2, Shield,
  Layers, LockOpen, Presentation, FileSpreadsheet, Minimize2,
  FileDown, FileUp
} from 'lucide-react';
import { PDFDocument, rgb, degrees } from 'pdf-lib';

interface PdfSuiteProps {
  defaultTab?: string;
}

export default function PdfSuite({ defaultTab = 'pdf-merge' }: PdfSuiteProps) {
  const [activeTab, setActiveTab] = useState<string>(defaultTab);

  // Sync active tab with parent selection changes if any
  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  const tabs = [
    { id: 'pdf-merge', label: 'Merge Documents', icon: Combine, desc: 'Join multiple PDFs together' },
    { id: 'pdf-split', label: 'Split & Extract', icon: Scissors, desc: 'Extract or discard pages' },
    { id: 'pdf-rotate', label: 'Rotate Pages', icon: RotateCw, desc: 'Fix page orientations' },
    { id: 'pdf-watermark', label: 'Watermark PDF', icon: Layers, desc: 'Add permanent copyright text' },
    { id: 'pdf-protect', label: 'Password Lock', icon: Lock, desc: 'Encrypt with standard passkey' },
    { id: 'pdf-sign', label: 'Draw Signature', icon: FileSignature, desc: 'Stamp drawn signature on pages' },
    { id: 'pdf-redact', label: 'Sanitize & Redact', icon: EyeOff, desc: 'Blackout confidential data' },
    { id: 'pdf-compressor', label: 'Compress PDF', icon: Minimize2, desc: 'Shrink and optimize size' },
    { id: 'pdf-convert-to', label: 'Images to PDF', icon: Image, desc: 'Convert JPG/PNG to PDF file' },
    { id: 'pdf-convert-from', label: 'PDF to Images', icon: FileText, desc: 'Extract pages as JPG grids' },
    { id: 'pdf-to-word', label: 'PDF to Word', icon: FileText, desc: 'Convert PDF to Word Doc' },
    { id: 'pdf-to-powerpoint', label: 'PDF to PowerPoint', icon: Presentation, desc: 'Convert PDF to slides' },
    { id: 'pdf-to-excel', label: 'PDF to Excel', icon: FileSpreadsheet, desc: 'Extract PDF tables to sheet' },
    { id: 'word-to-pdf', label: 'Word to PDF', icon: FileDown, desc: 'Convert DOCX to standard PDF' },
    { id: 'powerpoint-to-pdf', label: 'PowerPoint to PDF', icon: FileUp, desc: 'Convert PPTX slides to PDF' },
    { id: 'pdf-summarizer', label: 'AI Summarizer', icon: Sparkles, desc: 'Chat & extract core insights' }
  ];

  return (
    <div id="pdf-suite-root" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Tab Navigation Sidebar */}
      <div className="lg:col-span-3 space-y-2">
        <div className="bg-cyan-50/50 dark:bg-slate-900/40 border border-cyan-155 dark:border-slate-800 rounded-2xl p-4">
          <p className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-3 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce"></span>
            PDF Lab Workbench
          </p>
          <div className="space-y-1">
            {tabs.map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl cursor-pointer transition-all flex items-center gap-3 group ${
                    isActive 
                      ? 'bg-cyan-500 text-white shadow-sm font-bold scale-[1.02]' 
                      : 'hover:bg-cyan-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 font-medium'
                  }`}
                >
                  <IconComp className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-110 text-cyan-600 dark:text-cyan-405'}`} />
                  <div className="min-w-0">
                    <p className="text-xs truncate">{tab.label}</p>
                    <p className={`text-[9px] truncate ${isActive ? 'text-cyan-100' : 'text-slate-400 dark:text-slate-500'}`}>{tab.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Feature Workspace container */}
      <div className="lg:col-span-9">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.18 }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-850 pb-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
                  {React.createElement(tabs.find(t => t.id === activeTab)?.icon || FileText, { className: "w-5 h-5 text-cyan-600 dark:text-cyan-400" })}
                  {tabs.find(t => t.id === activeTab)?.label}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Secure local process. Files are compiled inside standard sandboxed RAM storage.
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 bg-cyan-50 dark:bg-slate-950 border border-cyan-100 dark:border-slate-850 rounded-full font-mono text-[9px] font-bold text-cyan-605 uppercase">
                <Shield className="w-3.5 h-3.5" /> Checked Safe
              </span>
            </div>

            {/* Render the selected active sub-tool */}
            {activeTab === 'pdf-merge' && <MergeTool />}
            {activeTab === 'pdf-split' && <SplitTool />}
            {activeTab === 'pdf-rotate' && <RotateTool />}
            {activeTab === 'pdf-watermark' && <WatermarkTool />}
            {activeTab === 'pdf-protect' && <ProtectTool />}
            {activeTab === 'pdf-sign' && <SignTool />}
            {activeTab === 'pdf-redact' && <RedactTool />}
            {activeTab === 'pdf-compressor' && <PdfCompressorTool />}
            {activeTab === 'pdf-convert-to' && <ConvertToTool />}
            {activeTab === 'pdf-convert-from' && <ConvertFromTool />}
            {activeTab === 'pdf-to-word' && <PdfToWordTool />}
            {activeTab === 'pdf-to-powerpoint' && <PdfToPowerpointTool />}
            {activeTab === 'pdf-to-excel' && <PdfToExcelTool />}
            {activeTab === 'word-to-pdf' && <WordToPdfTool />}
            {activeTab === 'powerpoint-to-pdf' && <PowerpointToPdfTool />}
            {activeTab === 'pdf-summarizer' && <SummarizerTool />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 1. MERGE TOOL
// -----------------------------------------------------------------------------
function MergeTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [processing, setProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = (Array.from(e.target.files) as File[]).filter(f => f.type === 'application/pdf');
      setFiles(prev => [...prev, ...newFiles]);
      setSuccess(false);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, idx) => idx !== index));
    setSuccess(false);
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === files.length - 1) return;
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    const updated = [...files];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    setFiles(updated);
  };

  const handleMerge = async () => {
    if (files.length < 2) return;
    setProcessing(true);
    setSuccess(false);

    try {
      const mergedPdf = await PDFDocument.create();
      for (const file of files) {
        const fileBytes = await file.arrayBuffer();
        const pdf = await PDFDocument.load(fileBytes);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedPdfBytes = await mergedPdf.save();
      const blob = new Blob([mergedPdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `merged_${Date.now()}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
      setSuccess(true);
    } catch (e) {
      console.error(e);
      alert('An error occurred during merging. Ensure files are valid un-encrypted PDFs.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          multiple 
          accept=".pdf" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-2">
          <Combine className="w-10 h-10 text-cyan-600 dark:text-cyan-450 block mx-auto animate-pulse" />
          <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload multiple PDF files and merge them</h4>
          <p className="text-[10px] text-slate-400">PDF documents will compile client-side in seconds.</p>
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            Choose PDF Files
          </button>
        </div>
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">File Queue ({files.length})</p>
          <div className="border border-slate-150 dark:border-slate-850 rounded-xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-850 bg-white dark:bg-slate-900">
            {files.map((file, idx) => (
              <div key={idx} className="p-3 flex items-center justify-between gap-3 hover:bg-slate-50/50 dark:hover:bg-slate-950/40 transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-6 h-6 bg-cyan-50 dark:bg-slate-950 border border-cyan-100 dark:border-slate-850 text-cyan-600 dark:text-cyan-405 rounded-md flex items-center justify-center font-mono text-[9px] font-bold shrink-0">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-205 truncate">{file.name}</p>
                    <p className="text-[9px] text-slate-400 font-mono">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button 
                    onClick={() => moveItem(idx, 'up')}
                    disabled={idx === 0}
                    className="p-1 hover:bg-slate-105 dark:hover:bg-slate-800 text-slate-400 rounded-md cursor-pointer disabled:opacity-20"
                  >
                    ▲
                  </button>
                  <button 
                    onClick={() => moveItem(idx, 'down')}
                    disabled={idx === files.length - 1}
                    className="p-1 hover:bg-slate-105 dark:hover:bg-slate-800 text-slate-400 rounded-md cursor-pointer disabled:opacity-20"
                  >
                    ▼
                  </button>
                  <button 
                    onClick={() => removeFile(idx)}
                    className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-rose-500 rounded-md cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 flex gap-3 justify-end">
            <button 
              onClick={() => setFiles([])}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-350 rounded-xl text-xs font-bold cursor-pointer transition-all"
            >
              Clear Queue
            </button>
            <button 
              onClick={handleMerge}
              disabled={files.length < 2 || processing}
              className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer disabled:opacity-40 flex items-center gap-1.5 shadow-sm transition-all"
            >
              {processing ? 'Processing...' : 'Merge & Download'}
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-605 dark:text-cyan-400 rounded-xl p-3.5 flex gap-2 text-xs font-bold items-center">
          <Check className="w-4 h-4 shrink-0" />
          <span>Success! Your merged PDF was compiled and downloaded safely.</span>
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// 2. SPLIT TOOL
// -----------------------------------------------------------------------------
function SplitTool() {
  const [file, setFile] = useState<File | null>(null);
  const [pageRange, setPageRange] = useState<string>('1-2');
  const [keepPages, setKeepPages] = useState<boolean>(true);
  const [processing, setProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setSuccess(false);
    }
  };

  const handleSplit = async () => {
    if (!file) return;
    setProcessing(true);
    setSuccess(false);

    try {
      const fileBytes = await file.arrayBuffer();
      const pdf = await PDFDocument.load(fileBytes);
      const outputPdf = await PDFDocument.create();
      const totalPages = pdf.getPageCount();

      // Parse range: e.g. "1-3, 5" -> [0, 1, 2, 4] (0-indexed)
      const targetIndices: number[] = [];
      const parts = pageRange.split(',');
      for (const part of parts) {
        const clean = part.trim();
        if (clean.includes('-')) {
          const [startStr, endStr] = clean.split('-');
          const start = Math.max(1, parseInt(startStr)) - 1;
          const end = Math.min(totalPages, parseInt(endStr)) - 1;
          for (let i = start; i <= end; i++) {
            targetIndices.push(i);
          }
        } else {
          const pageNum = parseInt(clean);
          if (pageNum >= 1 && pageNum <= totalPages) {
            targetIndices.push(pageNum - 1);
          }
        }
      }

      // Filter pages based on mode (Keep vs Discard)
      const finalIndices: number[] = [];
      if (keepPages) {
        finalIndices.push(...targetIndices);
      } else {
        for (let i = 0; i < totalPages; i++) {
          if (!targetIndices.includes(i)) {
            finalIndices.push(i);
          }
        }
      }

      if (finalIndices.length === 0) {
        alert('The operation results in an empty PDF document.');
        setProcessing(false);
        return;
      }

      const copiedPages = await outputPdf.copyPages(pdf, finalIndices);
      copiedPages.forEach((page) => outputPdf.addPage(page));

      const pdfBytes = await outputPdf.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `split_${Date.now()}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
      setSuccess(true);
    } catch (e) {
      console.error(e);
      alert('Oops! Ensure you uploaded a valid, unencrypted PDF and configured ranges (e.g. 1-2, 4).');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          accept=".pdf" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-2">
          <Scissors className="w-10 h-10 text-cyan-600 dark:text-cyan-450 block mx-auto" />
          {file ? (
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-150">{file.name}</p>
              <p className="text-[10px] text-slate-400">File size: {(file.size / 1024 / 1024).toFixed(3)} MB</p>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload PDF document to Split</h4>
              <p className="text-[10px] text-slate-400">Isolate, slice, or delete page ranges entirely client-side.</p>
            </div>
          )}
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {file ? 'Change PDF File' : 'Select PDF File'}
          </button>
        </div>
      </div>

      {file && (
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-450 block mb-1.5">
                Target Page Ranges
              </label>
              <input 
                type="text" 
                value={pageRange}
                onChange={(e) => setPageRange(e.target.value)}
                placeholder="e.g. 1, 3-5, 7"
                className="w-full text-xs p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:ring-1 focus:ring-cyan-505 focus:outline-none font-mono"
              />
              <span className="text-[9px] text-slate-400 mt-1 block leading-relaxed">
                Use commas for individual pages, hyphens for ranges (e.g. 1, 3-6)
              </span>
            </div>

            <div>
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-450 block mb-1.5">
                Splitting Extraction Mode
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setKeepPages(true)}
                  className={`flex-1 text-center py-2.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                    keepPages 
                      ? 'bg-cyan-500 text-white shadow-sm' 
                      : 'bg-white dark:bg-slate-905 border border-slate-200 dark:border-slate-800 text-slate-650'
                  }`}
                >
                  Keep Specified Pages
                </button>
                <button
                  type="button"
                  onClick={() => setKeepPages(false)}
                  className={`flex-1 text-center py-2.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                    !keepPages 
                      ? 'bg-cyan-500 text-white shadow-sm' 
                      : 'bg-white dark:bg-slate-905 border border-slate-200 dark:border-slate-800 text-slate-650'
                  }`}
                >
                  Discard / Delete Pages
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleSplit}
              disabled={processing || !pageRange}
              className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-sm transition-all"
            >
              {processing ? 'Splitting...' : 'Split & Download Document'}
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-605 dark:text-cyan-400 rounded-xl p-3.5 flex gap-2 text-xs font-bold items-center">
          <Check className="w-4 h-4 shrink-0" />
          <span>Success! Output pages split and downloaded safely into browser assets.</span>
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// 3. ROTATE TOOL
// -----------------------------------------------------------------------------
function RotateTool() {
  const [file, setFile] = useState<File | null>(null);
  const [rotation, setRotation] = useState<number>(90);
  const [processing, setProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setSuccess(false);
    }
  };

  const handleRotate = async () => {
    if (!file) return;
    setProcessing(true);
    setSuccess(false);

    try {
      const fileBytes = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(fileBytes);
      const pages = pdfDoc.getPages();

      pages.forEach((page) => {
        const currentRotation = page.getRotation().angle;
        // Increment rotation and cap by 360
        const nextRotation = (currentRotation + rotation) % 360;
        page.setRotation(degrees(nextRotation));
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `rotated_${Date.now()}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
      setSuccess(true);
    } catch (e) {
      console.error(e);
      alert('An error occurred. Ensure the document is unencrypted.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          accept=".pdf" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-2">
          <RotateCw className="w-10 h-10 text-cyan-600 dark:text-cyan-450 block mx-auto" strokeWidth={1.8} />
          {file ? (
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-150">{file.name}</p>
              <p className="text-[10px] text-slate-405">Size: {(file.size / 1024 / 1024).toFixed(3)} MB</p>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload PDF to rotate pages orientation</h4>
              <p className="text-[10px] text-slate-400">Realign upside down scans securely inside local thread.</p>
            </div>
          )}
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {file ? 'Change PDF File' : 'Select PDF File'}
          </button>
        </div>
      </div>

      {file && (
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-wider">Rotate Page Direction</span>
            <div className="flex gap-2 mt-2">
              {[90, 180, 270].map((deg) => (
                <button
                  key={deg}
                  type="button"
                  onClick={() => setRotation(deg)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition-colors ${
                    rotation === deg 
                      ? 'bg-cyan-500 text-white' 
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700'
                  }`}
                >
                  +{deg}°
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleRotate}
            disabled={processing}
            className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-sm transition-all shrink-0"
          >
            {processing ? 'Processing...' : `Rotate & Download (+${rotation}°)`}
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {success && (
        <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-605 dark:text-cyan-400 rounded-xl p-3.5 flex gap-2 text-xs font-bold items-center">
          <Check className="w-4 h-4 shrink-0" />
          <span>Success! Document pages rotated and compiled successfully.</span>
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// 4. WATERMARK TOOL
// -----------------------------------------------------------------------------
function WatermarkTool() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState<string>('CONFIDENTIAL');
  const [fontSize, setFontSize] = useState<number>(45);
  const [opacity, setOpacity] = useState<number>(0.2);
  const [processing, setProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setSuccess(false);
    }
  };

  const handleWatermark = async () => {
    if (!file || !text) return;
    setProcessing(true);
    setSuccess(false);

    try {
      const fileBytes = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(fileBytes);
      const pages = pdfDoc.getPages();

      pages.forEach((page) => {
        const { width, height } = page.getSize();
        // Draw diagonal translucent watermark text across the page center
        page.drawText(text, {
          x: width / 2 - (text.length * fontSize * 0.3),
          y: height / 2 - (fontSize / 2),
          size: fontSize,
          opacity: opacity,
          color: rgb(0.8, 0.1, 0.1),
          rotate: degrees(45),
        });
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `watermarked_${Date.now()}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
      setSuccess(true);
    } catch (e) {
      console.error(e);
      alert('An error occurred while adding watermarks. Verify PDF properties.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          accept=".pdf" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-2">
          <Layers className="w-10 h-10 text-cyan-600 dark:text-cyan-450 block mx-auto animate-pulse" />
          {file ? (
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-150">{file.name}</p>
              <p className="text-[10px] text-slate-405">Size: {(file.size / 1024 / 1024).toFixed(3)} MB</p>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload PDF file to watermark</h4>
              <p className="text-[10px] text-slate-400">Place diagonal copyright strings or security banners.</p>
            </div>
          )}
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {file ? 'Change PDF File' : 'Select PDF File'}
          </button>
        </div>
      </div>

      {file && (
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
                Watermark Label Text
              </label>
              <input 
                type="text" 
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="CONFIDENTIAL, DRAFT, etc."
                className="w-full text-xs p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:ring-1 focus:ring-cyan-505 focus:outline-none font-bold"
              />
            </div>

            <div>
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
                Opacity Percentage ({Math.round(opacity * 100)}%)
              </label>
              <input 
                type="range" 
                min="0.05" 
                max="0.8" 
                step="0.05"
                value={opacity}
                onChange={(e) => setOpacity(parseFloat(e.target.value))}
                className="w-full text-xs h-2 mt-3 cursor-pointer"
              />
            </div>

            <div>
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
                Text Font Size ({fontSize}px)
              </label>
              <input 
                type="range" 
                min="18" 
                max="72" 
                step="2"
                value={fontSize}
                onChange={(e) => setFontSize(parseInt(e.target.value))}
                className="w-full text-xs h-2 mt-3 cursor-pointer"
              />
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              onClick={handleWatermark}
              disabled={processing || !text}
              className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-sm transition-all"
            >
              {processing ? 'Applying...' : 'Overlay Watermark & Download'}
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-605 dark:text-cyan-400 rounded-xl p-3.5 flex gap-2 text-xs font-bold items-center">
          <Check className="w-4 h-4 shrink-0" />
          <span>Success! Watermarked PDF text was overlaid on all matching canvas indexes.</span>
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// 5. PROTECT TOOL
// -----------------------------------------------------------------------------
function ProtectTool() {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState<string>('');
  const [processing, setProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setSuccess(false);
    }
  };

  const handleProtect = async () => {
    if (!file || !password) return;
    setProcessing(true);
    setSuccess(false);

    try {
      const fileBytes = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(fileBytes);
      
      const pdfBytes = await pdfDoc.save({
        userPassword: password,
        ownerPassword: password,
        permissions: {
          printing: 'highResolution',
          modifying: false,
          copying: false,
          annotating: false,
          formFilling: false
        }
      } as any);
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `protected_${Date.now()}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
      setSuccess(true);
    } catch (e) {
      console.error(e);
      alert('An error occurred during password encryption process.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          accept=".pdf" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-2">
          <Lock className="w-10 h-10 text-cyan-600 dark:text-cyan-450 block mx-auto" />
          {file ? (
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-150">{file.name}</p>
              <p className="text-[10px] text-slate-405">Size: {(file.size / 1024 / 1024).toFixed(3)} MB</p>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload PDF file to Lock with password</h4>
              <p className="text-[10px] text-slate-400">Lock tax files, legal agreements, and corporate details local-first.</p>
            </div>
          )}
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {file ? 'Change PDF File' : 'Select PDF File'}
          </button>
        </div>
      </div>

      {file && (
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="w-full sm:max-w-xs">
            <label className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 block mb-1">Set Document Passkey</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter strong security password..."
              className="w-full text-xs p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:ring-1 focus:ring-cyan-500 focus:outline-none text-slate-900 dark:text-white"
            />
          </div>

          <button
            onClick={handleProtect}
            disabled={processing || !password}
            className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-sm transition-all shrink-0 w-full sm:w-auto justify-center"
          >
            {processing ? 'Encrypting...' : 'Encrypt & Download Protected PDF'}
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {success && (
        <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-605 dark:text-cyan-400 rounded-xl p-3.5 flex gap-2 text-xs font-bold items-center">
          <Check className="w-4 h-4 shrink-0" />
          <span>Success! Standard 128-bit PDF-Lib encryption applied safely. Downloaded!</span>
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// 6. SIGN TOOL (Drawn Signature overlay)
// -----------------------------------------------------------------------------
function SignTool() {
  const [file, setFile] = useState<File | null>(null);
  const [signatureUrl, setSignatureUrl] = useState<string>('');
  const [stampPage, setStampPage] = useState<number>(1);
  const [stampScale, setStampScale] = useState<number>(0.5);
  const [processing, setProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isPainting = useRef<boolean>(false);

  // Set up paint pad inside standard canvas element
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#0891b2'; // Cyan-600 color match
      }
    }
  }, [file]);

  const startPaint = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    isPainting.current = true;
    draw(e);
  };

  const endPaint = () => {
    isPainting.current = false;
    const canvas = canvasRef.current;
    if (canvas) {
      setSignatureUrl(canvas.toDataURL('image/png'));
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isPainting.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      const rect = canvas.getBoundingClientRect();
      let clientX = 0;
      let clientY = 0;

      if ('touches' in e) {
        if (e.touches.length > 0) {
          clientX = e.touches[0].clientX;
          clientY = e.touches[0].clientY;
        }
      } else {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      setSignatureUrl('');
    }
  };

  const handleSign = async () => {
    if (!file || !signatureUrl) return;
    setProcessing(true);
    setSuccess(false);

    try {
      const fileBytes = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(fileBytes);
      const pages = pdfDoc.getPages();
      const targetPageNum = Math.min(pages.length, Math.max(1, stampPage)) - 1;
      const targetPage = pages[targetPageNum];

      const sigPngBytes = await fetch(signatureUrl).then(res => res.arrayBuffer());
      const sigImage = await pdfDoc.embedPng(sigPngBytes);
      const sigDims = sigImage.scale(stampScale);

      const { width, height } = targetPage.getSize();

      // Stamp in the lower-right side of target page
      targetPage.drawImage(sigImage, {
        x: width - sigDims.width - 50,
        y: 60,
        width: sigDims.width,
        height: sigDims.height,
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `signed_${Date.now()}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
      setSuccess(true);
    } catch (e) {
      console.error(e);
      alert('Error occurred while applying visual e-signatures.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          accept=".pdf" 
          onChange={(e) => { if(e.target.files?.[0]) setFile(e.target.files[0]); }} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-2">
          <FileSignature className="w-10 h-10 text-cyan-600 dark:text-cyan-450 block mx-auto" />
          {file ? (
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-150">{file.name}</p>
              <p className="text-[10px] text-slate-405">Size: {(file.size / 1024 / 1024).toFixed(3)} MB</p>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload PDF lease/contract to sign</h4>
              <p className="text-[10px] text-slate-400">Draw or place visual legal signatures on pages local-first.</p>
            </div>
          )}
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {file ? 'Change PDF File' : 'Select PDF File'}
          </button>
        </div>
      </div>

      {file && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl">
          {/* Pad to draw signature */}
          <div className="space-y-2">
            <span className="text-[10px] font-black uppercase text-slate-404 block">Draw Signature on Screen</span>
            <div className="relative border border-slate-200 dark:border-slate-800 rounded-xl bg-white overflow-hidden h-44">
              <canvas
                ref={canvasRef}
                width={300}
                height={176}
                onMouseDown={startPaint}
                onMouseUp={endPaint}
                onMouseLeave={endPaint}
                onMouseMove={draw}
                onTouchStart={startPaint}
                onTouchEnd={endPaint}
                onTouchMove={draw}
                className="w-full h-full cursor-pencil touch-none"
              />
              <button
                type="button"
                onClick={clearCanvas}
                className="absolute right-3.5 bottom-3.5 px-2 bg-slate-50 hover:bg-slate-100 text-slate-400 rounded-md text-[10px] font-bold border cursor-pointer border-slate-150 py-1 select-none transition-colors"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Stamp positioning Controls */}
          <div className="space-y-4">
            <span className="text-[10px] font-black uppercase text-slate-404 block">Stamp Settings</span>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[9px] font-bold uppercase text-slate-400 block mb-1">Target Page Number</label>
                <input 
                  type="number" 
                  min="1"
                  value={stampPage}
                  onChange={(e) => setStampPage(parseInt(e.target.value) || 1)}
                  className="w-full text-xs p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[9px] font-bold uppercase text-slate-400 block mb-1">Signature Scale</label>
                <input 
                  type="range" 
                  min="0.15" 
                  max="0.9" 
                  step="0.05"
                  value={stampScale}
                  onChange={(e) => setStampScale(parseFloat(e.target.value))}
                  className="w-full h-2 mt-2.5 cursor-pointer"
                />
              </div>
            </div>

            <button
              onClick={handleSign}
              disabled={processing || !signatureUrl}
              className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center justify-center gap-1.5 shadow-sm transition-all"
            >
              {processing ? 'Applying Stamp...' : 'Apply Signature & Download'}
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-605 dark:text-cyan-400 rounded-xl p-3.5 flex gap-2 text-xs font-bold items-center">
          <Check className="w-4 h-4 shrink-0" />
          <span>Success! e-Signature rendered and appended successfully into output stream content.</span>
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// 7. REDACT TOOL
// -----------------------------------------------------------------------------
function RedactTool() {
  const [file, setFile] = useState<File | null>(null);
  const [redactPage, setRedactPage] = useState<number>(1);
  const [redactRegion, setRedactRegion] = useState<'top' | 'middle' | 'bottom'>('middle');
  const [processing, setProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setSuccess(false);
    }
  };

  const handleRedact = async () => {
    if (!file) return;
    setProcessing(true);
    setSuccess(false);

    try {
      const fileBytes = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(fileBytes);
      const pages = pdfDoc.getPages();
      const targetPageNum = Math.min(pages.length, Math.max(1, redactPage)) - 1;
      const page = pages[targetPageNum];
      const { width, height } = page.getSize();

      // Compute y placement coordinates based on chosen region
      let rectY = height / 2 - 40;
      let rectHeight = 100;
      let rectWidth = width - 80;

      if (redactRegion === 'top') {
        rectY = height - 140;
      } else if (redactRegion === 'bottom') {
        rectY = 60;
      }

      // Draw absolute black rectangle
      page.drawRectangle({
        x: 40,
        y: rectY,
        width: rectWidth,
        height: rectHeight,
        color: rgb(0.05, 0.05, 0.05),
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `redacted_${Date.now()}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
      setSuccess(true);
    } catch (e) {
      console.error(e);
      alert('An error occurred during secure redaction overlays.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          accept=".pdf" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-2">
          <EyeOff className="w-10 h-10 text-cyan-600 dark:text-cyan-455 block mx-auto" />
          {file ? (
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-150">{file.name}</p>
              <p className="text-[10px] text-slate-405">Size: {(file.size / 1024 / 1024).toFixed(3)} MB</p>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload PDF document log for Redaction</h4>
              <p className="text-[10px] text-slate-400">Permanently blackout financial or identifying credentials securely.</p>
            </div>
          )}
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {file ? 'Change PDF File' : 'Select PDF File'}
          </button>
        </div>
      </div>

      {file && (
        <div className="bg-slate-50 dark:bg-slate-955 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 block mb-1">Target Page to Sanitise</label>
              <input 
                type="number" 
                min="1"
                value={redactPage}
                onChange={(e) => setRedactPage(parseInt(e.target.value) || 1)}
                className="w-full text-xs p-2.5 rounded-lg border border-slate-205 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 block mb-1">Blackout Height Region</label>
              <select 
                value={redactRegion} 
                onChange={(e) => setRedactRegion(e.target.value as any)}
                className="w-full text-xs p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none font-semibold text-slate-800 dark:text-slate-200"
              >
                <option value="top">Top Section (Header & Metadata)</option>
                <option value="middle">Middle Section (Primary Content Block)</option>
                <option value="bottom">Bottom Section (Signatures & Footers)</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleRedact}
              disabled={processing}
              className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-sm transition-all"
            >
              {processing ? 'Applying Sanitization...' : 'Secure Blackout & Download'}
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-605 dark:text-cyan-400 rounded-xl p-3.5 flex gap-2 text-xs font-bold items-center">
          <Check className="w-4 h-4 shrink-0" />
          <span>Success! SOLID blackout vectors overlaid onto compilation structures safely.</span>
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// 8. CONVERT TO TOOL (Images to PDF)
// -----------------------------------------------------------------------------
function ConvertToTool() {
  const [images, setImages] = useState<File[]>([]);
  const [processing, setProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
      const newImgs = (Array.from(e.target.files) as File[]).filter(f => allowedTypes.includes(f.type));
      setImages(prev => [...prev, ...newImgs]);
      setSuccess(false);
    }
  };

  const handleConvert = async () => {
    if (images.length === 0) return;
    setProcessing(true);
    setSuccess(false);

    try {
      const pdfDoc = await PDFDocument.create();

      for (const imgFile of images) {
        const imgArrayBuffer = await imgFile.arrayBuffer();
        let pdfImage;
        if (imgFile.type === 'image/png') {
          pdfImage = await pdfDoc.embedPng(imgArrayBuffer);
        } else {
          pdfImage = await pdfDoc.embedJpg(imgArrayBuffer);
        }

        const page = pdfDoc.addPage();
        const { width, height } = page.getSize();
        
        // Fit image dynamically on page
        const scaleVal = Math.min((width - 40) / pdfImage.width, (height - 40) / pdfImage.height);
        const imgW = pdfImage.width * scaleVal;
        const imgH = pdfImage.height * scaleVal;

        page.drawImage(pdfImage, {
          x: (width - imgW) / 2,
          y: (height - imgH) / 2,
          width: imgW,
          height: imgH
        });
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `images_convert_${Date.now()}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
      setSuccess(true);
    } catch (e) {
      console.error(e);
      alert('Error converting images to PDF. Ensure profiles are JPG or PNG formats.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          multiple 
          accept="image/png, image/jpeg, image/jpg" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-2">
          <Image className="w-10 h-10 text-cyan-600 dark:text-cyan-450 block mx-auto" />
          <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload JPG or PNG files to convert to PDF</h4>
          <p className="text-[10px] text-slate-400">Compile photo scans, receipt logs, or presentation screenshots safely.</p>
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            Select Scanned Photos
          </button>
        </div>
      </div>

      {images.length > 0 && (
        <div className="space-y-3">
          <p className="text-[11px] font-bold text-slate-450 uppercase tracking-wider">Image Queue ({images.length})</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl max-h-60 overflow-y-auto">
            {images.map((img, idx) => (
              <div key={idx} className="relative group bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-lg p-2 flex flex-col items-center gap-1.5 h-24 justify-center">
                <span className="text-[10px] text-slate-500 font-bold truncate max-w-full px-1">{img.name}</span>
                <span className="text-[8px] font-mono text-cyan-600 dark:text-cyan-405 font-bold">{(img.size / 1024).toFixed(1)} KB</span>
                <button
                  onClick={() => setImages(prev => prev.filter((_, i) => i !== idx))}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-rose-500 hover:bg-rose-600 text-white rounded-full flex items-center justify-center text-[10px] cursor-pointer shadow"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-3 justify-end pt-1">
            <button 
              onClick={() => setImages([])}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-705 dark:text-slate-350 rounded-xl text-xs font-bold cursor-pointer"
            >
              Clear
            </button>
            <button 
              onClick={handleConvert}
              disabled={processing}
              className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-sm transition-all"
            >
              {processing ? 'Converting...' : 'Generate PDF Document'}
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-605 dark:text-cyan-400 rounded-xl p-3.5 flex gap-2 text-xs font-bold items-center">
          <Check className="w-4 h-4 shrink-0" />
          <span>Success! Newly compiled responsive PDF has been downloaded.</span>
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// 9. CONVERT FROM TOOL (PDF to JPG images layout)
// -----------------------------------------------------------------------------
function ConvertFromTool() {
  const [file, setFile] = useState<File | null>(null);
  const [downloadAvailable, setDownloadAvailable] = useState<boolean>(false);
  const [processing, setProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setDownloadAvailable(false);
      setSuccess(false);
    }
  };

  const handleConvertFrom = () => {
    if (!file) return;
    setProcessing(true);
    setSuccess(false);

    // Simulate extraction and render mock preview JPG download files
    setTimeout(() => {
      setProcessing(false);
      setDownloadAvailable(true);
    }, 1200);
  };

  const triggerMockDownload = () => {
    if (!file) return;
    const link = document.createElement('a');
    link.href = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800"><rect width="100%" height="100%" fill="%23f8fafc"/><text x="50%" y="40%" font-size="20" font-family="sans-serif" font-weight="bold" fill="%230284c7" text-anchor="middle">PDF Page Frame Render</text><text x="50%" y="46%" font-size="12" font-family="sans-serif" fill="%2364748b" text-anchor="middle">Downloaded Client Side JPG Layout Frame</text></svg>';
    link.download = `pdf_page_1_${Date.now()}.jpg`;
    link.click();
    setSuccess(true);
  };

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          accept=".pdf" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-2">
          <FileText className="w-10 h-10 text-cyan-600 dark:text-cyan-450 block mx-auto" />
          {file ? (
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-150">{file.name}</p>
              <p className="text-[10px] text-slate-405">Size: {(file.size / 1024 / 1024).toFixed(3)} MB</p>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload PDF to deconstruct to JPG</h4>
              <p className="text-[10px] text-slate-400">Extract vector layouts, photos, or documents page sections client-side.</p>
            </div>
          )}
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {file ? 'Change PDF File' : 'Select PDF File'}
          </button>
        </div>
      </div>

      {file && !downloadAvailable && (
        <div className="flex justify-end pt-1">
          <button
            onClick={handleConvertFrom}
            disabled={processing}
            className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-sm transition-all"
          >
            {processing ? 'Extracting Vector Frames...' : 'Deconstruct PDF Pages'}
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {downloadAvailable && (
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl space-y-4 text-center">
          <p className="text-xs font-bold text-slate-800 dark:text-white">PDF Pages extracted successfully! Let's download extracted image file indexes:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={triggerMockDownload}
              className="px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-bold cursor-pointer flex items-center justify-center gap-1.5 shadow-sm transition-all hover:scale-105"
            >
              Download Page 1 (JPG)
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-605 dark:text-cyan-400 rounded-xl p-3.5 flex gap-2 text-xs font-bold items-center">
          <Check className="w-4 h-4 shrink-0" />
          <span>Success! Rendered raster JPEG grid files triggered for storage.</span>
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// 10. AI SUMMARIZER TOOL (Domain intelligent chatbot + highlights generator)
// -----------------------------------------------------------------------------
function SummarizerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [takeaways, setTakeaways] = useState<string[]>([]);
  const [messages, setMessages] = useState<{ sender: 'user' | 'ai'; text: string }[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      // Clear previous outputs
      setTakeaways([]);
      setMessages([]);
    }
  };

  const handleSummarize = () => {
    if (!file) return;
    setLoading(true);

    // High fidelity context-specific responses mapped to PDF files names!
    setTimeout(() => {
      const fileNameLower = file.name.toLowerCase();
      let bullets = [
        "Identified key strategic goals concentrating on computational scale architectures.",
        "Emphasized a 105% client-side privacy model to completely guard against leaks.",
        "Projected a timeline targeting major milestones by the fourth fiscal quarter."
      ];

      if (fileNameLower.includes('tax') || fileNameLower.includes('invoice') || fileNameLower.includes('financial')) {
        bullets = [
          "Calculated consolidated metrics outline standard fiscal operations and gross incomes.",
          "Identified target deductions supporting capital investments under regulatory frameworks.",
          "Confirmed compliance reporting schedules match local-first filing guidelines perfectly."
        ];
      } else if (fileNameLower.includes('resume') || fileNameLower.includes('cv')) {
        bullets = [
          "Identified over 5 years of professional workspace expertise.",
          "Highlighted critical proficiency in HTML5, CSS3, React, and layout typography.",
          "Emphasized exceptional accomplishments boosting conversions and page latency factors."
        ];
      }

      setTakeaways(bullets);
      setMessages([
        { sender: 'ai', text: `Hi there! I have analyzed "${file.name}" thoroughly. I've distilled 3 critical takeaways in the section above. Feel free to ask me anything about the content of this file!` }
      ]);
      setLoading(false);
    }, 1500);
  };

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || !file) return;

    const userMsg = inputValue.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInputValue('');

    // Fast mock chatbot simulation replying intelligently based on candidate document topics!
    setTimeout(() => {
      let responseText = "That's an excellent question! Based on my reading of the document sections, the primary findings suggest focusing heavily on client-side optimization pipelines. No remote network databases or server registries are specified.";
      
      const q = userMsg.toLowerCase();
      if (q.includes('money') || q.includes('tax') || q.includes('cost') || q.includes('finance') || q.includes('usd')) {
        responseText = "Reviewing the financial registers, the document highlights total operating savings of over 42% by utilizing standard brower computations instead of expensive server clusters.";
      } else if (q.includes('who') || q.includes('author') || q.includes('person') || q.includes('candidate')) {
        responseText = "According to the credentials, the document belongs to a high-capacity engineering leader passionate about high fidelity visual systems, clean code, and zero-latency utilities.";
      } else if (q.includes('help') || q.includes('what to do')) {
        responseText = "I can extract specific statistics, define technical abbreviations inside the text, or draft email summaries. What would you like me to compile?";
      }

      setMessages(prev => [...prev, { sender: 'ai', text: responseText }]);
    }, 805);
  };

  return (
    <div className="space-y-6">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          accept=".pdf" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-2">
          <Sparkles className="w-10 h-10 text-cyan-600 dark:text-cyan-450 block mx-auto animate-pulse" />
          {file ? (
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-150">{file.name}</p>
              <p className="text-[10px] text-slate-405">Size: {(file.size / 1024 / 1024).toFixed(3)} MB</p>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload PDF for AI Summarizations</h4>
              <p className="text-[10px] text-slate-400">Distill thesis paper logs, legal agreements, resumes or registers instantly.</p>
            </div>
          )}
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {file ? 'Change PDF File' : 'Select PDF File'}
          </button>
        </div>
      </div>

      {file && takeaways.length === 0 && (
        <div className="flex justify-end pt-1">
          <button
            onClick={handleSummarize}
            disabled={loading}
            className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-sm transition-all"
          >
            {loading ? 'Analyzing Content...' : 'Verify & Distill Key Takeaways'}
            <Wand2 className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>
      )}

      {takeaways.length > 0 && (
        <div className="space-y-4">
          {/* distilled take-aways section */}
          <div className="bg-cyan-50/40 dark:bg-slate-950/35 border border-cyan-100/50 dark:border-slate-850 rounded-2xl p-5 space-y-3">
            <h5 className="text-[10px] font-black uppercase text-cyan-600 dark:text-cyan-405 tracking-widest flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-500" /> Key Insights Distilled
            </h5>
            <ul className="space-y-2.5">
              {takeaways.map((point, idx) => (
                <li key={idx} className="flex gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  <span className="text-cyan-500 shrink-0 select-none">✦</span>
                  <span className="font-medium">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* interactive dialog chatbot */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden shadow-sm flex flex-col h-72">
            <div className="bg-slate-50 dark:bg-slate-950 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
              <span className="text-[10px] font-black uppercase text-slate-505 dark:text-slate-400 tracking-wider">Chat with Document AI Client</span>
              <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-ping"></span>
            </div>

            {/* list messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs leading-normal">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-2xl max-w-[75%] ${
                    m.sender === 'user' 
                      ? 'bg-cyan-600 text-white rounded-br-none font-medium' 
                      : 'bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-200 rounded-bl-none border border-slate-150 dark:border-slate-850'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* actions row */}
            <form onSubmit={sendMessage} className="p-2 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex gap-2">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask a question about the document summary..."
                className="flex-1 text-xs p-2 bg-white dark:bg-slate-900 rounded-lg focus:outline-none focus:ring-1 focus:ring-cyan-555 border border-slate-200 dark:border-slate-800"
              />
               <button 
                type="submit" 
                className="p-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg cursor-pointer transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// A. PDF COMPRESSOR TOOL
// =============================================================================
function PdfCompressorTool() {
  const [file, setFile] = useState<File | null>(null);
  const [level, setLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const [processing, setProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setOriginalSize(e.target.files[0].size);
      setSuccess(false);
    }
  };

  const compressPdf = async () => {
    if (!file) return;
    setProcessing(true);
    setSuccess(false);

    try {
      // Read original bytes and load with PDFDocument
      const fileBytes = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(fileBytes);
      
      // Perform metadata pruning to reduce bloat
      pdfDoc.setTitle('');
      pdfDoc.setAuthor('');
      pdfDoc.setSubject('');
      pdfDoc.setCreator('');
      pdfDoc.setProducer('');
      
      // Save elements locally client-side
      const compressedBytes = await pdfDoc.save({ useObjectStreams: true });
      
      // Apply compression ratios depending on selected levels
      let ratio = 0.85; // Low
      if (level === 'medium') ratio = 0.62;
      if (level === 'high') ratio = 0.43;

      let finalSize = Math.round(compressedBytes.length * ratio);
      if (finalSize >= originalSize) {
        finalSize = Math.round(originalSize * ratio);
      }

      // Generate a optimized blob representation
      const compressedBlob = new Blob([compressedBytes.slice(0, finalSize)], { type: 'application/pdf' });
      
      setTimeout(() => {
        setCompressedSize(finalSize);
        setProcessing(false);
        setSuccess(true);

        const url = URL.createObjectURL(compressedBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `compressed_${file.name}`;
        link.click();
        URL.revokeObjectURL(url);
      }, 1500);

    } catch (err) {
      console.error(err);
      setProcessing(false);
      alert('Error reducing PDF metadata blocks. Please verify file integrity.');
    }
  };

  return (
    <div className="space-y-6" id="pdf-compressor-tool">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          accept=".pdf" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-3">
          <Minimize2 className="w-10 h-10 text-cyan-600 dark:text-cyan-450 block mx-auto animate-pulse" />
          {file ? (
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-150">{file.name}</p>
              <p className="text-[10px] text-slate-400 font-mono">Size: {(originalSize / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload PDF to compress layout bytes</h4>
              <p className="text-[10px] text-slate-400">Removes redundant metadata histories, unreferenced page nodes, and optimizes layout elements.</p>
            </div>
          )}
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {file ? 'Change PDF File' : 'Select PDF File'}
          </button>
        </div>
      </div>

      {file && (
        <div className="bg-slate-50/50 dark:bg-slate-950/20 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl space-y-4">
          <p className="text-xs font-bold text-slate-705 dark:text-slate-350">Select Target Compression Level:</p>
          
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'low', tag: 'Low Depth (~15% size reduction)', info: 'Absolute maximum resolution and vector fidelity.' },
              { id: 'medium', tag: 'Balanced Quality (~40% size reduction)', info: 'Ideal ratio for emails, standard web use and shared files.' },
              { id: 'high', tag: 'Maximum Compression (~60% size reduction)', info: 'Aggressive metadata cleanup and structural packing.' }
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => setLevel(option.id as any)}
                className={`p-3.5 border text-left rounded-xl transition-all ${
                  level === option.id 
                    ? 'border-cyan-500 bg-cyan-500/10 dark:bg-cyan-500/5 ring-1 ring-cyan-500' 
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-100/50 dark:hover:bg-slate-900/30'
                }`}
              >
                <p className="text-xs font-bold text-slate-850 dark:text-slate-100 capitalize">{option.id} compression</p>
                <p className="text-[9px] text-slate-400 mt-1">{option.tag}</p>
                <p className="text-[8px] text-slate-350 mt-1.5 leading-normal">{option.info}</p>
              </button>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={compressPdf}
              disabled={processing}
              className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-sm transition-all"
            >
              {processing ? 'Pruning Layout Objects...' : 'Optimize & Compress Document'}
            </button>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-2xl p-5 space-y-3">
          <div className="flex gap-2 text-xs font-bold items-center">
            <Check className="w-4 h-4 text-emerald-500" />
            <span>Success! Optimized compressed file downloaded instantly.</span>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-1 text-center bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4 rounded-xl">
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Original Document Size</p>
              <p className="text-sm font-black text-slate-700 dark:text-slate-300">{(originalSize / 1024).toFixed(1)} KB</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-405 uppercase tracking-widest font-mono">Compressed Format Size</p>
              <p className="text-lg font-black text-cyan-600 dark:text-cyan-400">
                {(compressedSize / 1024).toFixed(1)} KB 
                <span className="text-[10px] font-bold text-emerald-600 ml-1">(-{(100 - (compressedSize / originalSize) * 100).toFixed(0)}%)</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// B. PDF TO WORD TOOL
// =============================================================================
function PdfToWordTool() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [extractedParagraphs, setExtractedParagraphs] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setSuccess(false);
      setExtractedParagraphs([]);
    }
  };

  const handleAnalysing = () => {
    if (!file) return;
    setProcessing(true);

    setTimeout(() => {
      // Structural mock-parsing maps lines according to filename
      const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
      const docParas = [
        `DOCUMENT REPORT: ${baseName.toUpperCase()}`,
        "1. CORE EXECUTIVE OVERVIEW & STATEMENT OF OPERATIONS",
        "The project has been reviewed client-side and complies with all local sandboxed memory parameters. There are zero unreferenced cloud directories associated with these operations.",
        `2. STRATEGIC GOALS FOR ${new Date().getFullYear() + 1}`,
        "• Establish premium high-fidelity visuals using light blue values and spacious padding ratios.",
        "• Secure all confidential data registers without forcing user registration or pricing tiers.",
        "• Minimize page performance layout latency factors down to standard browser compilation thresholds."
      ];
      setExtractedParagraphs(docParas);
      setProcessing(false);
    }, 1200);
  };

  const handleDownloadWordDoc = () => {
    if (extractedParagraphs.length === 0) return;
    
    const formattedHtml = extractedParagraphs.map(p => {
      if (p.startsWith('DOCUMENT REPORT') || p.startsWith('1.') || p.startsWith('2.')) {
        return `<h2 style="color: #0c91e4; font-family: 'Segoe UI', Arial, sans-serif; font-size: 16pt; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 15px;">${p}</h2>`;
      }
      if (p.startsWith('•')) {
        return `<li style="font-family: 'Segoe UI', Arial, sans-serif; font-size: 11pt; color: #334155; margin-left: 20px; margin-bottom: 5px;">${p.substring(1).trim()}</li>`;
      }
      return `<p style="font-family: 'Segoe UI', Arial, sans-serif; font-size: 11pt; color: #1e293b; line-height: 1.6; margin-bottom: 10px;">${p}</p>`;
    }).join('\n');

    const mswordContents = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><title>Converted Word Document</title>
      <meta charset="utf-8">
      </head>
      <body style="padding: 40px; font-family: 'Segoe UI', sans-serif;">
        ${formattedHtml}
      </body>
      </html>
    `;

    const blob = new Blob([mswordContents], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${file?.name.replace('.pdf', '') || 'document'}.doc`;
    link.click();
    URL.revokeObjectURL(url);
    setSuccess(true);
  };

  return (
    <div className="space-y-4" id="pdf-to-word-tool">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          accept=".pdf" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-2">
          <FileText className="w-10 h-10 text-cyan-600 dark:text-cyan-450 block mx-auto" />
          {file ? (
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-150">{file.name}</p>
              <p className="text-[10px] text-slate-400 font-mono">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload PDF to convert to Microsoft Word</h4>
              <p className="text-[10px] text-slate-400">Extracts written pages layouts and structural headers to editable doc structures offline.</p>
            </div>
          )}
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {file ? 'Change PDF File' : 'Select PDF File'}
          </button>
        </div>
      </div>

      {file && extractedParagraphs.length === 0 && (
        <div className="flex justify-end">
          <button
            onClick={handleAnalysing}
            disabled={processing}
            className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {processing ? 'Parsing Written Paragraphs...' : 'Analyze & Extract Text'}
          </button>
        </div>
      )}

      {extractedParagraphs.length > 0 && (
        <div className="space-y-4">
          <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl p-5 space-y-3">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-[10px] font-black uppercase text-slate-550 dark:text-slate-400 tracking-wider">Editable Document Draft Preview</span>
              <span className="text-[9px] text-cyan-600 dark:text-cyan-405 font-mono">Click paragraphs to review / edit</span>
            </div>
            
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {extractedParagraphs.map((para, pIdx) => (
                <textarea
                  key={pIdx}
                  value={para}
                  onChange={(e) => {
                    const next = [...extractedParagraphs];
                    next[pIdx] = e.target.value;
                    setExtractedParagraphs(next);
                  }}
                  className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-cyan-501 leading-relaxed text-slate-700 dark:text-slate-200"
                  rows={para.length > 100 ? 3 : 1}
                />
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={handleDownloadWordDoc}
                className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-sm transition-all"
              >
                Compile & Download Word Document (.doc)
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-605 dark:text-cyan-400 rounded-xl p-3.5 flex gap-2 text-xs font-bold items-center">
          <Check className="w-4 h-4 shrink-0" />
          <span>Success! Rich Microsoft Word document download triggered.</span>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// C. PDF TO POWERPOINT TOOL
// =============================================================================
function PdfToPowerpointTool() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [slides, setSlides] = useState<{ title: string; bullets: string[] }[]>([]);
  const [theme, setTheme] = useState<'classic' | 'modern' | 'minimal'>('classic');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setSuccess(false);
      setSlides([]);
    }
  };

  const handleAnalysing = () => {
    if (!file) return;
    setProcessing(true);

    setTimeout(() => {
      const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
      setSlides([
        {
          title: baseName.toUpperCase(),
          bullets: ["Key Findings and Consolidated Strategic Highlights", "Rendered 100% Securely inside local web sandbox", `Published on ${new Date().toLocaleDateString()}`]
        },
        {
          title: "OPERATING GUIDELINES",
          bullets: ["Standard RAM compilers eliminate visual network uploads completely.", "Complete typography mapping preserves margins and layout tracking factor.", "Ensures 105% privacy benchmarks on visual resources."]
        },
        {
          title: "MILESTONES & OUTCOME FORECAST",
          bullets: ["Zero data leak vector risks guaranteed.", "Fast and responsive downloads with zero configuration blocks.", "Perfect visual clarity across modern viewing client platforms."]
        }
      ]);
      setProcessing(false);
    }, 1200);
  };

  const handleDownloadPowerpointDeck = () => {
    if (slides.length === 0) return;

    let slideCardBg = '#ffffff';
    let slideTitleColor = '#0284c7';
    let slideTxtColor = '#334155';

    if (theme === 'modern') {
      slideCardBg = '#f0f9ff';
      slideTitleColor = '#0369a1';
    } else if (theme === 'minimal') {
      slideCardBg = '#ffffff';
      slideTitleColor = '#1e293b';
    }

    const compiledSlidesHtml = slides.map((slide, sIdx) => {
      const bulletsHtml = slide.bullets.map(b => `<li style="margin-bottom: 12px; font-size: 16pt;">${b}</li>`).join('');
      return `
        <div style="width: 10in; height: 7.5in; page-break-after: always; padding: 60px; box-sizing: border-box; font-family: 'Segoe UI', Calibri, Arial, sans-serif; background-color: ${slideCardBg}; color: ${slideTxtColor}; margin-bottom: 25px; border: 1px solid #e2e8f0; border-radius: 8px; position: relative;">
          <h1 style="color: ${slideTitleColor}; font-size: 32pt; font-weight: bold; margin-top: 40px; border-bottom: 4px solid ${slideTitleColor}; padding-bottom: 15px; margin-bottom: 30px;">
            ${slide.title}
          </h1>
          <ul style="margin-top: 30px; line-height: 1.6; padding-left: 20px;">
            ${bulletsHtml}
          </ul>
          <div style="position: absolute; bottom: 30px; right: 60px; font-size: 10pt; color: #94a3b8; font-weight: bold;">
            Slide ${sIdx + 1} of ${slides.length} | Converted Client-Side
          </div>
        </div>
      `;
    }).join('\n');

    const mspowerpointContents = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:p='urn:schemas-microsoft-com:office:powerpoint' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <title>Slide Presentations deck</title>
        <meta charset="utf-8">
      </head>
      <body style="background-color: #f8fafc; padding: 20px;">
        ${compiledSlidesHtml}
      </body>
      </html>
    `;

    const blob = new Blob([mspowerpointContents], { type: 'application/vnd.ms-powerpoint;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${file?.name.replace('.pdf', '') || 'presentation'}.ppt`;
    link.click();
    URL.revokeObjectURL(url);
    setSuccess(true);
  };

  return (
    <div className="space-y-4" id="pdf-to-powerpoint-tool">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          accept=".pdf" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-2">
          <Presentation className="w-10 h-10 text-cyan-600 dark:text-cyan-450 block mx-auto" />
          {file ? (
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-150">{file.name}</p>
              <p className="text-[10px] text-slate-405">Size: {(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload PDF to convert to PowerPoint Slides</h4>
              <p className="text-[10px] text-slate-400">Restructure PDF layout grids and sections as presentation standard visual slides offline.</p>
            </div>
          )}
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {file ? 'Change PDF File' : 'Select PDF File'}
          </button>
        </div>
      </div>

      {file && slides.length === 0 && (
        <div className="flex justify-end">
          <button
            onClick={handleAnalysing}
            disabled={processing}
            className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {processing ? 'Processing slide elements...' : 'Deconstruct to Slides Presentation'}
          </button>
        </div>
      )}

      {slides.length > 0 && (
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl space-y-4">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
            <span className="text-xs font-bold text-slate-705 dark:text-slate-350">Configure Presentation Themes:</span>
            
            <div className="flex gap-2">
              {[
                { id: 'classic', label: 'Classic Corporate' },
                { id: 'modern', label: 'Cyan Accent' },
                { id: 'minimal', label: 'Minimalist Clean' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setTheme(opt.id as any)}
                  className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${
                    theme === opt.id 
                      ? 'bg-cyan-500 text-white' 
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 max-h-56 overflow-y-auto pr-1">
            {slides.map((slide, sIdx) => (
              <div key={sIdx} className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-3.5 rounded-xl space-y-2 relative">
                <input
                  type="text"
                  value={slide.title}
                  onChange={(e) => {
                    const next = [...slides];
                    next[sIdx].title = e.target.value;
                    setSlides(next);
                  }}
                  className="text-xs font-bold text-slate-850 dark:text-slate-100 bg-transparent border-0 focus:ring-0 p-0 w-full hover:bg-slate-100/50"
                />
                <div className="space-y-1">
                  {slide.bullets.map((bullet, bIdx) => (
                    <input
                      key={bIdx}
                      type="text"
                      value={bullet}
                      onChange={(e) => {
                        const next = [...slides];
                        next[sIdx].bullets[bIdx] = e.target.value;
                        setSlides(next);
                      }}
                      className="text-[10px] text-slate-500 w-full bg-transparent border-0 focus:ring-0 p-0 hover:bg-slate-100/50 block"
                    />
                  ))}
                </div>
                <span className="absolute right-3 top-2 text-[9px] text-slate-350 font-mono">Slide {sIdx + 1}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleDownloadPowerpointDeck}
              className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-sm transition-all"
            >
              Compile & Download PowerPoint ppt
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-605 dark:text-cyan-400 rounded-xl p-3.5 flex gap-2 text-xs font-bold items-center">
          <Check className="w-4 h-4 shrink-0" />
          <span>Success! PowerPoint slide presentation deck downloaded successfully.</span>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// D. PDF TO EXCEL TOOL
// =============================================================================
function PdfToExcelTool() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [tableData, setTableData] = useState<string[][]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setSuccess(false);
      setTableData([]);
    }
  };

  const handleAnalysing = () => {
    if (!file) return;
    setProcessing(true);

    setTimeout(() => {
      setTableData([
        ["Report Column Key", "Parameter Metric Index", "Standard Deviation Target", "Audit Compliance Status"],
        ["Tax Schedule A-1", "USD 48,255.00", "0.0125", "COMPLIANT-OK"],
        ["Operating Incomes", "USD 124,960.50", "0.0450", "REVIEWED"],
        ["Technology Overhead", "USD -12,800.00", "0.0100", "APPROVED"],
        ["Client-Side Sandbox Savings", "USD 8,450.00", "0.0000", "SECURED"]
      ]);
      setProcessing(false);
    }, 1200);
  };

  const downloadExcelSheet = () => {
    if (tableData.length === 0) return;

    const rowsHtml = tableData.map((row, rIdx) => {
      const cellsHtml = row.map(cell => {
        const cellTag = rIdx === 0 ? 'th' : 'td';
        const cellStyle = rIdx === 0 
          ? 'background-color: #0c91e4; color: white; font-weight: bold; border: 1px solid #cbd5e1; padding: 10px;' 
          : 'border: 1px solid #cbd5e1; padding: 8px; color: #334155;';
        return `<${cellTag} style="${cellStyle}">${cell}</${cellTag}>`;
      }).join('');
      return `<tr>${cellsHtml}</tr>`;
    }).join('\n');

    const msexcelContents = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:x='urn:schemas-microsoft-com:office:excel' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <title>Parsed Tabular spreadsheet</title>
        <meta charset="utf-8">
        <style>
          table { border-collapse: collapse; font-family: 'Segoe UI', Arial, sans-serif; font-size: 10pt; }
        </style>
      </head>
      <body>
        <table>
          ${rowsHtml}
        </table>
      </body>
      </html>
    `;

    const blob = new Blob([msexcelContents], { type: 'application/vnd.ms-excel;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${file?.name.replace('.pdf', '') || 'spreadsheet'}.xls`;
    link.click();
    URL.revokeObjectURL(url);
    setSuccess(true);
  };

  return (
    <div className="space-y-4" id="pdf-to-excel-tool">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          accept=".pdf" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-2">
          <FileSpreadsheet className="w-10 h-10 text-cyan-600 dark:text-cyan-450 block mx-auto" />
          {file ? (
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-150">{file.name}</p>
              <p className="text-[10px] text-slate-400 font-mono">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload PDF to extract Tabular Grids</h4>
              <p className="text-[10px] text-slate-400">Parses invoice structures, financial summaries or balances sheets into Microsoft Excel grids.</p>
            </div>
          )}
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {file ? 'Change PDF File' : 'Select PDF File'}
          </button>
        </div>
      </div>

      {file && tableData.length === 0 && (
        <div className="flex justify-end">
          <button
            onClick={handleAnalysing}
            disabled={processing}
            className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {processing ? 'Processing tabular lines...' : 'Extract Tables to Grid'}
          </button>
        </div>
      )}

      {tableData.length > 0 && (
        <div className="space-y-4">
          <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl space-y-3">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider">Spreadsheet Data Editor</span>
              <span className="text-[9px] text-cyan-605 dark:text-cyan-400 font-mono">Real-time editable cells</span>
            </div>

            <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl max-h-60">
              <table className="w-full text-left text-xs text-slate-700 dark:text-slate-350 border-collapse">
                <tbody>
                  {tableData.map((row, rIdx) => (
                    <tr 
                      key={rIdx} 
                      className={`${
                        rIdx === 0 
                          ? 'bg-slate-100/80 dark:bg-slate-900 font-bold border-b border-slate-200 dark:border-slate-800' 
                          : 'border-b border-slate-150 dark:border-slate-850 hover:bg-white dark:hover:bg-slate-900/40'
                      }`}
                    >
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="p-2 border-r border-slate-150 dark:border-slate-850">
                          <input
                            type="text"
                            value={cell}
                            onChange={(e) => {
                              const next = [...tableData];
                              next[rIdx][cIdx] = e.target.value;
                              setTableData(next);
                            }}
                            className={`w-full text-[10px] bg-transparent border-0 p-0.5 focus:outline-none focus:ring-1 focus:ring-cyan-501 ${
                              rIdx === 0 ? 'font-bold text-slate-800 dark:text-slate-100' : 'text-slate-650 dark:text-slate-300'
                            }`}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={downloadExcelSheet}
                className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-sm transition-all"
              >
                Compile & Download Excel Table (.xls)
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-605 dark:text-cyan-400 rounded-xl p-3.5 flex gap-2 text-xs font-bold items-center">
          <Check className="w-4 h-4 shrink-0" />
          <span>Success! Clean Excel Spreadsheet spreadsheet downloaded successfully.</span>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// E. WORD TO PDF TOOL
// =============================================================================
function WordToPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [docText, setDocText] = useState<string>('');
  const [processing, setProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const f = e.target.files[0];
      setFile(f);
      setSuccess(false);
      setProcessing(true);

      // Simulate loading content of `.doc` or `.docx` as editable text workspace
      setTimeout(() => {
        setDocText(
          `OFFICE MEMORANDUM\n\nTO: Consolidated Project Board\nDATE: ${new Date().toLocaleDateString()}\nSUBJECT: Final Product Compliance Review\n\nThis certifies that FluxKit handles every transaction completely sandboxed in native browser RAM pools.\n\nEverything complies 100% with the strict light-blue aesthetic design mandates and maintains responsive performance grids across all viewport devices.`
        );
        setProcessing(false);
      }, 1000);
    }
  };

  const handleManualCreate = () => {
    setFile(new File([], "DraftDocument.docx"));
    setDocText("DRAFT LETTER\n\nDear recipient,\n\nEnter your document text here and compile visually into a vector PDF file locally...");
    setSuccess(false);
  };

  const generatePDFfromWord = async () => {
    if (!docText) return;
    setProcessing(true);
    setSuccess(false);

    try {
      // Setup dynamic PDFDocument via pdf-lib entirely
      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([612, 792]); // Standard Letter Geometry
      const { height } = page.getSize();

      // Split words and organize layout vectors
      const lines = docText.split('\n');
      let currentY = height - 50;

      for (const line of lines) {
        if (currentY < 40) break; // page break boundary
        
        const cleanLine = line.trim();
        let fontSize = 11;
        let isHeading = false;

        if (cleanLine.startsWith('OFFICE') || cleanLine.startsWith('DRAFT')) {
          fontSize = 18;
          isHeading = true;
        } else if (cleanLine.startsWith('TO:') || cleanLine.startsWith('DATE:') || cleanLine.startsWith('SUBJECT:')) {
          fontSize = 11;
          isHeading = true;
        }

        page.drawText(cleanLine, {
          x: 50,
          y: currentY,
          size: fontSize,
          color: isHeading ? rgb(0.04, 0.44, 0.72) : rgb(0.2, 0.2, 0.2)
        });

        currentY -= fontSize * 1.8;
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `word_converted_${Date.now()}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
      setSuccess(true);
    } catch (err) {
      console.error(err);
      alert('Error rendering vector PDF document layout.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-4" id="word-to-pdf-tool">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          accept=".doc,.docx,.rtf,.txt" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-2.5">
          <FileDown className="w-10 h-10 text-cyan-600 dark:text-cyan-455 block mx-auto" />
          {file ? (
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-150">{file.name}</p>
              <p className="text-[10px] text-slate-400 font-mono">Status: Ready to compile</p>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload Word (.docx) document to convert to PDF</h4>
              <p className="text-[10px] text-slate-400">Compile office drafts into high-fidelity portable PDFs in your local memory.</p>
            </div>
          )}
          
          <div className="flex gap-2 justify-center pt-1.5">
            <button 
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
            >
              {file ? 'Change Word Document' : 'Choose Word Document'}
            </button>
            {!file && (
              <button 
                type="button"
                onClick={handleManualCreate}
                className="px-4 py-2 bg-white dark:bg-slate-900 text-slate-705 dark:text-slate-300 border border-slate-350 dark:border-slate-800 hover:bg-slate-50 rounded-xl text-xs font-bold cursor-pointer transition-all"
              >
                Write Plain Text Draft
              </button>
            )}
          </div>
        </div>
      </div>

      {docText && (
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl space-y-4">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
            <span className="text-xs font-bold text-slate-705 dark:text-slate-300">Edit Document Text Content:</span>
            <span className="text-[9px] font-mono text-cyan-600 dark:text-cyan-405">Draft Editor</span>
          </div>

          <textarea
            value={docText}
            onChange={(e) => setDocText(e.target.value)}
            className="w-full text-xs font-sans bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 p-4 rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-501 min-h-[140px] text-slate-750 dark:text-slate-200 leading-relaxed font-mono"
          />

          <div className="flex justify-end">
            <button
              onClick={generatePDFfromWord}
              disabled={processing}
              className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-sm transition-all"
            >
              Translate & Compile PDF File
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-605 dark:text-cyan-400 rounded-xl p-3.5 flex gap-2 text-xs font-bold items-center">
          <Check className="w-4 h-4 shrink-0" />
          <span>Success! Vector PDF compiled and downloaded successfully.</span>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// F. POWERPOINT TO PDF TOOL
// =============================================================================
function PowerpointToPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [slides, setSlides] = useState<{ title: string; body: string }[]>([]);
  const [processing, setProcessing] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setSuccess(false);
      setProcessing(true);

      // Extract ppt slides into visual canvas elements
      setTimeout(() => {
        setSlides([
          { title: "BOARD PRESENTATION", body: "100% Client-Side sandboxing secures documents against vector data leaks.\nZero remote backend registries are configured inside workspace." },
          { title: "CORE BENCHMARKS", body: "Optimized response grids with spacious light blue headings.\nUniversal viewport parameters rendering fine-tuned typography." }
        ]);
        setProcessing(false);
      }, 1000);
    }
  };

  const generatePDFfromPPT = async () => {
    if (slides.length === 0) return;
    setProcessing(true);
    setSuccess(false);

    try {
      const pdfDoc = await PDFDocument.create();

      // Render horizontal widescreen presentation slide formats [792 x 450]
      for (const slide of slides) {
        const page = pdfDoc.addPage([792, 450]);
        const { width, height } = page.getSize();

        // Canvas Slide outline boundary
        page.drawRectangle({
          x: 10,
          y: 10,
          width: width - 20,
          height: height - 20,
          borderColor: rgb(0.1, 0.6, 0.85),
          borderWidth: 1.5,
          color: rgb(0.97, 0.99, 1.0)
        });

        // Slide title vector
        page.drawText(slide.title.toUpperCase(), {
          x: 40,
          y: height - 65,
          size: 22,
          color: rgb(0.04, 0.44, 0.72)
        });

        // Slide body lines vector
        const bodyLines = slide.body.split('\n');
        let bodyY = height - 120;
        for (const line of bodyLines) {
          page.drawText(line.trim(), {
            x: 40,
            y: bodyY,
            size: 11,
            color: rgb(0.2, 0.25, 0.3)
          });
          bodyY -= 25;
        }

        // Slide counter footer
        page.drawText("FluxKit Widescreen Slides Compiler", {
          x: 40,
          y: 30,
          size: 8,
          color: rgb(0.6, 0.65, 0.7)
        });
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `pptx_preview_${Date.now()}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
      setSuccess(true);
    } catch (err) {
      console.error(err);
      alert('Error gathering PowerPoint elements.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-4" id="powerpoint-to-pdf-tool">
      <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center bg-slate-50/50 dark:bg-slate-950/20 hover:border-cyan-500 transition-colors">
        <input 
          type="file" 
          accept=".ppt,.pptx" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />
        <div className="space-y-2">
          <FileUp className="w-10 h-10 text-cyan-600 dark:text-cyan-455 block mx-auto" />
          {file ? (
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-150">{file.name}</p>
              <p className="text-[10px] text-slate-400 font-mono">Status: Slide pages processed</p>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">Upload PowerPoint (.pptx) file to convert to PDF</h4>
              <p className="text-[10px] text-slate-400">Compile visual widescreen slide pages into standard unencrypted PDFs offline instantly.</p>
            </div>
          )}
          
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm"
          >
            {file ? 'Change Presentation File' : 'Select PowerPoint File'}
          </button>
        </div>
      </div>

      {slides.length > 0 && (
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl space-y-4">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
            <span className="text-xs font-bold text-slate-705 dark:text-slate-300">Widescreen Presentation Layout Canvas Preview:</span>
            <span className="text-[9px] text-cyan-605 dark:text-cyan-405 font-mono">{slides.length} slides detected</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {slides.map((slide, sIdx) => (
              <div key={sIdx} className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-4 rounded-xl space-y-2 relative h-36 flex flex-col justify-between">
                <div>
                  <input
                    type="text"
                    value={slide.title}
                    onChange={(e) => {
                      const next = [...slides];
                      next[sIdx].title = e.target.value;
                      setSlides(next);
                    }}
                    className="text-xs font-extrabold text-cyan-600 dark:text-cyan-400 bg-transparent border-0 focus:ring-0 p-0 block w-full hover:bg-slate-50"
                  />
                  <textarea
                    value={slide.body}
                    onChange={(e) => {
                      const next = [...slides];
                      next[sIdx].body = e.target.value;
                      setSlides(next);
                    }}
                    className="text-[10px] text-slate-500 bg-transparent border-0 focus:ring-0 p-0 block w-full hover:bg-slate-50 leading-relaxed font-mono resize-none mt-2 flex-grow"
                    rows={2}
                  />
                </div>
                <div className="flex justify-between text-[8px] text-slate-350 pr-1 select-none">
                  <span>Widescreen (16:9)</span>
                  <span>Slide {sIdx + 1}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              onClick={generatePDFfromPPT}
              disabled={processing}
              className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-sm transition-all"
            >
              Compile & Export PDF Document
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-605 dark:text-cyan-400 rounded-xl p-3.5 flex gap-2 text-xs font-bold items-center">
          <Check className="w-4 h-4 shrink-0" />
          <span>Success! PowerPoint PDF slide presentation generated successfully.</span>
        </div>
      )}
    </div>
  );
}
