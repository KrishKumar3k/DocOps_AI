import React, { useState } from 'react';
import {
  Settings,
  Shield,
  Bot,
  Bell,
  Lock,
  Users,
  Database,
  Check,
  Sparkles,
  Download,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';

export const SettingsScreen: React.FC = () => {
  const { showToast } = useDocOps();

  const [aiConfidenceThreshold, setAiConfidenceThreshold] = useState(85);
  const [piiRedaction, setPiiRedaction] = useState(true);
  const [strictGrounding, setStrictGrounding] = useState(true);
  const [notifyOnCritical, setNotifyOnCritical] = useState(true);
  const [notifyOnConflict, setNotifyOnConflict] = useState(true);
  const [slackWebhook, setSlackWebhook] = useState('https://hooks.slack.com/services/T00/B00/XXXX');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Workspace settings saved successfully.', 'success');
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Workspace Settings & AI Governance
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Configure model confidence thresholds, document privacy safeguards, and role-based access control.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-semibold shadow-sm transition-colors"
        >
          Save All Changes
        </button>
      </div>

      <div className="space-y-6 text-xs">
        {/* Section 1: AI Model Governance */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center space-x-2.5 pb-2 border-b border-slate-100">
            <Bot className="w-5 h-5 text-brand-600" />
            <div>
              <h2 className="text-sm font-bold text-slate-900">AI Model Governance & Extraction Gates</h2>
              <p className="text-[11px] text-slate-500">Fine-tune confidence requirements for automated compliance decisions</p>
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-semibold text-slate-800">
                  Minimum Confidence Threshold for Auto-Verification ({aiConfidenceThreshold}%)
                </label>
                <span className="font-mono font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded border border-brand-100">
                  {aiConfidenceThreshold}% Threshold
                </span>
              </div>
              <input
                type="range"
                min="60"
                max="98"
                value={aiConfidenceThreshold}
                onChange={(e) => setAiConfidenceThreshold(Number(e.target.value))}
                className="w-full accent-brand-600 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Extractions with confidence below this percentage will be automatically flagged as &ldquo;Needs Review&rdquo;.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <label className="flex items-start space-x-3 p-3 rounded-lg border border-slate-200 bg-slate-50/50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={strictGrounding}
                  onChange={(e) => setStrictGrounding(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
                <div>
                  <span className="font-bold text-slate-900 block">Strict Deterministic Grounding</span>
                  <span className="text-[11px] text-slate-500 leading-normal block mt-0.5">
                    Prevent the AI from providing answers without exact verbatim page and clause citations.
                  </span>
                </div>
              </label>

              <label className="flex items-start space-x-3 p-3 rounded-lg border border-slate-200 bg-slate-50/50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={piiRedaction}
                  onChange={(e) => setPiiRedaction(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
                <div>
                  <span className="font-bold text-slate-900 block">Automated PII & Financial Masking</span>
                  <span className="text-[11px] text-slate-500 leading-normal block mt-0.5">
                    Automatically redact taxpayer IDs, bank account details, and personal phone numbers during indexing.
                  </span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Section 2: Notifications & Webhooks */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center space-x-2.5 pb-2 border-b border-slate-100">
            <Bell className="w-5 h-5 text-brand-600" />
            <div>
              <h2 className="text-sm font-bold text-slate-900">Alert Triggers & Notification Channels</h2>
              <p className="text-[11px] text-slate-500">Configure team alerts for deadline conflicts and critical liability risks</p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={notifyOnCritical}
                onChange={(e) => setNotifyOnCritical(e.target.checked)}
                className="rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
              <span className="font-medium text-slate-800">
                Email Procurement Lead immediately when a Critical Risk is detected in newly ingested tenders
              </span>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={notifyOnConflict}
                onChange={(e) => setNotifyOnConflict(e.target.checked)}
                className="rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
              <span className="font-medium text-slate-800">
                Send Slack webhook alert when conflicting deadlines or uncapped liability clauses are flagged
              </span>
            </label>

            <div className="pt-2">
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Slack / Teams Webhook URL
              </label>
              <input
                type="text"
                value={slackWebhook}
                onChange={(e) => setSlackWebhook(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-mono text-slate-800 focus:outline-hidden focus:border-brand-500"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Security & Encryption */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center space-x-2.5 pb-2 border-b border-slate-100">
            <Lock className="w-5 h-5 text-brand-600" />
            <div>
              <h2 className="text-sm font-bold text-slate-900">Security, Encryption & Audit Vault</h2>
              <p className="text-[11px] text-slate-500">Enterprise cryptographic data protection and compliance records</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-semibold text-slate-400 block">Encryption Standard</span>
              <span className="font-bold text-slate-900 text-xs block mt-1">AES-256-GCM / TLS 1.3</span>
              <p className="text-[10px] text-slate-500 mt-1">Encrypted at rest with AWS KMS managed keys.</p>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-semibold text-slate-400 block">Data Residency</span>
              <span className="font-bold text-slate-900 text-xs block mt-1">US-East (Virginia, HIPAA/GovCloud)</span>
              <p className="text-[10px] text-slate-500 mt-1">Isolated multi-tenant tenant boundary.</p>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-semibold text-slate-400 block">Compliance Audit Log</span>
                <span className="font-bold text-slate-900 text-xs block mt-1">Immutable Ledger (7 Years)</span>
              </div>
              <button
                onClick={() => showToast('Audit trail exported successfully.', 'success')}
                className="inline-flex items-center space-x-1 text-[11px] text-brand-600 font-bold hover:underline mt-2"
              >
                <Download className="w-3 h-3" />
                <span>Export Audit Trail</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
