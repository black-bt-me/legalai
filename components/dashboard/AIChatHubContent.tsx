"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { DashboardPageHeader } from "./DashboardPageHeader";
import {
  Bot, Lock, Zap, Box, Globe, ChevronDown, Mic, Send, Plus,
  Loader2, User, Rocket, Menu, X, MessageSquare,
} from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: "easeOut" as const },
});

const models = ["GPT-4", "GPT-4o", "Claude 3.5", "DeepSeek", "Gemini Pro"];
const languages = ["Auto-detect", "English", "Spanish", "French", "Arabic"];

const featureCards = [
  {
    icon: Bot,
    title: "Multiple AI Models",
    desc: "Choose from GPT-4, Claude, DeepSeek, Llama, and other leading AI models",
    accent: "from-blue-500 to-cyan-500",
  },
  {
    icon: Lock,
    title: "Secure & Private",
    desc: "Your conversations are encrypted and protected",
    accent: "from-amber-500 to-orange-500",
  },
  {
    icon: Zap,
    title: "Smart Features",
    desc: "Model selection, language control, dark mode, chat history & more",
    accent: "from-violet-500 to-purple-500",
  },
];

const quickStartSteps = [
  "Select your preferred AI model and response language",
  "Type your question in the input below",
  "Get instant, helpful responses",
  "Save conversations for later reference",
];

const chatBtnClass =
  "p-3 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-amber-400 hover:border-amber-500/40 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-500/10 transition-all duration-200 shrink-0";

const dropdownTriggerClass =
  "flex items-center gap-2 px-4 py-2 bg-[#14141c] border border-white/15 rounded-xl text-sm text-gray-200 hover:border-amber-500/30 hover:-translate-y-0.5 transition-all duration-200";

const dropdownMenuClass =
  "absolute bottom-full left-0 mb-2 w-44 bg-[#14141c] border border-white/15 rounded-xl overflow-hidden shadow-2xl z-[100]";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: number;
}

