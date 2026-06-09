"use client";

import { useState, useRef } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { motion } from "framer-motion";
import {
  Video, Upload, FileText, Image as ImageIcon, Sparkles,
  Download, Trash2, Play, Clock, ChevronRight, X, Loader2,
} from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay, ease: "easeOut" as const },
});

interface GeneratedVideo {
  id: string;
  prompt: string;
  createdAt: string;
  duration: string;
  status: "done" | "processing";
}

export default function VisualFactsPage() {
  const [description, setDescription] = useState("");
  const [refImage, setRefImage] = useState<File | null>(null);
  const [refDoc, setRefDoc] = useState<File | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [history] = useState<GeneratedVideo[]>([]);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);

  const handleGenerate = () => {
    if (!description.trim()) return;
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 3000);
  };

  const steps = [
    { n: 1, text: "Enter a detailed description of the video you want to create in the text area above." },
    { n: 2, text: 'Click "Generate Video" and wait for the AI to process your request. This may take a few minutes.' },
    { n: 3, text: "Watch your generated video and download it if you're satisfied. All videos are automatically saved to your history." },
  ];

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 min-h-screen bg-[#0a0a0f]">

        {/* Header */}
        <motion.div {...fadeUp(0)} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
              <Video className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white">Visualize Facts</h1>
              <p className="text-sm text-gray-500">Turn legal descriptions and case facts into compelling AI-generated videos</p>
            </div>
          </div>
        </motion.div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-5 gap-5">

          {/* Left — Create panel (3 cols) */}
          <motion.div {...fadeUp(0.05)} className="lg:col-span-3 space-y-4">

            {/* Prompt card */}
            <div className="glass-dark border border-white/8 rounded-2xl p-6">
              <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-400" />
                Create New Video
              </h2>

              {/* Description */}
              <div className="mb-5">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">
                  Video Description <span className="text-rose-400">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={5}
                  placeholder="Describe the legal scenario or facts you want to visualize. Be as detailed as possible — mention parties, timeline, key events..."
                  className="w-full bg-white/4 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 resize-none focus:outline-none focus:border-violet-500/50 focus:bg-white/6 transition-all"
                />
                <p className="text-[11px] text-gray-600 mt-1.5">{description.length} characters · More detail = better results</p>
              </div>

              {/* Reference image upload */}
              <div className="mb-4">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">
                  Reference Image <span className="text-gray-600 font-normal normal-case">(Optional)</span>
                </label>
                {refImage ? (
                  <div className="flex items-center gap-3 p-3 bg-violet-500/8 border border-violet-500/20 rounded-xl">
                    <ImageIcon className="w-4 h-4 text-violet-400 shrink-0" />
                    <span className="text-sm text-white flex-1 truncate">{refImage.name}</span>
                    <button
                      onClick={() => setRefImage(null)}
                      className="p-1 text-gray-500 hover:text-rose-400 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => imageInputRef.current?.click()}
                    className="w-full border border-dashed border-white/12 hover:border-violet-500/40 rounded-xl p-5 flex flex-col items-center gap-2 text-gray-500 hover:text-violet-400 transition-all group"
                  >
                    <Upload className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-medium">Click to upload an image</span>
                    <span className="text-[11px] text-gray-600">PNG, JPG, GIF · up to 10 MB</span>
                  </button>
                )}
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setRefImage(e.target.files?.[0] ?? null)}
                />
              </div>

              {/* Reference document upload */}
              <div className="mb-6">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">
                  Reference Document <span className="text-gray-600 font-normal normal-case">(Optional)</span>
                </label>
                {refDoc ? (
                  <div className="flex items-center gap-3 p-3 bg-violet-500/8 border border-violet-500/20 rounded-xl">
                    <FileText className="w-4 h-4 text-violet-400 shrink-0" />
                    <span className="text-sm text-white flex-1 truncate">{refDoc.name}</span>
                    <button
                      onClick={() => setRefDoc(null)}
                      className="p-1 text-gray-500 hover:text-rose-400 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => docInputRef.current?.click()}
                    className="w-full border border-dashed border-white/12 hover:border-violet-500/40 rounded-xl p-5 flex flex-col items-center gap-2 text-gray-500 hover:text-violet-400 transition-all group"
                  >
                    <FileText className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-medium">Click to upload a document</span>
                    <span className="text-[11px] text-gray-600">PDF, DOC, DOCX, TXT · up to 10 MB</span>
                  </button>
                )}
                <input
                  ref={docInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  className="hidden"
                  onChange={(e) => setRefDoc(e.target.files?.[0] ?? null)}
                />
              </div>

              {/* Generate button */}
              <button
                onClick={handleGenerate}
                disabled={!description.trim() || isGenerating}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed bg-linear-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white shadow-lg shadow-violet-900/30 hover:shadow-violet-900/50"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generating video…
                  </>
                ) : (
                  <>
                    <Video className="w-4 h-4" />
                    Generate Video
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right — History + How to (2 cols) */}
          <div className="lg:col-span-2 space-y-4">

            {/* Video History */}
            <motion.div {...fadeUp(0.1)} className="glass-dark border border-white/8 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-500" />
                  Video History
                </h2>
                {history.length > 0 && (
                  <span className="text-xs text-gray-500">{history.length} videos</span>
                )}
              </div>

              {history.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-white/4 border border-white/8 flex items-center justify-center mb-4">
                    <Play className="w-7 h-7 text-gray-600" />
                  </div>
                  <p className="text-sm font-semibold text-gray-400 mb-1">No videos yet</p>
                  <p className="text-xs text-gray-600">Generated videos will appear here</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {history.map((v) => (
                    <div key={v.id} className="flex items-start gap-3 p-3 bg-white/3 rounded-xl border border-white/6 hover:border-violet-500/20 transition-all group">
                      <div className="w-10 h-10 rounded-lg bg-violet-500/15 flex items-center justify-center shrink-0">
                        <Play className="w-4 h-4 text-violet-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-white truncate">{v.prompt}</p>
                        <p className="text-[10px] text-gray-600 mt-0.5">{v.createdAt} · {v.duration}</p>
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-gray-500 hover:text-white hover:bg-white/8 rounded-lg transition-all">
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1.5 text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* How to use */}
            <motion.div {...fadeUp(0.15)} className="glass-dark border border-white/8 rounded-2xl p-6">
              <h2 className="text-base font-bold text-white mb-5">How to Use</h2>
              <div className="space-y-4">
                {steps.map((step) => (
                  <div key={step.n} className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-linear-to-br from-violet-500 to-purple-600 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-extrabold text-white">
                      {step.n}
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed">{step.text}</p>
                  </div>
                ))}
              </div>

              {/* Info callout */}
              <div className="mt-5 p-3.5 rounded-xl bg-violet-500/8 border border-violet-500/20">
                <p className="text-xs text-violet-300 leading-relaxed">
                  <span className="font-bold">Pro tip:</span> Upload a legal document along with your description for more accurate and contextually relevant visualizations.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
