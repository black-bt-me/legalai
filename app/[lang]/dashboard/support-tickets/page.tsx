"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { DashboardPageHeader, DashboardPageShell } from "@/components/dashboard/DashboardPageHeader";
import { motion } from "framer-motion";
import {
  Plus, Eye, AlertCircle, CheckCircle, Clock,
  ChevronDown, Search as SearchIcon, Trash2, MessageSquare,
} from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: "easeOut" as const },
});

interface SupportTicket {
  id: string;
  name: string;
  priority: "Low" | "Medium" | "High";
  lastReply: string;
  status: "Not Started" | "In Progress" | "Testing" | "Complete" | "On Hold" | "Open" | "Answered";
  messages: number;
  createdAt: string;
}

const mockTickets: SupportTicket[] = [];

const priorityColors = {
  Low: "text-blue-400 bg-blue-500/10 border-blue-500/30",
  Medium: "text-amber-400 bg-amber-500/10 border-amber-500/30",
  High: "text-orange-400 bg-orange-500/10 border-orange-500/30",
};

const statusColors: { [key: string]: string } = {
  "Not Started": "text-gray-400 bg-gray-500/10 border-gray-500/30",
  "In Progress": "text-violet-400 bg-violet-500/10 border-violet-500/30",
  "Testing": "text-sky-400 bg-sky-500/10 border-sky-500/30",
  "Complete": "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
  "On Hold": "text-amber-400 bg-amber-500/10 border-amber-500/30",
  "Open": "text-blue-400 bg-blue-500/10 border-blue-500/30",
  "Answered": "text-teal-400 bg-teal-500/10 border-teal-500/30",
};

const statusIcons: { [key: string]: any } = {
  "Not Started": Clock,
  "In Progress": Clock,
  "Testing": CheckCircle,
  "Complete": CheckCircle,
  "On Hold": AlertCircle,
  "Open": CheckCircle,
  "Answered": CheckCircle,
};