function ChatHistoryPanel({
  onClose,
  onNewChat,
  sessions,
  onSelectSession,
}: {
  onClose: () => void;
  onNewChat: () => void;
  sessions: ChatSession[];
  onSelectSession: (session: ChatSession) => void;
}) {
  return (
    <aside
      className="w-[min(300px,32vw)] shrink-0 flex flex-col min-h-0 self-stretch border-l border-white/8 bg-[#0d0d14] glass-dark"
      role="complementary"
      aria-labelledby="chat-history-title"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/8 shrink-0">
        <h2 id="chat-history-title" className="font-bold text-base text-white">
          Chat History
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="w-9 h-9 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center transition-colors"
          aria-label="Close chat history"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <button
        type="button"
        onClick={onNewChat}
        className="flex items-center gap-3 mx-4 mt-4 px-4 py-3 text-gray-200 font-medium rounded-xl border border-white/10 hover:border-amber-500/30 hover:bg-white/5 transition-colors text-left w-[calc(100%-2rem)]"
      >
        <MessageSquare className="w-5 h-5 text-gray-400" />
        New Chat
      </button>

      <div className="flex-1 overflow-y-auto mt-4">
        {sessions.length === 0 ? (
          <p className="text-sm text-gray-500 text-center px-5 py-16">No previous chats</p>
        ) : (
          <ul className="py-2 px-2">
            {sessions.map((session) => (
              <li key={session.id}>
                <button
                  type="button"
                  onClick={() => onSelectSession(session)}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <p className="text-sm font-medium text-gray-200 truncate">{session.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {new Date(session.updatedAt).toLocaleDateString()}
                  </p>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}

function WelcomeScreen() {
  return (
    <motion.div {...fadeUp(0.1)} className="glass-dark border border-white/8 rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
          Welcome to <span className="gradient-text">AI Chat Hub</span>
        </h2>
        <p className="text-sm text-gray-400 max-w-lg mx-auto">
          Chat with multiple AI agents including GPT, Claude, DeepSeek, and more
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {featureCards.map((card, i) => (
          <motion.div
            key={card.title}
            {...fadeUp(0.15 + i * 0.05)}
            whileHover={{ y: -8, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="glass-dark border border-white/8 rounded-xl p-5 cursor-default hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-500/10 transition-colors duration-300 group"
          >
            <div
              className={`w-10 h-10 rounded-xl bg-linear-to-br ${card.accent} flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-transform duration-300`}
            >
              <card.icon className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-bold text-white text-sm mb-1.5 group-hover:text-amber-400 transition-colors duration-300">
              {card.title}
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed group-hover:text-gray-400 transition-colors duration-300">
              {card.desc}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        {...fadeUp(0.35)}
        className="glass-dark border border-white/8 rounded-xl p-6 mb-6"
      >
        <h3 className="text-center font-bold text-white mb-5 flex items-center justify-center gap-2">
          <Rocket className="w-5 h-5 text-amber-400" />
          Quick Start
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {quickStartSteps.map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <p className="text-sm text-gray-400 leading-relaxed pt-0.5">{step}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="text-center">
        <p className="text-sm text-gray-400 mb-3">Ready to start chatting?</p>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400">
          <span className="text-base">💬</span>
          Type your message below to begin
        </div>
      </div>
    </motion.div>
  );
}

export default function AIChatHubContent() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState(models[0]);
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const [modelOpen, setModelOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const modelDropdownRef = useRef<HTMLDivElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (!modelOpen && !langOpen) return;

    const closeDropdowns = () => {
      setModelOpen(false);
      setLangOpen(false);
    };

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        modelDropdownRef.current?.contains(target) ||
        langDropdownRef.current?.contains(target)
      ) {
        return;
      }
      closeDropdowns();
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [modelOpen, langOpen]);

  useEffect(() => {
    if (!historyOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setHistoryOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [historyOpen]);

  const saveSession = (msgs: Message[], sessionId?: string) => {
    if (msgs.length === 0) return;
    const firstUser = msgs.find((m) => m.role === "user");
    const title = firstUser?.content.slice(0, 40) || "New chat";
    const id = sessionId ?? activeSessionId ?? Date.now().toString();

    setChatSessions((prev) => {
      const existing = prev.find((s) => s.id === id);
      const updated: ChatSession = {
        id,
        title: title.length >= 40 ? `${title}…` : title,
        messages: msgs,
        updatedAt: Date.now(),
      };
      if (existing) {
        return prev.map((s) => (s.id === id ? updated : s));
      }
      return [updated, ...prev];
    });
    setActiveSessionId(id);
  };

  const handleNewChat = () => {
    if (messages.length > 0) {
      saveSession(messages);
    }
    setMessages([]);
    setActiveSessionId(null);
    setInput("");
    setHistoryOpen(false);
  };

  const handleSelectSession = (session: ChatSession) => {
    setMessages(session.messages);
    setActiveSessionId(session.id);
    setHistoryOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const sessionId = activeSessionId ?? `${Date.now()}`;
    if (!activeSessionId) setActiveSessionId(sessionId);

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    const assistantId = (Date.now() + 1).toString();
    setMessages((prev) => [
      ...prev,
      {
        id: assistantId,
        role: "assistant",
        content: "",
      },
    ]);

    await new Promise((r) => setTimeout(r, 1200));

    setMessages((prev) => {
      const next = prev.map((m) =>
        m.id === assistantId
          ? {
              ...m,
              content: `This is a simulated response from ${selectedModel} (${selectedLanguage}). Connect your API to enable real multi-model chat.`,
            }
          : m
      );
      saveSession(next, sessionId);
      return next;
    });
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Page header — fixed */}
      <DashboardPageHeader
        title="AI Chat Hub"
        leading={
          <button
            type="button"
            onClick={() => {
              setHistoryOpen((open) => !open);
              setModelOpen(false);
              setLangOpen(false);
            }}
            className={`p-2.5 rounded-lg border transition-colors shrink-0 ${
              historyOpen
                ? "border-amber-500/40 bg-amber-500/10 text-amber-400"
                : "border-white/10 text-gray-400 hover:text-white hover:bg-white/5"
            }`}
            aria-label={historyOpen ? "Close chat history" : "Open chat history"}
            aria-expanded={historyOpen}
          >
            <Menu className="w-5 h-5" />
          </button>
        }
      />

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <div className="flex flex-col flex-1 min-w-0 min-h-0">
          {/* Scrollable center content only */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-6 py-6">
        {messages.length === 0 ? (
          <WelcomeScreen />
        ) : (
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.map((msg) =>
              msg.role === "user" ? (
                <div key={msg.id} className="flex justify-end gap-3">
                  <div className="max-w-[85%] bg-amber-500 text-black rounded-2xl rounded-tr-sm px-4 py-3 text-sm font-medium">
                    {msg.content}
                  </div>
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0">
                    <User className="w-4 h-4 text-amber-400" />
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="flex justify-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-gray-300" />
                  </div>
                  <div className="max-w-[85%] glass-dark border border-white/8 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-gray-200 leading-relaxed">
                    {msg.content || (
                      <span className="flex gap-1">
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
                      </span>
                    )}
                  </div>
                </div>
              )
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Bottom chat bar — fixed */}
      <div className="relative z-50 shrink-0 border-t border-white/8 bg-[#0d0d14] px-4 sm:px-6 py-4">
        <div className="max-w-3xl mx-auto space-y-3">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {/* Model selector */}
            <div ref={modelDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setModelOpen((open) => !open);
                  setLangOpen(false);
                }}
                className={dropdownTriggerClass}
              >
                <Box className="w-4 h-4 text-amber-400" />
                {selectedModel}
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${modelOpen ? "rotate-180" : ""}`} />
              </button>
              {modelOpen && (
                <div className={dropdownMenuClass}>
                  {models.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setSelectedModel(m);
                        setModelOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                        selectedModel === m
                          ? "bg-amber-500/20 text-amber-400"
                          : "text-gray-200 hover:bg-[#1c1c26]"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Language selector */}
            <div ref={langDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setLangOpen((open) => !open);
                  setModelOpen(false);
                }}
                className={dropdownTriggerClass}
              >
                <Globe className="w-4 h-4 text-amber-400" />
                {selectedLanguage}
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${langOpen ? "rotate-180" : ""}`} />
              </button>
              {langOpen && (
                <div className={dropdownMenuClass}>
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => {
                        setSelectedLanguage(lang);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                        selectedLanguage === lang
                          ? "bg-amber-500/20 text-amber-400"
                          : "text-gray-200 hover:bg-[#1c1c26]"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-3">
            <button type="button" aria-label="Add attachment" className={chatBtnClass}>
              <Plus className="w-5 h-5" />
            </button>
            <button type="button" aria-label="Voice input" className={chatBtnClass}>
              <Mic className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything..."
              disabled={isLoading}
              className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all text-sm"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-3 bg-amber-500 hover:bg-amber-400 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-500/20 disabled:opacity-40 disabled:hover:translate-y-0 text-black rounded-xl transition-all duration-200 glow-amber-sm shrink-0"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </form>
        </div>
      </div>
        </div>

        {historyOpen && (
          <ChatHistoryPanel
            onClose={() => setHistoryOpen(false)}
            onNewChat={handleNewChat}
            sessions={chatSessions}
            onSelectSession={handleSelectSession}
          />
        )}
      </div>
    </div>
  );
}
