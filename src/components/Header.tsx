import React from 'react';
import {
  Search,
  Bell,
  Plus,
  Upload,
  Download,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';
import { ScreenType } from '../types';

const SCREEN_TITLES: Record<ScreenType, { title: string; subtitle: string }> = {
  overview: { title: 'Executive Overview', subtitle: 'Real-time document readiness, critical attention items, and risk metrics' },
  documents: { title: 'Document Intelligence Vault', subtitle: 'Manage, ingest, and index contracts, tenders, policies, and SOPs' },
  analysis: { title: 'Deep Document Analysis', subtitle: 'AI clause extraction, readiness score, and requirement gap audit' },
  requirements: { title: 'Requirements & Compliance Matrix', subtitle: 'Grounded requirements matched against verified evidence' },
  risks: { title: 'Risks & Conflict Engine', subtitle: 'Automated discrepancy detection and contract clause conflicts' },
  evidence: { title: 'Evidence & Credentials Repository', subtitle: 'Audit-ready certificates, financial audits, and security dossiers' },
  actions: { title: 'Action Items & Resolution', subtitle: 'Track and resolve requirement gaps and risk mitigations' },
  workflows: { title: 'Workflow Automation Pipelines', subtitle: 'Multi-stage AI ingestion, approval gates, and compliance rules' },
  ask: { title: 'Ask DocOps (Evidence-Grounded AI)', subtitle: 'Natural language queries with verified page citations' },
  analytics: { title: 'Intelligence & Compliance Analytics', subtitle: 'Readiness velocity, risk breakdown, and SLA audit metrics' },
  settings: { title: 'Workspace Settings & Security', subtitle: 'Model confidence thresholds, notification triggers, and RBAC' },
};

export const Header: React.FC = () => {
  const {
    currentScreen,
    setCurrentScreen,
    notifications,
    setIsNotificationsDrawerOpen,
    setIsGlobalSearchOpen,
    setIsUploadModalOpen,
    setIsNewActionModalOpen,
    setIsExportModalOpen,
    overallReadinessScore,
  } = useDocOps();

  const unreadNotifs = notifications.filter((n) => !n.read).length;
  const screenMeta = SCREEN_TITLES[currentScreen] || { title: 'DocOps AI', subtitle: '' };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Left: Breadcrumbs & Titles */}
      <div className="flex items-center space-x-3 min-w-0">
        <div className="flex items-center text-xs font-medium text-slate-500 space-x-1.5 hidden sm:flex">
          <span
            onClick={() => setCurrentScreen('overview')}
            className="hover:text-slate-900 cursor-pointer transition-colors"
          >
            Workspace
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900 font-semibold">{screenMeta.title}</span>
        </div>
        <div className="sm:hidden text-sm font-semibold text-slate-900 truncate">
          {screenMeta.title}
        </div>
      </div>

      {/* Center: Global Search Trigger */}
      <div className="flex-1 max-w-md mx-4 hidden md:block">
        <button
          onClick={() => setIsGlobalSearchOpen(true)}
          className="w-full flex items-center justify-between px-3.5 py-1.5 bg-slate-100/80 hover:bg-slate-100 text-slate-500 hover:text-slate-700 rounded-lg text-xs border border-slate-200/80 transition-all shadow-sm group"
        >
          <div className="flex items-center space-x-2">
            <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600" />
            <span>Search documents, clauses, actions, risks...</span>
          </div>
          <kbd className="px-1.5 py-0.5 text-[10px] font-mono font-medium text-slate-400 bg-white rounded border border-slate-200 shadow-2xs">
            Ctrl + K
          </kbd>
        </button>
      </div>

      {/* Right: Actions & Tools */}
      <div className="flex items-center space-x-2.5">
        {/* Global Readiness Badge */}
        <div className="hidden lg:flex items-center space-x-2 px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs">
          <ShieldCheck className="w-4 h-4 text-brand-600" />
          <span className="text-slate-500 font-medium">Readiness:</span>
          <span className="font-semibold text-slate-900">{overallReadinessScore}%</span>
        </div>

        {/* Export Report CTA */}
        <button
          onClick={() => setIsExportModalOpen(true)}
          className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 hover:text-slate-900 rounded-lg text-xs font-medium transition-colors shadow-2xs"
          title="Export Executive Compliance Summary"
        >
          <Download className="w-3.5 h-3.5 text-slate-500" />
          <span>Export</span>
        </button>

        {/* Upload Doc CTA */}
        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="inline-flex items-center space-x-1.5 px-3 py-1.5 border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 hover:text-slate-900 rounded-lg text-xs font-medium transition-colors shadow-2xs"
          title="Upload New Document"
        >
          <Upload className="w-3.5 h-3.5 text-slate-500" />
          <span className="hidden md:inline">Upload</span>
        </button>

        {/* New Action CTA */}
        <button
          onClick={() => setIsNewActionModalOpen(true)}
          className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-medium transition-colors shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Action</span>
        </button>

        {/* Notification Bell */}
        <button
          onClick={() => setIsNotificationsDrawerOpen(true)}
          className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadNotifs > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center rounded-full ring-2 ring-white">
              {unreadNotifs}
            </span>
          )}
        </button>

        {/* User Profile */}
        <div className="flex items-center pl-2 border-l border-slate-200 space-x-2">
          <div className="w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-semibold flex items-center justify-center shadow-2xs">
            KS
          </div>
          <div className="hidden xl:block text-left">
            <div className="text-xs font-semibold text-slate-800 leading-tight">Krish Sharma</div>
            <div className="text-[10px] text-slate-400 leading-tight">Procurement Lead</div>
          </div>
        </div>
      </div>
    </header>
  );
};
