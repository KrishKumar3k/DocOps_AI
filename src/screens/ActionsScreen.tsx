import React, { useState } from 'react';
import {
  CheckSquare,
  Search,
  Plus,
  Filter,
  Calendar,
  User,
  Trash2,
  CheckCircle2,
  Clock,
  LayoutGrid,
  List,
  AlertCircle,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';
import { ActionItem, ActionPriority, ActionStatus } from '../types';

export const ActionsScreen: React.FC = () => {
  const {
    actions,
    updateActionStatus,
    deleteAction,
    setIsNewActionModalOpen,
    openCitationModal,
    showToast,
  } = useDocOps();

  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('kanban');

  const filteredActions = actions.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.description.toLowerCase().includes(search.toLowerCase()) ||
      a.assignee.name.toLowerCase().includes(search.toLowerCase()) ||
      a.docTitle.toLowerCase().includes(search.toLowerCase());
    const matchesPriority = priorityFilter === 'All' || a.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  const columns: ActionStatus[] = ['To Do', 'In Progress', 'Under Review', 'Completed'];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 animate-in fade-in duration-150">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Action Items & Resolutions
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Track, assign, and resolve document intelligence findings and gap mitigations.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          {/* View Toggle */}
          <div className="flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 text-xs">
            <button
              onClick={() => setViewMode('kanban')}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === 'kanban' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-900'
              }`}
              title="Kanban Board View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === 'list' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-900'
              }`}
              title="Table List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setIsNewActionModalOpen(true)}
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-medium transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Action</span>
          </button>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search actions by title, description, or assignee..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-brand-500 focus:bg-white"
          />
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <span className="text-slate-400 font-semibold text-[11px]">Priority:</span>
          {['All', 'Critical', 'High', 'Medium', 'Low'].map((pr) => (
            <button
              key={pr}
              onClick={() => setPriorityFilter(pr)}
              className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                priorityFilter === pr
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {pr}
            </button>
          ))}
        </div>
      </div>

      {/* Kanban Board View */}
      {viewMode === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
          {columns.map((column) => {
            const colActions = filteredActions.filter((a) => a.status === column);
            return (
              <div key={column} className="bg-slate-100/70 p-3 rounded-xl border border-slate-200 space-y-3 min-h-[500px]">
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-slate-800">{column}</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-slate-200 text-slate-700">
                      {colActions.length}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {colActions.map((action) => (
                    <div
                      key={action.id}
                      className="bg-white p-3.5 rounded-lg border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all space-y-2.5 text-xs group"
                    >
                      <div className="flex items-start justify-between gap-1">
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                            action.priority === 'Critical'
                              ? 'bg-rose-100 text-rose-800'
                              : action.priority === 'High'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {action.priority}
                        </span>

                        <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => deleteAction(action.id)}
                            className="text-slate-400 hover:text-rose-600 p-0.5"
                            title="Delete Action"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-bold text-slate-900 text-xs leading-snug">{action.title}</h4>
                        {action.description && (
                          <p className="text-[11px] text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                            {action.description}
                          </p>
                        )}
                      </div>

                      <div className="text-[10px] text-slate-400 font-medium truncate">
                        {action.docTitle}
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                        <div className="flex items-center space-x-1.5" title={action.assignee.role}>
                          <div className="w-5 h-5 rounded-full bg-slate-900 text-white text-[9px] font-bold flex items-center justify-center">
                            {action.assignee.avatar}
                          </div>
                          <span className="text-slate-700 font-medium text-[11px]">
                            {action.assignee.name.split(' ')[0]}
                          </span>
                        </div>

                        <div className="flex items-center text-slate-500 font-mono text-[10px]">
                          <Clock className="w-3 h-3 mr-1 text-slate-400" />
                          <span>{action.dueDate}</span>
                        </div>
                      </div>

                      {/* Quick Move Dropdown */}
                      <div className="pt-1 flex items-center justify-between">
                        <select
                          value={action.status}
                          onChange={(e) => updateActionStatus(action.id, e.target.value as ActionStatus)}
                          className="w-full text-[10px] font-medium py-1 px-1.5 bg-slate-50 border border-slate-200 rounded text-slate-700 focus:outline-hidden hover:bg-slate-100"
                        >
                          <option value="To Do">Move to To Do</option>
                          <option value="In Progress">Move to In Progress</option>
                          <option value="Under Review">Move to Under Review</option>
                          <option value="Completed">Mark as Completed</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List Table View */}
      {viewMode === 'list' && (
        <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-semibold text-[10px]">
                <tr>
                  <th className="py-3.5 px-4 min-w-[260px]">Action Item</th>
                  <th className="py-3.5 px-4">Origin Document</th>
                  <th className="py-3.5 px-4">Priority</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Assignee</th>
                  <th className="py-3.5 px-4">Due Date</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredActions.map((action) => (
                  <tr key={action.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900">{action.title}</div>
                      <p className="text-[11px] text-slate-500 line-clamp-1">{action.description}</p>
                    </td>
                    <td className="py-3 px-4 text-slate-600 truncate max-w-[180px]">{action.docTitle}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          action.priority === 'Critical'
                            ? 'bg-rose-100 text-rose-800'
                            : action.priority === 'High'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {action.priority}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={action.status}
                        onChange={(e) => updateActionStatus(action.id, e.target.value as ActionStatus)}
                        className="text-xs font-semibold px-2 py-1 bg-white border border-slate-300 rounded text-slate-800 focus:outline-hidden"
                      >
                        <option value="To Do">To Do</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-5 h-5 rounded-full bg-slate-900 text-white text-[9px] font-bold flex items-center justify-center">
                          {action.assignee.avatar}
                        </div>
                        <span className="font-medium text-slate-800">{action.assignee.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-600">{action.dueDate}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => deleteAction(action.id)}
                        className="text-slate-400 hover:text-rose-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
