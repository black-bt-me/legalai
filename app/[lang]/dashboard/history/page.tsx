"use client";

import { useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { DashboardPageHeader, DashboardPageShell } from "@/components/dashboard/DashboardPageHeader";
import {
  FileText, BookOpen, Code2, Mic, Music, Mic2,
  Star, Download, Trash2, Eye, FolderOpen,
} from "lucide-react";

type TabId = "document" | "article" | "code" | "speech" | "voiceover" | "voice";

interface TabConfig {
  id: TabId;
  label: string;
  icon: React.ElementType;
  columns: string[];
  actionLabel?: string;
  showBookmarks?: boolean;
  emptyTitle: string;
  emptyDesc: string;
  emptyBtn: string;
  emptySimple?: boolean;
}

interface DocumentItem {
  id: string;
  name: string;
  useCase: string;
  provider: string;
  words: number;
  date: string;
}

interface CodeItem {
  id: string;
  name: string;
  language: string;
  provider: string;
  model: string;
  level: string;
  time: string;
}

interface SpeechItem {
  id: string;
  name: string;
  audioFile: string;
  duration: string;
  date: string;
}

interface VoiceoverItem {
  id: string;
  prompt: string;
  provider: string;
  voice: string;
  time: string;
  characters: number;
}

interface VoiceCloneItem {
  id: string;
  picture: string;
  voice: string;
  provider: string;
  time: string;
}

const tabs: TabConfig[] = [
  {
    id: "document",
    label: "Document",
    icon: FileText,
    columns: ["Name", "Use Case", "Bookmark", "Provider", "Words", "Date", "Actions"],
    showBookmarks: true,
    emptyTitle: "No documents found",
    emptyDesc: "Looks like you did not create any documents yet. Use any of our use case templates to create a document.",
    emptyBtn: "Create a Document",
  },
  {
    id: "article",
    label: "Long Article",
    icon: BookOpen,
    columns: ["Name", "Use Case", "Bookmark", "Provider", "Words", "Date", "Actions"],
    actionLabel: "+ Generate Article",
    emptyTitle: "No article found",
    emptyDesc: "Looks like you did not generate any article yet.",
    emptyBtn: "Generate Article",
  },
  {
    id: "code",
    label: "Codes",
    icon: Code2,
    columns: ["Name", "Language", "Provider", "Model", "Level", "Time", "Actions"],
    actionLabel: "+ Get New Code",
    emptyTitle: "No code is available to be displayed.",
    emptyDesc: "",
    emptyBtn: "",
    emptySimple: true,
  },
  {
    id: "speech",
    label: "Speech To Text",
    icon: Mic,
    columns: ["Name", "Audio File", "Duration", "Date", "Actions"],
    actionLabel: "+ Generate Speech",
    emptyTitle: "No speech found",
    emptyDesc: "Looks like you did not generate any speeches yet.",
    emptyBtn: "Generate speech",
  },
  {
    id: "voiceover",
    label: "Voiceover",
    icon: Music,
    columns: ["Prompt", "Provider", "Voice", "Time", "Characters", "Actions"],
    actionLabel: "+ Generate Voice",
    emptyTitle: "No voice found",
    emptyDesc: "Looks like you did not generate any voices yet.",
    emptyBtn: "Generate Voice",
  },
  {
    id: "voice",
    label: "Voice Clone",
    icon: Mic2,
    columns: ["Picture", "Voice", "Provider", "Time", "Actions"],
    actionLabel: "+ Clone your Voice",
    emptyTitle: "No voice found",
    emptyDesc: "Looks like you did not clone any voices yet.",
    emptyBtn: "Clone your own Voice",
  },
];

const cardSurface = "glass-dark border border-white/8 rounded-2xl overflow-hidden";
const ctaPrimary =
  "px-6 py-2.5 bg-amber-500 text-black font-semibold text-sm rounded-lg hover:bg-amber-400 transition-colors";
const actionLinkClass =
  "text-sm text-gray-400 hover:text-amber-400 font-medium transition-colors whitespace-nowrap";
const actionBtnClass =
  "p-2 rounded-lg text-gray-400 hover:text-amber-400 hover:bg-white/10 transition-colors";

function ActionButtons({ onDelete }: { onDelete?: () => void }) {
  return (
    <div className="flex items-center justify-center gap-1">
      <button type="button" aria-label="View" className={actionBtnClass}>
        <Eye className="w-4 h-4" />
      </button>
      <button type="button" aria-label="Download" className={actionBtnClass}>
        <Download className="w-4 h-4" />
      </button>
      <button type="button" aria-label="Delete" className={actionBtnClass} onClick={onDelete}>
        <Trash2 className="w-4 h-4 hover:text-rose-400" />
      </button>
    </div>
  );
}

function EmptyState({
  tab,
  showBookmarksOnly,
}: {
  tab: TabConfig;
  showBookmarksOnly?: boolean;
}) {
  if (tab.emptySimple) {
    return (
      <p className="text-sm text-gray-500 py-12 text-center">{tab.emptyTitle}</p>
    );
  }

  const title = showBookmarksOnly ? "No bookmarks found" : tab.emptyTitle;
  const desc = showBookmarksOnly
    ? `Looks like you did not bookmark any ${tab.label.toLowerCase()} yet.`
    : tab.emptyDesc;

  return (
    <div className="flex flex-col items-center justify-center py-14 px-6">
      <div className="mb-5 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
        <FolderOpen className="w-10 h-10 text-amber-400" />
      </div>
      <h2 className="text-lg font-bold text-white mb-2">{title}</h2>
      {desc && (
        <p className="text-sm text-gray-400 text-center max-w-md mb-6 leading-relaxed">
          {desc}
        </p>
      )}
      {tab.emptyBtn && (
        <button type="button" className={ctaPrimary}>
          {tab.emptyBtn}
        </button>
      )}
    </div>
  );
}

export default function HistoryPage() {
  const [activeTab, setActiveTab] = useState<TabId>("document");
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [articles, setArticles] = useState<DocumentItem[]>([]);
  const [codes, setCodes] = useState<CodeItem[]>([]);
  const [speeches, setSpeeches] = useState<SpeechItem[]>([]);
  const [voiceovers, setVoiceovers] = useState<VoiceoverItem[]>([]);
  const [voiceClones, setVoiceClones] = useState<VoiceCloneItem[]>([]);
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());

  const tab = tabs.find((t) => t.id === activeTab)!;

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const getItems = (): unknown[] => {
    switch (activeTab) {
      case "document": return documents;
      case "article": return articles;
      case "code": return codes;
      case "speech": return speeches;
      case "voiceover": return voiceovers;
      case "voice": return voiceClones;
    }
  };

  const items = getItems();
  const filteredDocs =
    activeTab === "document" || activeTab === "article"
      ? (items as DocumentItem[]).filter((i) => !showBookmarksOnly || bookmarks.has(i.id))
      : items;
  const displayItems = activeTab === "document" || activeTab === "article" ? filteredDocs : items;
  const isEmpty = displayItems.length === 0;

  const renderRows = () => {
    switch (activeTab) {
      case "document":
      case "article":
        return (displayItems as DocumentItem[]).map((item) => (
          <tr key={item.id} className="border-b border-white/5 hover:bg-white/5">
            <td className="px-5 py-4 text-sm text-white font-medium">{item.name}</td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.useCase}</td>
            <td className="px-5 py-4 text-center">
              <button type="button" onClick={() => toggleBookmark(item.id)}>
                <Star className={`w-4 h-4 ${bookmarks.has(item.id) ? "text-amber-400 fill-amber-400" : "text-gray-600"}`} />
              </button>
            </td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.provider}</td>
            <td className="px-5 py-4 text-sm text-gray-400 text-right">{item.words.toLocaleString()}</td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.date}</td>
            <td className="px-5 py-4">
              <ActionButtons onDelete={() => activeTab === "document" ? setDocuments((d) => d.filter((x) => x.id !== item.id)) : setArticles((d) => d.filter((x) => x.id !== item.id))} />
            </td>
          </tr>
        ));
      case "code":
        return (displayItems as CodeItem[]).map((item) => (
          <tr key={item.id} className="border-b border-white/5 hover:bg-white/5">
            <td className="px-5 py-4 text-sm text-white font-medium">{item.name}</td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.language}</td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.provider}</td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.model}</td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.level}</td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.time}</td>
            <td className="px-5 py-4"><ActionButtons onDelete={() => setCodes((c) => c.filter((x) => x.id !== item.id))} /></td>
          </tr>
        ));
      case "speech":
        return (displayItems as SpeechItem[]).map((item) => (
          <tr key={item.id} className="border-b border-white/5 hover:bg-white/5">
            <td className="px-5 py-4 text-sm text-white font-medium">{item.name}</td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.audioFile}</td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.duration}</td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.date}</td>
            <td className="px-5 py-4"><ActionButtons onDelete={() => setSpeeches((s) => s.filter((x) => x.id !== item.id))} /></td>
          </tr>
        ));
      case "voiceover":
        return (displayItems as VoiceoverItem[]).map((item) => (
          <tr key={item.id} className="border-b border-white/5 hover:bg-white/5">
            <td className="px-5 py-4 text-sm text-white font-medium">{item.prompt}</td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.provider}</td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.voice}</td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.time}</td>
            <td className="px-5 py-4 text-sm text-gray-400 text-right">{item.characters.toLocaleString()}</td>
            <td className="px-5 py-4"><ActionButtons onDelete={() => setVoiceovers((v) => v.filter((x) => x.id !== item.id))} /></td>
          </tr>
        ));
      case "voice":
        return (displayItems as VoiceCloneItem[]).map((item) => (
          <tr key={item.id} className="border-b border-white/5 hover:bg-white/5">
            <td className="px-5 py-4">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-xs text-gray-400">
                {item.picture}
              </div>
            </td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.voice}</td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.provider}</td>
            <td className="px-5 py-4 text-sm text-gray-400">{item.time}</td>
            <td className="px-5 py-4"><ActionButtons onDelete={() => setVoiceClones((v) => v.filter((x) => x.id !== item.id))} /></td>
          </tr>
        ));
      default:
        return null;
    }
  };

  return (
    <DashboardLayout>
      <DashboardPageShell
        header={
          <DashboardPageHeader title="List of generated histories" />
        }
      >
        <div className="px-4 sm:px-6 py-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-white/8">
          <div className="flex gap-1 overflow-x-auto -mb-px">
            {tabs.map((t) => {
              const Icon = t.icon;
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(t.id);
                    setShowBookmarksOnly(false);
                  }}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                    isActive
                      ? "border-amber-500 text-amber-400"
                      : "border-transparent text-gray-400 hover:text-gray-200"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="pb-3 shrink-0">
            {tab.showBookmarks ? (
              <button
                type="button"
                onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                  showBookmarksOnly
                    ? "bg-amber-500/15 text-amber-400 border-amber-500/30"
                    : "bg-white/5 text-gray-300 border-white/10 hover:border-amber-500/30 hover:text-amber-400"
                }`}
              >
                <Star className="w-4 h-4" />
                Bookmarks
              </button>
            ) : tab.actionLabel ? (
              <button type="button" className={actionLinkClass}>
                {tab.actionLabel}
              </button>
            ) : null}
          </div>
        </div>

        <div className={`mt-6 ${cardSurface}`}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="bg-white/5 border-b border-white/8">
                  {tab.columns.map((col) => (
                    <th
                      key={col}
                      className={`px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider ${
                        col === "Actions" || col === "Bookmark"
                          ? "text-center"
                          : col === "Words" || col === "Characters"
                            ? "text-right"
                            : "text-left"
                      }`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {isEmpty ? (
                  <tr>
                    <td colSpan={tab.columns.length}>
                      <EmptyState tab={tab} showBookmarksOnly={showBookmarksOnly} />
                    </td>
                  </tr>
                ) : (
                  renderRows()
                )}
              </tbody>
            </table>
          </div>
        </div>
        </div>
      </DashboardPageShell>
    </DashboardLayout>
  );
}
