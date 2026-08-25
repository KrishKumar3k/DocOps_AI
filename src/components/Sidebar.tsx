import React from 'react';
import {
  LayoutDashboard,
  FileText,
  FileSearch,
  ListChecks,
  AlertTriangle,
  FolderCheck,
  CheckSquare,
  GitBranch,
  Bot,
  BarChart3,
  Settings,
  Shield,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';
import { ScreenType } from '../types';

export const Sidebar: React.FC = () => {
  const { currentScreen, setCurrentScreen, stats } = useDocOps();

  const mainNav: { id: ScreenType; label: string; icon: React.FC<{ className?: string }>; badge?: number; badgeColor?: string }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'documents', label: 'Documents', icon: FileText, badge: stats.totalDocs },
    { id: 'analysis', label: 'Analysis Deep Dive', icon: FileSearch },
    { id: 'requirements', label: 'Requirements', icon: ListChecks, badge: stats.missingEvidenceCount > 0 ? stats.missingEvidenceCount : undefined, badgeColor: 'bg-amber-100 text-amber-800' },
    { id: 'risks', label: 'Risks & Conflicts', icon: AlertTriangle, badge: stats.criticalRisks + stats.unresolvedConflicts, badgeColor: 'bg-rose-100 text-rose-800' },
    { id: 'actions', label: 'Actions', icon: CheckSquare, badge: stats.openActions, badgeColor: 'bg-brand-100 text-brand-800' },
    { id: 'workflows', label: 'Workflows', icon: GitBranch },
  ];

  const workspaceNav: { id: ScreenType; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'evidence', label: 'Evidence Vault', icon: FolderCheck },
    { id: 'ask', label: 'Ask DocOps AI', icon: Bot },
    { id: 'analytics', label: 'Analytics & SLA', icon: BarChart3 },
  ];

  const bottomNav: { id: ScreenType; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen select-none border-r border-slate-800 shrink-0 sticky top-0">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800/80">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white shadow-sm ring-1 ring-white/20">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-bold text-white tracking-tight flex items-center space-x-1.5">
              <span>DocOps AI</span>
              <span className="text-[10px] px-1.5 py-0.2 bg-brand-950 text-brand-300 rounded border border-brand-800 font-normal">v2.4</span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">From Documents → Actions</p>
          </div>
        </div>
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {/* Main Section */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
            Platform Intelligence
          </div>
          <nav className="space-y-0.5">
            {mainNav.map((item) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentScreen(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-sm font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : item.badgeColor || 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Workspace Section */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
            Workspace & Insights
          </div>
          <nav className="space-y-0.5">
            {workspaceNav.map((item) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentScreen(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-sm font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.id === 'ask' && (
                    <span className="flex items-center text-[9px] text-brand-300 bg-brand-950/80 px-1.5 py-0.5 rounded border border-brand-800/50">
                      <Sparkles className="w-2.5 h-2.5 mr-0.5 text-brand-400" /> AI
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Trust & Safety Callout */}
        <div className="px-3 py-3 mx-1 rounded-lg bg-slate-850 border border-slate-800 text-slate-300">
          <div className="flex items-center space-x-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-[11px] font-semibold text-slate-200">Grounded AI Verification</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-relaxed">
            All AI extractions are strictly tied to page citations. Uncertainty is flagged explicitly.
          </p>
        </div>
      </div>

      {/* Bottom Profile / Settings */}
      <div className="p-3 border-t border-slate-800 space-y-1">
        {bottomNav.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentScreen(item.id)}
              className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                isActive
                  ? 'bg-brand-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}

        <div className="pt-2 px-3 flex items-center justify-between text-[11px] text-slate-400">
          <span>Enterprise License</span>
          <span className="flex items-center space-x-1 text-slate-400 hover:text-slate-200 cursor-pointer">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Docs</span>
          </span>
        </div>
      </div>
    </aside>
  );
};
