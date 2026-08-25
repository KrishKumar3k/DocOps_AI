import React from 'react';
import {
  FileText,
  CheckSquare,
  AlertTriangle,
  GitPullRequest,
  ArrowUpRight,
  TrendingUp,
  ShieldCheck,
  Clock,
  ChevronRight,
  Sparkles,
  AlertCircle,
  Plus,
  Search,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';

export const OverviewScreen: React.FC = () => {
  const {
    documents,
    requirements,
    risks,
    conflicts,
    actions,
    stats,
    overallReadinessScore,
    setCurrentScreen,
    setSelectedDocumentId,
    openCitationModal,
    setIsUploadModalOpen,
    setIsNewActionModalOpen,
  } = useDocOps();

  // Progress breakdown for categories
  const technicalReqs = requirements.filter((r) => r.category === 'Technical' || r.category === 'Operational');
  const securityReqs = requirements.filter((r) => r.category === 'Security');
  const legalReqs = requirements.filter((r) => r.category === 'Legal');
  const financialReqs = requirements.filter((r) => r.category === 'Financial');

  const calcCatScore = (reqs: typeof requirements) => {
    if (reqs.length === 0) return 100;
    const satisfied = reqs.filter((r) => r.status === 'Satisfied').length;
    return Math.round((satisfied / reqs.length) * 100);
  };

  const techScore = calcCatScore(technicalReqs);
  const secScore = calcCatScore(securityReqs);
  const legalScore = calcCatScore(legalReqs);
  const finScore = calcCatScore(financialReqs);

  // Critical Attention Items
  const attentionItems = [
    ...risks.filter((r) => r.severity === 'Critical' && r.status === 'Open').map((r) => ({
      id: r.id,
      type: 'risk' as const,
      severity: 'Critical',
      title: r.title,
      doc: r.docTitle,
      page: r.sourcePage,
      desc: r.aiAssessment,
      actionText: 'Mitigate Risk',
      targetScreen: 'risks' as const,
    })),
    ...conflicts.filter((c) => c.status === 'Unresolved').map((c) => ({
      id: c.id,
      type: 'conflict' as const,
      severity: c.severity,
      title: c.title,
      doc: c.docA,
      page: c.sourceAPage,
      desc: c.aiAssessment,
      actionText: 'Resolve Conflict',
      targetScreen: 'risks' as const,
    })),
    ...requirements.filter((r) => r.status === 'Evidence Missing' && r.mandatory).map((r) => ({
      id: r.id,
      type: 'requirement' as const,
      severity: 'High',
      title: `Missing Evidence: ${r.title}`,
      doc: r.docTitle,
      page: r.sourcePage,
      desc: r.gapDescription || 'Mandatory requirement without attached proof.',
      actionText: 'Upload Proof',
      targetScreen: 'requirements' as const,
    })),
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-150">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Good morning, Krish
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Here is your document intelligence summary and prioritized compliance queue.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-medium transition-colors shadow-2xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Ingest Document</span>
          </button>
          <button
            onClick={() => setCurrentScreen('ask')}
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-medium transition-colors shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ask DocOps</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Documents */}
        <div
          onClick={() => setCurrentScreen('documents')}
          className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Documents
            </span>
            <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
              <FileText className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">{stats.totalDocs}</span>
            <span className="text-[11px] font-medium text-emerald-600 flex items-center">
              +2 this week
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 flex items-center justify-between">
            <span>{documents.reduce((acc, d) => acc + d.pagesCount, 0)} total pages indexed</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-slate-400 transition-opacity" />
          </p>
        </div>

        {/* Open Actions */}
        <div
          onClick={() => setCurrentScreen('actions')}
          className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Open Actions
            </span>
            <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
              <CheckSquare className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">{stats.openActions}</span>
            <span className="text-[11px] font-medium text-amber-600 flex items-center">
              {stats.criticalActions} critical
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 flex items-center justify-between">
            <span>{actions.filter(a => a.status === 'Completed').length} resolved recently</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-slate-400 transition-opacity" />
          </p>
        </div>

        {/* Risks */}
        <div
          onClick={() => setCurrentScreen('risks')}
          className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Active Risks
            </span>
            <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center group-hover:bg-rose-50 group-hover:text-rose-600 transition-colors">
              <AlertTriangle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">{stats.openRisks}</span>
            <span className="text-[11px] font-medium text-rose-600 flex items-center">
              {stats.criticalRisks} critical
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 flex items-center justify-between">
            <span>Liquidated damages & liability</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-slate-400 transition-opacity" />
          </p>
        </div>

        {/* Conflicts */}
        <div
          onClick={() => setCurrentScreen('risks')}
          className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Clause Conflicts
            </span>
            <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center group-hover:bg-amber-50 group-hover:text-amber-600 transition-colors">
              <GitPullRequest className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">{conflicts.length}</span>
            <span className="text-[11px] font-medium text-amber-600 flex items-center">
              {stats.unresolvedConflicts} unresolved
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 flex items-center justify-between">
            <span>Submission & warranty gaps</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-slate-400 transition-opacity" />
          </p>
        </div>
      </div>

      {/* Middle Section: Readiness Score & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 1/3: Circular Readiness Gauge */}
        <div className="bg-white p-6 rounded-xl border border-slate-200/90 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-brand-600" />
                <span>Overall Document Readiness</span>
              </h2>
              <span className="text-[11px] font-semibold text-brand-700 bg-brand-50 px-2 py-0.5 rounded border border-brand-100">
                Audited
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Deterministic score derived from evidence coverage, unmitigated risks, and clause compliance.
            </p>
          </div>

          <div className="py-6 flex flex-col items-center justify-center">
            <div className="relative w-36 h-36 flex items-center justify-center">
              {/* SVG Circular Progress */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#E2E8F0"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke={overallReadinessScore > 75 ? '#005BC4' : '#F59E0B'}
                  strokeWidth="8"
                  strokeDasharray={251.2}
                  strokeDashoffset={251.2 - (251.2 * overallReadinessScore) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  {overallReadinessScore}%
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {overallReadinessScore >= 80 ? 'Good Standing' : 'Action Required'}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs">
            <div className="flex items-center justify-between text-slate-600">
              <span className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>Satisfied Requirements</span>
              </span>
              <span className="font-semibold text-slate-800">{stats.satisfiedReqs} / {stats.totalReqs}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <span>Evidence Gaps</span>
              </span>
              <span className="font-semibold text-amber-700">{stats.missingEvidenceCount} items</span>
            </div>
          </div>
        </div>

        {/* Right 2/3: Domain Category Breakdown */}
        <div className="bg-white p-6 rounded-xl border border-slate-200/90 shadow-2xs lg:col-span-2 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Compliance & Readiness by Domain</h2>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Verification status across security, technical, financial, and legal requirements.
              </p>
            </div>
            <button
              onClick={() => setCurrentScreen('requirements')}
              className="text-xs font-semibold text-brand-600 hover:text-brand-800 flex items-center space-x-1"
            >
              <span>View Full Matrix</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
            {/* Security */}
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">Security & Privacy (ISO/SOC)</span>
                <span className="font-bold text-emerald-700">{secScore}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-emerald-600 h-2 rounded-full transition-all duration-700"
                  style={{ width: `${secScore}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-500">ISO 27001 certificate verified. SOC 2 audit linked.</p>
            </div>

            {/* Technical */}
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">Technical & Operational SLA</span>
                <span className="font-bold text-brand-700">{techScore}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-brand-600 h-2 rounded-full transition-all duration-700"
                  style={{ width: `${techScore}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-500">Tier-3 SOC active. Personnel credentials review needed.</p>
            </div>

            {/* Financial */}
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">Financial & Bank Guarantees</span>
                <span className="font-bold text-amber-700">{finScore}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-amber-500 h-2 rounded-full transition-all duration-700"
                  style={{ width: `${finScore}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-500">5% Bank Guarantee bond pending Treasury issuance.</p>
            </div>

            {/* Legal */}
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">Legal & Contract Indemnity</span>
                <span className="font-bold text-amber-700">{legalScore}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-amber-500 h-2 rounded-full transition-all duration-700"
                  style={{ width: `${legalScore}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-500">2 clause conflicts and uncapped liability flagged.</p>
            </div>
          </div>

          <div className="p-3 bg-brand-50/50 rounded-lg border border-brand-100 flex items-center justify-between text-xs text-brand-900">
            <span className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-brand-600 shrink-0" />
              <span>AI Recommendation: Resolving the 5% Bank Guarantee elevates overall readiness to 86%.</span>
            </span>
            <button
              onClick={() => setCurrentScreen('actions')}
              className="text-xs font-bold text-brand-700 hover:underline shrink-0 ml-2"
            >
              Action Items
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section: Prioritized Attention Queue & Recent Documents */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2/3: Prioritized Attention List */}
        <div className="bg-white p-6 rounded-xl border border-slate-200/90 shadow-2xs lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-rose-600" />
                <span>Prioritized Attention Required</span>
              </h2>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Critical risks, conflicting clauses, and missing mandatory evidence ranked by severity.
              </p>
            </div>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">
              {attentionItems.length} Items
            </span>
          </div>

          <div className="space-y-3">
            {attentionItems.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        item.severity === 'Critical'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {item.severity}
                    </span>
                    <span className="font-bold text-slate-900 text-xs truncate">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 line-clamp-1">
                    {item.desc}
                  </p>
                  <div className="text-[10px] text-slate-400 flex items-center space-x-2">
                    <span>Doc: {item.doc}</span>
                    <span>•</span>
                    <span
                      onClick={() =>
                        openCitationModal({
                          docName: item.doc,
                          page: item.page,
                          excerpt: item.desc,
                          notes: 'From Attention Queue',
                        })
                      }
                      className="text-brand-600 hover:underline cursor-pointer font-medium"
                    >
                      Page {item.page} (Citation)
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setCurrentScreen(item.targetScreen)}
                  className="inline-flex items-center justify-center space-x-1 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-medium transition-colors shrink-0 shadow-2xs"
                >
                  <span>{item.actionText}</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1/3: Recent Documents */}
        <div className="bg-white p-6 rounded-xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Recent Documents</h2>
            <button
              onClick={() => setCurrentScreen('documents')}
              className="text-xs font-semibold text-brand-600 hover:text-brand-800 flex items-center space-x-1"
            >
              <span>View All ({documents.length})</span>
            </button>
          </div>

          <div className="space-y-3">
            {documents.slice(0, 4).map((doc) => (
              <div
                key={doc.id}
                onClick={() => {
                  setSelectedDocumentId(doc.id);
                  setCurrentScreen('analysis');
                }}
                className="p-3 rounded-lg border border-slate-200/70 hover:border-brand-200 hover:bg-brand-50/20 cursor-pointer transition-all space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800 text-xs truncate max-w-[180px]">
                    {doc.name}
                  </span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                      doc.status === 'Analyzed'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    {doc.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span>{doc.category} • {doc.pagesCount}p</span>
                  <span className="font-semibold text-slate-700">{doc.readinessScore}% Score</span>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="w-full py-2 border border-dashed border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-600 rounded-lg text-xs font-medium transition-colors flex items-center justify-center space-x-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Upload New Document</span>
          </button>
        </div>
      </div>
    </div>
  );
};
