import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Sparkles,
  Bot,
  User,
  ShieldCheck,
  FileText,
  Copy,
  Check,
  Trash2,
  Download,
  ExternalLink,
  ChevronRight,
  HelpCircle,
} from 'lucide-react';
import { useDocOps } from '../context/DocOpsContext';

const SUGGESTED_QUERIES = [
  'What are the liquidated damages and penalty clauses in the tender?',
  'Are there any conflicting deadlines between documents?',
  'Does our ISO 27001 certificate satisfy Section 4 requirements?',
  'Summarize the vendor intellectual property liability terms.',
];

export const AskDocOpsScreen: React.FC = () => {
  const {
    chatMessages,
    sendChatMessage,
    clearChat,
    openCitationModal,
    showToast,
  } = useDocOps();

  const [input, setInput] = useState('');
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendChatMessage(input.trim());
    setInput('');
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(id);
    showToast('Copied response to clipboard.', 'success');
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6 animate-in fade-in duration-150 flex flex-col h-[calc(100vh-64px)]">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-brand-500 text-white flex items-center justify-center shadow-sm">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-bold text-slate-900">Ask DocOps</h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center space-x-1">
                <ShieldCheck className="w-3 h-3" />
                <span>Deterministic Grounding</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Zero hallucinated claims. Every response strictly cited with page numbers and OCR extracts.
            </p>
          </div>
        </div>

        <button
          onClick={clearChat}
          className="text-xs text-slate-500 hover:text-slate-800 p-2 rounded-lg hover:bg-slate-100 flex items-center space-x-1 transition-colors"
          title="Clear Conversation"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Chat</span>
        </button>
      </div>

      {/* Suggested Queries Pills */}
      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <span className="text-[11px] font-semibold text-slate-400">Suggested:</span>
        {SUGGESTED_QUERIES.map((q, idx) => (
          <button
            key={idx}
            onClick={() => sendChatMessage(q)}
            className="text-[11px] px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-brand-300 hover:bg-brand-50/50 text-slate-700 hover:text-brand-700 transition-all text-left shadow-2xs"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 text-xs">
        {chatMessages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${
                isUser ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              {/* Avatar */}
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold ${
                  isUser
                    ? 'bg-slate-900 text-white'
                    : 'bg-brand-500 text-white shadow-2xs'
                }`}
              >
                {isUser ? 'KS' : <Bot className="w-4 h-4" />}
              </div>

              {/* Message Bubble */}
              <div
                className={`max-w-2xl rounded-xl p-4 space-y-3 ${
                  isUser
                    ? 'bg-brand-600 text-white shadow-sm font-medium'
                    : 'bg-white border border-slate-200/90 shadow-2xs text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] opacity-75 pb-1 border-b border-black/10">
                  <span className="font-semibold">{isUser ? 'You' : 'DocOps Intelligence'}</span>
                  <span>{msg.timestamp}</span>
                </div>

                <div className="text-xs leading-relaxed whitespace-pre-wrap font-sans">
                  {msg.text}
                </div>

                {/* Evidence Citations Chips if Assistant */}
                {!isUser && msg.documentCitations && msg.documentCitations.length > 0 && (
                  <div className="pt-2 border-t border-slate-100 space-y-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                      Cited Evidence & Page References ({msg.documentCitations.length})
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {msg.documentCitations.map((cit, idx) => (
                        <button
                          key={idx}
                          onClick={() =>
                            openCitationModal({
                              docName: cit.docName,
                              page: cit.page,
                              excerpt: cit.excerpt,
                              confidence: cit.confidence,
                              notes: 'Cited in AI Response',
                            })
                          }
                          className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-slate-50 hover:bg-brand-50 border border-slate-200 hover:border-brand-300 rounded-md text-[11px] text-slate-700 hover:text-brand-700 font-medium transition-colors shadow-2xs"
                        >
                          <FileText className="w-3 h-3 text-brand-600" />
                          <span>
                            {cit.docName.split(' ')[0]} • Page {cit.page}
                          </span>
                          <span className="text-[9px] font-mono text-emerald-700 font-bold bg-emerald-50 px-1 rounded">
                            {cit.confidence}%
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {!isUser && (
                  <div className="pt-1 flex items-center justify-between text-[10px] text-slate-400">
                    <span className="flex items-center space-x-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                      <span>OCR-Grounded</span>
                    </span>
                    <button
                      onClick={() => handleCopyText(msg.id, msg.text)}
                      className="hover:text-slate-700 flex items-center space-x-1 p-1 rounded"
                    >
                      {copiedMsgId === msg.id ? (
                        <Check className="w-3 h-3 text-emerald-600" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      <span>{copiedMsgId === msg.id ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Bottom Query Input Box */}
      <form onSubmit={handleSend} className="shrink-0 pt-2">
        <div className="relative flex items-center bg-white border border-slate-300 focus-within:border-brand-500 focus-within:ring-1 focus-within:ring-brand-500 rounded-xl shadow-xs overflow-hidden">
          <textarea
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend(e);
              }
            }}
            placeholder="Ask anything about obligations, clause discrepancies, SLAs, penalties, or compliance evidence..."
            className="flex-1 p-3 text-xs text-slate-900 placeholder-slate-400 resize-none focus:outline-hidden"
          ></textarea>
          <div className="p-2 self-end">
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg transition-colors disabled:opacity-40 shadow-sm"
              title="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
