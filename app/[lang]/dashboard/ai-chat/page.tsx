"use client";

import { useState, useRef, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Send, Bot, User, Loader2, Paperclip, X } from 'lucide-react';
import { apiClient } from '@/lib/api';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  files?: File[];
}

export default function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const t = useTranslations('Dashboard');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setAttachedFiles((prev) => [...prev, ...files]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeFile = (index: number) => {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!input.trim() && attachedFiles.length === 0) || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
      files: attachedFiles.length > 0 ? [...attachedFiles] : undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    const filesToSend = [...attachedFiles];
    setAttachedFiles([]);
    setIsLoading(true);

    // Create a placeholder assistant message for streaming
    const assistantMessageId = (Date.now() + 1).toString();
    setMessages((prev) => [
      ...prev,
      {
        id: assistantMessageId,
        role: 'assistant',
        content: '',
        timestamp: new Date(),
      },
    ]);

    try {
      if (filesToSend.length > 0) {
        await apiClient.sendChatMessageWithFiles(
          input,
          filesToSend,
          (chunk) => {
            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === assistantMessageId
                  ? { ...msg, content: msg.content + chunk }
                  : msg
              )
            );
          },
          (error) => {
            console.error('Streaming error:', error);
            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === assistantMessageId
                  ? { ...msg, content: t('chatError') }
                  : msg
              )
            );
          }
        );
      } else {
        await apiClient.sendChatMessage(
          input,
          (chunk) => {
            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === assistantMessageId
                  ? { ...msg, content: msg.content + chunk }
                  : msg
              )
            );
          },
          (error) => {
            console.error('Streaming error:', error);
            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === assistantMessageId
                  ? { ...msg, content: t('chatError') }
                  : msg
              )
            );
          }
        );
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId
            ? { ...msg, content: t('chatError') }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col h-screen bg-[#0a0a0f]">
        {/* Chat Header */}
        <div className="shrink-0 border-b border-white/8 px-6 py-4 bg-[#0d0d14]/80 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-amber-400 to-amber-600 flex items-center justify-center glow-amber-sm">
              <Bot className="w-5 h-5 text-black" />
            </div>
            <div>
              <h2 className="font-bold text-white text-base">{t('legalAI')}</h2>
              <p className="text-xs text-gray-500">{t('aiChatDescription')}</p>
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-gray-500">Online</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <div className="w-20 h-20 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center animate-float">
                <Bot className="w-10 h-10 text-amber-400" />
              </div>
              <div className="text-center">
                <h3 className="text-white font-bold text-lg mb-1">{t('startConversation')}</h3>
                <p className="text-gray-500 text-sm max-w-xs">Ask me anything about legal matters, contracts, or case analysis.</p>
              </div>
              <div className="flex flex-wrap gap-2 justify-center mt-2">
                {['Analyze a contract', 'Legal precedents', 'Draft a clause'].map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => setInput(prompt)}
                    className="px-4 py-2 rounded-xl glass border border-white/10 text-gray-300 text-sm hover:border-amber-500/40 hover:text-white transition-all"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'user' ? (
                  <div className="flex gap-3 max-w-[80%]">
                    <div className="bg-amber-500 text-black rounded-2xl rounded-tr-sm px-4 py-3 shadow-lg">
                      <p className="text-sm font-medium leading-relaxed">{message.content}</p>
                      {message.files && message.files.length > 0 && (
                        <div className="mt-2 space-y-1 border-t border-black/10 pt-2">
                          {message.files.map((file, index) => (
                            <div key={index} className="flex items-center gap-1.5 text-xs opacity-80">
                              <Paperclip className="w-3 h-3" />
                              {file.name}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0 self-end">
                      <User className="w-4 h-4 text-amber-400" />
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-3 max-w-[80%]">
                    <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 self-end">
                      <Bot className="w-4 h-4 text-gray-300" />
                    </div>
                    <div className="glass-dark border border-white/8 rounded-2xl rounded-tl-sm px-4 py-3 markdown-content max-w-none text-gray-200 text-sm leading-relaxed">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-gray-300" />
              </div>
              <div className="glass-dark border border-white/8 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Attached Files */}
        {attachedFiles.length > 0 && (
          <div className="shrink-0 border-t border-white/8 px-4 py-2 bg-[#0d0d14]">
            <div className="flex flex-wrap gap-2">
              {attachedFiles.map((file, index) => (
                <div key={index} className="flex items-center gap-2 glass border border-white/10 px-3 py-1.5 rounded-full text-sm text-gray-300">
                  <Paperclip className="w-3.5 h-3.5 text-amber-400" />
                  <span className="truncate max-w-[180px] text-xs">{file.name}</span>
                  <button onClick={() => removeFile(index)} className="text-gray-500 hover:text-white transition-colors ml-1">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="shrink-0 border-t border-white/8 p-4 bg-[#0d0d14]">
          <form onSubmit={handleSubmit} className="flex gap-3 items-end">
            <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" multiple accept="image/*,.pdf,.doc,.docx,.txt" />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-3 glass border border-white/10 rounded-xl text-gray-400 hover:text-amber-400 hover:border-amber-500/40 transition-all shrink-0"
              disabled={isLoading}
            >
              <Paperclip className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('typeMessage')}
              className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all text-sm"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || (!input.trim() && attachedFiles.length === 0)}
              className="p-3 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-black rounded-xl transition-all glow-amber-sm hover:scale-[1.03] shrink-0"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}