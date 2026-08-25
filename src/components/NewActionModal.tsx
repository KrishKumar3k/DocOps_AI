import React, { useState } from 'react';
import {
  X,
  CheckSquare,
  User,
  Calendar,
  AlertCircle,
  Link,
  Plus,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';
import { ActionPriority, ActionStatus } from '../types';

const TEAM_MEMBERS = [
  { name: 'Krish Sharma', email: 'krish@enterprise.io', avatar: 'KS', role: 'Head of DocOps' },
  { name: 'Priya Sundaram', email: 'priya.s@enterprise.io', avatar: 'PS', role: 'Senior Legal Counsel' },
  { name: 'Rohan Mehra', email: 'rohan.m@enterprise.io', avatar: 'RM', role: 'Treasury Manager' },
  { name: 'Vikram Joshi', email: 'vikram.j@enterprise.io', avatar: 'VJ', role: 'Staffing Director' },
  { name: 'Ananya Roy', email: 'ananya.r@enterprise.io', avatar: 'AR', role: 'Compliance Officer' },
];

export const NewActionModal: React.FC = () => {
  const {
    isNewActionModalOpen,
    setIsNewActionModalOpen,
    addAction,
    documents,
    requirements,
    risks,
    selectedDocumentId,
  } = useDocOps();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [documentId, setDocumentId] = useState(selectedDocumentId || documents[0]?.id || '');
  const [category, setCategory] = useState('Compliance');
  const [priority, setPriority] = useState<ActionPriority>('High');
  const [status, setStatus] = useState<ActionStatus>('To Do');
  const [assigneeIndex, setAssigneeIndex] = useState(0);
  const [dueDate, setDueDate] = useState('2026-09-10');
  const [linkedReqId, setLinkedReqId] = useState('');

  if (!isNewActionModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const selectedDoc = documents.find((d) => d.id === documentId);
    const selectedAssignee = TEAM_MEMBERS[assigneeIndex];

    addAction({
      title: title.trim(),
      description: description.trim(),
      documentId,
      docTitle: selectedDoc?.name || 'Enterprise Document',
      category,
      priority,
      status,
      assignee: selectedAssignee,
      dueDate,
      linkedRequirementId: linkedReqId || undefined,
    });

    setIsNewActionModalOpen(false);
    setTitle('');
    setDescription('');
    setLinkedReqId('');
  };

  const docReqs = requirements.filter((r) => !documentId || r.documentId === documentId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-2xs animate-in fade-in duration-150">
      <div
        className="w-full max-w-xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center border border-brand-100">
              <CheckSquare className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Create Action Item</h3>
              <p className="text-[11px] text-slate-500">Track and assign compliance gap mitigations</p>
            </div>
          </div>
          <button
            onClick={() => setIsNewActionModalOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">
              Action Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Procure 24-Month OEM Warranty Extension"
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">
              Description & Context
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detail the necessary steps, evidence documents to collect, or legal counter-proposals..."
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-brand-500"
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Origin Document
              </label>
              <select
                value={documentId}
                onChange={(e) => setDocumentId(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-brand-500"
              >
                {documents.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Link to Extracted Requirement (Optional)
              </label>
              <select
                value={linkedReqId}
                onChange={(e) => setLinkedReqId(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-brand-500"
              >
                <option value="">None / General Action</option>
                {docReqs.map((req) => (
                  <option key={req.id} value={req.id}>
                    [{req.code}] {req.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Assignee
              </label>
              <select
                value={assigneeIndex}
                onChange={(e) => setAssigneeIndex(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-brand-500"
              >
                {TEAM_MEMBERS.map((member, idx) => (
                  <option key={member.email} value={idx}>
                    {member.name} ({member.role.split(' ')[0]})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as ActionPriority)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-brand-500"
              >
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-brand-500"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-slate-200 flex justify-end space-x-2">
            <button
              type="button"
              onClick={() => setIsNewActionModalOpen(false)}
              className="px-3.5 py-1.5 border border-slate-300 text-slate-700 hover:bg-slate-100 rounded-lg text-xs font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="px-4 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-medium transition-colors shadow-sm disabled:opacity-50 flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create Action</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
