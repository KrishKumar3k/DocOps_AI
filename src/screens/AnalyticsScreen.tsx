import React from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  ShieldCheck,
  Download,
  Calendar,
  AlertTriangle,
  Clock,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';

const READINESS_TREND = [
  { week: 'W1 (Jul 15)', score: 42, reqs: 18 },
  { week: 'W2 (Jul 22)', score: 54, reqs: 24 },
  { week: 'W3 (Jul 29)', score: 61, reqs: 31 },
  { week: 'W4 (Aug 05)', score: 68, reqs: 38 },
  { week: 'W5 (Aug 12)', score: 74, reqs: 44 },
  { week: 'W6 (Today)', score: 82, reqs: 47 },
];

const RISK_BY_CATEGORY = [
  { name: 'Financial Penalty', count: 4, fill: '#EF4444' },
  { name: 'Timeline Discrepancy', count: 3, fill: '#F59E0B' },
  { name: 'Legal Liability', count: 3, fill: '#6366F1' },
  { name: 'Regulatory / ISO', count: 1, fill: '#10B981' },
  { name: 'Scope Ambiguity', count: 2, fill: '#64748B' },
];

const REQUIREMENT_STATUS_DATA = [
  { name: 'Satisfied', value: 38, color: '#10B981' },
  { name: 'Needs Review', value: 12, color: '#F59E0B' },
  { name: 'Evidence Missing', value: 8, color: '#EF4444' },
];

export const AnalyticsScreen: React.FC = () => {
  const { overallReadinessScore, stats, setIsExportModalOpen } = useDocOps();

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Intelligence & SLA Analytics
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time compliance readiness velocity, risk distributions, and document intelligence metrics.
          </p>
        </div>

        <button
          onClick={() => setIsExportModalOpen(true)}
          className="inline-flex items-center space-x-1.5 px-3.5 py-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-medium transition-colors shadow-2xs"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Analytics Report</span>
        </button>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Readiness Velocity
          </span>
          <div className="text-3xl font-bold text-slate-900">+40%</div>
          <p className="text-[10px] text-emerald-600 font-medium">Over last 6 weeks of indexing</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Evidence Coverage Ratio
          </span>
          <div className="text-3xl font-bold text-slate-900">
            {Math.round((stats.satisfiedReqs / (stats.totalReqs || 1)) * 100)}%
          </div>
          <p className="text-[10px] text-slate-500">{stats.satisfiedReqs} verified of {stats.totalReqs} requirements</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Mean Time to Resolve Gap
          </span>
          <div className="text-3xl font-bold text-slate-900">1.8 Days</div>
          <p className="text-[10px] text-emerald-600 font-medium">32% faster than industry benchmark</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            OCR & LLM Accuracy SLA
          </span>
          <div className="text-3xl font-bold text-slate-900">99.4%</div>
          <p className="text-[10px] text-slate-500">Zero hallucination verified</p>
        </div>
      </div>

      {/* Chart 1: Readiness Velocity Trend */}
      <div className="bg-white p-6 rounded-xl border border-slate-200/90 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Readiness Score Velocity Over Time</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Weekly progression from initial document ingestion to audit readiness.
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded border border-brand-100">
            Current: {overallReadinessScore}%
          </span>
        </div>

        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={READINESS_TREND} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#64748B' }} tickLine={false} axisLine={{ stroke: '#E2E8F0' }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748B' }} tickLine={false} axisLine={{ stroke: '#E2E8F0' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0F172A', borderRadius: '8px', border: 'none', color: '#fff', fontSize: '11px' }}
                itemStyle={{ color: '#60A5FA' }}
              />
              <Line
                type="monotone"
                dataKey="score"
                name="Readiness Score %"
                stroke="#005BC4"
                strokeWidth={3}
                dot={{ fill: '#005BC4', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom 2 Charts: Risk Breakdown & Requirement Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk by Category */}
        <div className="bg-white p-6 rounded-xl border border-slate-200/90 shadow-2xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Risk Distribution by Domain</h3>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={RISK_BY_CATEGORY} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748B' }} tickLine={false} axisLine={{ stroke: '#E2E8F0' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748B' }} tickLine={false} axisLine={{ stroke: '#E2E8F0' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderRadius: '8px', border: 'none', color: '#fff', fontSize: '11px' }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {RISK_BY_CATEGORY.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Requirements Status Distribution */}
        <div className="bg-white p-6 rounded-xl border border-slate-200/90 shadow-2xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Requirements Breakdown</h3>
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={REQUIREMENT_STATUS_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {REQUIREMENT_STATUS_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderRadius: '8px', border: 'none', color: '#fff', fontSize: '11px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-6 text-xs pt-1 border-t border-slate-100">
            {REQUIREMENT_STATUS_DATA.map((item) => (
              <div key={item.name} className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                <span className="text-slate-700 font-medium">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
