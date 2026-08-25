import React, { useState } from 'react';
import {
  GitBranch,
  Play,
  CheckCircle2,
  Clock,
  Sparkles,
  ShieldCheck,
  UserCheck,
  Settings,
  Plus,
  ArrowRight,
  Sliders,
  Check,
  ChevronRight,
  AlertCircle,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';
import { WorkflowItem, WorkflowNode } from '../types';

export const WorkflowsScreen: React.FC = () => {
  const { workflows, triggerWorkflowRun, showToast } = useDocOps();
  const [selectedWfId, setSelectedWfId] = useState(workflows[0]?.id || 'wf-1');
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(null);

  const activeWorkflow = workflows.find((w) => w.id === selectedWfId) || workflows[0];

  const getNodeIcon = (type: WorkflowNode['type']) => {
    switch (type) {
      case 'trigger':
        return <Play className="w-4 h-4 text-brand-600" />;
      case 'ai_extract':
        return <Sparkles className="w-4 h-4 text-purple-600" />;
      case 'risk_check':
        return <ShieldCheck className="w-4 h-4 text-amber-600" />;
      case 'human_review':
        return <UserCheck className="w-4 h-4 text-emerald-600" />;
      case 'export_action':
      default:
        return <GitBranch className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Workflow Automation Pipelines
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Automated intelligence pipelines with AI clause parsing, confidence gates, and approval rules.
          </p>
        </div>

        <button
          onClick={() => triggerWorkflowRun(activeWorkflow.id)}
          className="inline-flex items-center space-x-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-semibold transition-colors shadow-sm"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Simulate Live Pipeline Execution</span>
        </button>
      </div>

      {/* Workflow Tabs / Selector */}
      <div className="flex space-x-3 overflow-x-auto pb-1">
        {workflows.map((wf) => (
          <button
            key={wf.id}
            onClick={() => {
              setSelectedWfId(wf.id);
              setSelectedNode(null);
            }}
            className={`px-4 py-3 rounded-xl border text-left transition-all min-w-[280px] ${
              selectedWfId === wf.id
                ? 'bg-white border-brand-500 shadow-md ring-1 ring-brand-500'
                : 'bg-white/80 border-slate-200 hover:bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 text-xs truncate max-w-[200px]">{wf.name}</span>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                {wf.status}
              </span>
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2">
              <span>{wf.runsCount} executions</span>
              <span>{wf.successRate}% Success</span>
              <span>Last run {wf.lastRun}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Active Pipeline Visual Flow */}
      <div className="bg-white p-6 rounded-xl border border-slate-200/90 shadow-2xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-100 gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900">{activeWorkflow.name}</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">{activeWorkflow.description}</p>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-400 font-semibold text-[11px]">Trigger:</span>
            <span className="px-2.5 py-1 bg-slate-100 rounded-md font-mono text-slate-800 text-[11px] border border-slate-200">
              {activeWorkflow.triggerEvent}
            </span>
          </div>
        </div>

        {/* Pipeline Stage Nodes */}
        <div className="space-y-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            Execution Stages & Automation Gates
          </span>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
            {activeWorkflow.nodes.map((node, index) => {
              const isSelected = selectedNode?.id === node.id;
              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 relative text-xs group ${
                    isSelected
                      ? 'border-brand-600 bg-brand-50/40 shadow-sm ring-1 ring-brand-600'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center border border-slate-200 group-hover:bg-white transition-colors">
                      {getNodeIcon(node.type)}
                    </div>
                    <span
                      className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        node.status === 'completed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : node.status === 'active'
                          ? 'bg-blue-100 text-blue-800 animate-pulse'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {node.status}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-slate-400 font-bold block">
                      Stage 0{index + 1}
                    </span>
                    <h4 className="font-bold text-slate-900 text-xs mt-0.5 leading-snug">
                      {node.label}
                    </h4>
                    <p className="text-[10px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {node.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100/80 flex items-center justify-between text-[10px] text-slate-400">
                    <span>Config rules</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700 transition-colors" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Stage Node Configuration Inspector */}
        {selectedNode && (
          <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-4 animate-in fade-in text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div className="flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-brand-600" />
                <h4 className="font-bold text-slate-900 text-xs">
                  Configure Gate: {selectedNode.label}
                </h4>
              </div>
              <button
                onClick={() => setSelectedNode(null)}
                className="text-slate-400 hover:text-slate-700 text-xs font-semibold"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  AI Confidence Gate Threshold
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="range"
                    min="50"
                    max="99"
                    defaultValue={selectedNode.config.confidenceThreshold || 90}
                    className="w-full accent-brand-600"
                  />
                  <span className="font-mono font-bold text-slate-800">
                    {selectedNode.config.confidenceThreshold || 90}%
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Extractions below this score flag human review.</p>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Designated Reviewer Role
                </label>
                <select
                  defaultValue={selectedNode.config.assigneeRole || 'General Counsel'}
                  className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-900"
                >
                  <option value="General Counsel">General Counsel</option>
                  <option value="Procurement Lead">Procurement Lead</option>
                  <option value="Compliance Officer">Compliance Officer</option>
                  <option value="Treasury Manager">Treasury Manager</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Automated Task Generation
                </label>
                <label className="flex items-center space-x-2 mt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked={selectedNode.config.autoNotify ?? true}
                    className="rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                  />
                  <span className="text-slate-700 text-xs font-medium">Auto-dispatch Kanban action items</span>
                </label>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => {
                  showToast('Workflow stage configuration saved.', 'success');
                  setSelectedNode(null);
                }}
                className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold"
              >
                Save Configuration
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
