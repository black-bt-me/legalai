"use client";

import { motion } from 'framer-motion';
import { Users, ShoppingCart, DollarSign, Code, FileText, Image as ImageIcon, Type, BarChart3, LineChart } from 'lucide-react';

const fadeUpProps = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: "easeOut" as const },
});

// SVG line chart helper
function buildPath(values: number[], width: number, height: number, max: number) {
  if (values.length === 0) return '';
  const stepX = width / (values.length - 1);
  return values
    .map((v, i) => {
      const x = i * stepX;
      const y = height - (v / max) * height;
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

export default function AdminDemoPage() {
  // Admin stats
  const stats = [
    { label: 'Users (Last 30 Days)', value: '0', trend: '-100%', icon: Users, accent: 'from-blue-500 to-cyan-500', textColor: 'text-red-400' },
    { label: 'Subscriptions (Last 30 Days)', value: '0', trend: '0%', icon: ShoppingCart, accent: 'from-amber-500 to-orange-500', textColor: 'text-gray-400' },
    { label: 'Total Income (Last 30 Days)', value: '$0', trend: '0%', icon: DollarSign, accent: 'from-emerald-500 to-teal-500', textColor: 'text-gray-400' },
    { label: 'Generated Codes (Last 30 Days)', value: '0', trend: '0%', icon: Code, accent: 'from-violet-500 to-purple-500', textColor: 'text-gray-400' },
    { label: 'Generated Documents (Last 30 Days)', value: '0', trend: '0%', icon: FileText, accent: 'from-pink-500 to-rose-500', textColor: 'text-gray-400' },
    { label: 'Generated Images (Last 30 Days)', value: '0', trend: '0%', icon: ImageIcon, accent: 'from-cyan-500 to-blue-500', textColor: 'text-gray-400' },
    { label: 'Generated Words (Last 30 Days)', value: '0', trend: '0%', icon: Type, accent: 'from-orange-500 to-yellow-500', textColor: 'text-gray-400' },
    { label: 'Transactions (Last 30 Days)', value: '0', trend: '0%', icon: DollarSign, accent: 'from-indigo-500 to-purple-500', textColor: 'text-gray-400' },
    { label: 'Total Chat Generated (Last 30 Days)', value: '0', trend: '0%', icon: Type, accent: 'from-yellow-500 to-amber-500', textColor: 'text-gray-400' },
  ];

  // Chart data - simulated
  const totalNewUsersData = [4.0, 2.0, 1.0];
  const salesPerDayData = Array(31).fill(0);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Header with branding */}
      <div className="border-b border-white/8 bg-[#0d0d14]/50 backdrop-blur">
        <div className="p-6 flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-linear-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-black" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white">Legal<span className="text-amber-400">AI</span></h1>
              <p className="text-xs text-gray-500">Admin Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10">
            <span className="text-xs text-gray-400">Dashboard Option</span>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="p-6 space-y-6 max-w-7xl mx-auto">

        {/* Header */}
        <motion.div {...fadeUpProps(0)}>
          <div>
            <h2 className="text-3xl font-extrabold text-white">Admin Dashboard</h2>
            <p className="text-gray-400 text-sm mt-1">Overview of platform metrics and statistics</p>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              {...fadeUpProps(0.05 + i * 0.04)}
              className="relative glass-dark border border-white/8 rounded-xl p-5 hover:border-amber-500/25 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg bg-linear-to-br ${stat.accent} flex items-center justify-center shadow-lg`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className={`text-2xl font-extrabold ${stat.textColor} mb-1 tracking-tight`}>{stat.value}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* Total New Users Chart */}
          <motion.div
            {...fadeUpProps(0.4)}
            className="glass-dark border border-white/8 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-white">Total New Users</h3>
                <p className="text-xs text-gray-500 mt-0.5">Last 30 days</p>
              </div>
              <BarChart3 className="w-5 h-5 text-amber-400" />
            </div>

            {/* Bar Chart */}
            <div className="h-64 flex items-end justify-around gap-8 px-4 py-8 bg-white/2 rounded-lg">
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full bg-gradient-to-t from-amber-500 to-amber-400 rounded-t-md" style={{ height: '60%' }}></div>
                <span className="text-xs text-gray-400">January</span>
              </div>
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full bg-gradient-to-t from-amber-500 to-amber-400 rounded-t-md" style={{ height: '30%' }}></div>
                <span className="text-xs text-gray-400">February</span>
              </div>
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full bg-gradient-to-t from-amber-500 to-amber-400 rounded-t-md" style={{ height: '15%' }}></div>
                <span className="text-xs text-gray-400">April</span>
              </div>
            </div>

            {/* Legend */}
            <div className="mt-6 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <span className="text-xs text-gray-400">Total New Registered Users</span>
            </div>
          </motion.div>

          {/* Sales Per Day Chart */}
          <motion.div
            {...fadeUpProps(0.45)}
            className="glass-dark border border-white/8 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-white">Sales Per Day</h3>
                <p className="text-xs text-gray-500 mt-0.5">Last 30 days</p>
              </div>
              <LineChart className="w-5 h-5 text-blue-400" />
            </div>

            {/* Line Chart */}
            <div className="relative w-full h-64">
              <svg
                viewBox="0 0 600 240"
                preserveAspectRatio="none"
                className="w-full h-full"
              >
                {/* Grid lines */}
                {[0, 1, 2, 3, 4].map((g) => (
                  <line
                    key={g}
                    x1="0"
                    x2="600"
                    y1={g * 60}
                    y2={g * 60}
                    stroke="rgba(255,255,255,0.05)"
                    strokeDasharray="2 4"
                  />
                ))}

                {/* Multi-month series */}
                {[
                  { data: salesPerDayData, color: '#a855f7', label: 'Apr 2026' },
                  { data: salesPerDayData.map(v => v * 0.8), color: '#06b6d4', label: 'May 2026' },
                  { data: salesPerDayData.map(v => v * 0.6), color: '#eab308', label: 'Jun 2026' },
                ].map((series, idx) => {
                  const path = buildPath(series.data, 600, 240, 1);
                  return (
                    <g key={idx}>
                      <path
                        d={path}
                        fill="none"
                        stroke={series.color}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity="0.8"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Legend */}
            <div className="mt-6 flex flex-wrap gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                <span className="text-gray-400">Apr 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
                <span className="text-gray-400">May 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <span className="text-gray-400">Jun 2026</span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      {/* CSS for glass effect */}
      <style jsx>{`
        .glass-dark {
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(10px);
        }
        .bg-linear-to-br {
          background: linear-gradient(135deg, var(--tw-gradient-stops));
        }
        .bg-linear-to-t {
          background: linear-gradient(to top, var(--tw-gradient-stops));
        }
        .bg-white\\/2 {
          background-color: rgba(255, 255, 255, 0.02);
        }
      `}</style>
    </div>
  );
}
