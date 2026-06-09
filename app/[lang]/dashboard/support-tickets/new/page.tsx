"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { motion } from "framer-motion";
import { ArrowLeft, Upload, ChevronDown } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: "easeOut" as const },
});

export default function NewTicketPage() {
  const router = useRouter();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState("High");
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPriorityMenu, setShowPriorityMenu] = useState(false);
  
  const priorityRef = useRef<HTMLDivElement>(null);

  const priorities = ["Low", "Medium", "High"];
  const supportedFormats = ["jpg", "jpeg", "png", "gif", "doc", "docx", "pdf"];

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (priorityRef.current && !priorityRef.current.contains(event.target as Node)) {
        setShowPriorityMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    handleFiles(files);
  };

  const handleFiles = (files: File[]) => {
    const validFiles = files.filter((file) => {
      const ext = file.name.split(".").pop()?.toLowerCase() || "";
      return supportedFormats.includes(ext);
    });
    setUploadedFiles((prev) => [...prev, ...validFiles]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: Add API call to create ticket
      await new Promise((resolve) => setTimeout(resolve, 1000));
      router.push("/en/dashboard/support-tickets");
    } catch (error) {
      console.error("Error creating ticket:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#0f0a1a] to-[#0a0a0f]">
        {/* Back Button */}
        <motion.button
          {...fadeUp(0)}
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-200 mb-6"
        >
          <ArrowLeft size={18} />
          Back
        </motion.button>

        {/* Form Container */}
        <motion.div {...fadeUp(0.1)} className="max-w-2xl">
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-white/0" />
            <div className="relative bg-gradient-to-b from-white/[0.03] to-white/0 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden p-8">
              {/* Title */}
              <h1 className="text-3xl font-bold text-white mb-2">Legalia Support</h1>
              <p className="text-gray-400 text-sm mb-8">
                Please fill in the form below with precise information. Our dedicated support team will get in touch with you soon.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Studio"
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all duration-200"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write in details about the problem you are facing..."
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all duration-200 resize-none"
                  />
                </div>

                {/* Priority */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Priority
                  </label>
                  <div className="relative w-full" ref={priorityRef}>
                    <button
                      onClick={() => setShowPriorityMenu(!showPriorityMenu)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-gray-300 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all duration-200 flex items-center justify-between hover:bg-white/10"
                    >
                      {priority}
                      <ChevronDown size={16} className={`transition-transform duration-200 ${showPriorityMenu ? 'rotate-180' : ''}`} />
                    </button>
                    {showPriorityMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-full left-0 right-0 mt-2 bg-gray-900 border border-white/10 rounded-lg shadow-xl z-10 overflow-hidden"
                      >
                        {priorities.map((p) => (
                          <button
                            key={p}
                            onClick={() => {
                              setPriority(p);
                              setShowPriorityMenu(false);
                            }}
                            className={`w-full px-4 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
                              priority === p
                                ? "bg-violet-500/20 text-violet-300"
                                : "text-gray-300 hover:bg-white/5"
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* File Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Image Sample
                  </label>
                  <div
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
                      isDragActive
                        ? "border-violet-500 bg-violet-500/10"
                        : "border-white/20 hover:border-white/30"
                    }`}
                  >
                    <input
                      type="file"
                      id="file-input"
                      onChange={handleFileInput}
                      multiple
                      accept={supportedFormats.map((f) => `.${f}`).join(",")}
                      className="hidden"
                    />
                    <label
                      htmlFor="file-input"
                      className="cursor-pointer flex flex-col items-center gap-2"
                    >
                      <Upload size={24} className="text-gray-400" />
                      <span className="text-sm font-medium text-gray-300">
                        Click or drag a file here
                      </span>
                    </label>
                  </div>

                  {/* File List */}
                  {uploadedFiles.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {uploadedFiles.map((file, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-lg"
                        >
                          <span className="text-sm text-gray-300">{file.name}</span>
                          <button
                            type="button"
                            onClick={() => removeFile(idx)}
                            className="text-xs text-red-400 hover:text-red-300 transition-colors"
                          >
                            Remove
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-gray-500 mt-2">
                    <span className="font-medium">Note:</span> Supported files are jpg, jpeg, png, gif, doc, docx, pdf
                  </p>
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting || !subject || !message}
                  className="w-full py-3 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 text-white rounded-lg font-semibold transition-all duration-200 shadow-lg shadow-violet-500/20"
                >
                  {isSubmitting ? "Creating Ticket..." : "Create Ticket"}
                </motion.button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