export default function SupportTicketsPage() {
  const [tickets, setTickets] = useState<SupportTicket[]>(mockTickets);
  const [priorityFilter, setPriorityFilter] = useState<string>("All Priority");
  const [statusFilter, setStatusFilter] = useState<string>("All Status");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showPriorityMenu, setShowPriorityMenu] = useState(false);
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  
  const priorityRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const priorities = ["All Priority", "Low", "Medium", "High"];
  const statuses = ["All Status", "Not Started", "In Progress", "Testing", "Complete", "On Hold", "Open", "Answered"];

  // Close menus when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (priorityRef.current && !priorityRef.current.contains(event.target as Node)) {
        setShowPriorityMenu(false);
      }
      if (statusRef.current && !statusRef.current.contains(event.target as Node)) {
        setShowStatusMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredTickets = tickets.filter((ticket) => {
    const matchesPriority = priorityFilter === "All Priority" || ticket.priority === priorityFilter;
    const matchesStatus = statusFilter === "All Status" || ticket.status === statusFilter;
    const matchesSearch =
      ticket.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPriority && matchesStatus && matchesSearch;
  });

  const deleteTicket = (id: string) => {
    setTickets(tickets.filter((ticket) => ticket.id !== id));
  };

  return (
    <DashboardLayout>
      <DashboardPageShell
        header={<DashboardPageHeader title="Support Tickets" />}
      >
        <div className="px-4 sm:px-6 py-6">
        <motion.div {...fadeUp(0)} className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-gray-400 text-sm">
            Manage and track all your support requests
          </p>
          <Link href="./support-tickets/new">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white rounded-lg font-semibold text-sm transition-all duration-200 shadow-lg shadow-violet-500/20 whitespace-nowrap w-fit"
            >
              <Plus size={18} />
              New Ticket
            </motion.button>
          </Link>
        </motion.div>

        {/* Filters & Search */}
        <motion.div {...fadeUp(0.1)} className="mb-8 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          {/* Priority Filter */}
          <div className="relative w-full sm:w-48" ref={priorityRef}>
            <button
              onClick={() => {
                setShowPriorityMenu(!showPriorityMenu);
                setShowStatusMenu(false);
              }}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-gray-300 font-medium text-sm flex items-center justify-between hover:bg-white/10 transition-colors duration-200"
            >
              {priorityFilter}
              <ChevronDown size={16} className={`transition-transform duration-200 ${showPriorityMenu ? 'rotate-180' : ''}`} />
            </button>
            {showPriorityMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full left-0 right-0 mt-2 bg-gray-900 border border-white/10 rounded-lg shadow-xl z-10 overflow-hidden"
              >
                {priorities.map((priority) => (
                  <button
                    key={priority}
                    onClick={() => {
                      setPriorityFilter(priority);
                      setShowPriorityMenu(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
                      priorityFilter === priority
                        ? "bg-violet-500/20 text-violet-300"
                        : "text-gray-300 hover:bg-white/5"
                    }`}
                  >
                    {priority}
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* Status Filter */}
          <div className="relative w-full sm:w-48" ref={statusRef}>
            <button
              onClick={() => {
                setShowStatusMenu(!showStatusMenu);
                setShowPriorityMenu(false);
              }}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-gray-300 font-medium text-sm flex items-center justify-between hover:bg-white/10 transition-colors duration-200"
            >
              {statusFilter}
              <ChevronDown size={16} className={`transition-transform duration-200 ${showStatusMenu ? 'rotate-180' : ''}`} />
            </button>
            {showStatusMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full left-0 right-0 mt-2 bg-gray-900 border border-white/10 rounded-lg shadow-xl z-10 overflow-hidden"
              >
                {statuses.map((status) => (
                  <button
                    key={status}
                    onClick={() => {
                      setStatusFilter(status);
                      setShowStatusMenu(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
                      statusFilter === status
                        ? "bg-violet-500/20 text-violet-300"
                        : "text-gray-300 hover:bg-white/5"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* Search Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-2.5 bg-violet-500 hover:bg-violet-600 text-white rounded-lg font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2"
          >
            <SearchIcon size={16} />
            Search
          </motion.button>
        </motion.div>

        {/* Content Area */}
        <motion.div {...fadeUp(0.2)}>
          {filteredTickets.length === 0 ? (
            // Empty State
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-white/0" />
              <div className="relative bg-gradient-to-b from-white/[0.03] to-white/0 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
                <div className="flex flex-col items-center justify-center py-16 px-6">
                  <div className="p-4 rounded-2xl bg-white/5 mb-6 border border-white/10">
                    <MessageSquare size={40} className="text-gray-400" />
                  </div>

                  <h2 className="text-xl font-semibold text-white mb-2">
                    No support tickets found
                  </h2>
                  <p className="text-gray-400 text-center text-sm max-w-sm mb-6">
                    You don't have any support tickets at the moment. Create a new ticket to get help from our support team.
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-3 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white rounded-xl font-semibold text-sm transition-all duration-200 shadow-lg shadow-violet-500/20 flex items-center gap-2"
                  >
                    <Plus size={18} />
                    Create New Ticket
                  </motion.button>
                </div>
              </div>
            </div>
          ) : (
            // Table View
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-white/0" />
              <div className="relative bg-gradient-to-b from-white/[0.03] to-white/0 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5">
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Priority</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Last Reply</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-center text-xs font-semibold text-gray-300 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTickets.map((ticket, idx) => {
                      const StatusIcon = statusIcons[ticket.status];
                      return (
                        <motion.tr
                          key={ticket.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="border-b border-white/5 hover:bg-white/5 transition-colors duration-200"
                        >
                          <td className="px-6 py-4">
                            <div>
                              <p className="text-sm font-medium text-white">{ticket.name}</p>
                              <p className="text-xs text-gray-500 mt-0.5">#{ticket.id}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-3 py-1 rounded-lg font-medium text-xs border ${priorityColors[ticket.priority]}`}>
                              {ticket.priority}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-sm text-gray-400">{ticket.lastReply}</span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <StatusIcon size={16} className={statusColors[ticket.status].split(' ')[0]} />
                              <span className={`inline-flex items-center px-3 py-1 rounded-lg font-medium text-xs border ${statusColors[ticket.status]}`}>
                                {ticket.status}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
                                title="View Ticket"
                              >
                                <Eye size={16} className="text-gray-400 hover:text-white" />
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
                                title="Delete Ticket"
                                onClick={() => deleteTicket(ticket.id)}
                              >
                                <Trash2 size={16} className="text-gray-400 hover:text-red-400" />
                              </motion.button>
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </motion.div>
        </div>
      </DashboardPageShell>
    </DashboardLayout>
  );
}
