'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { queryChatbot, API_BASE } from '../../lib/api';

function ChatContent() {
  const searchParams = useSearchParams();

  const apiKey = searchParams.get('key') || searchParams.get('apiKey') || '';
  const policyId = searchParams.get('policyId') || searchParams.get('policy_id') || '';
  const companyParam = searchParams.get('company') || '';
  const policyTitleParam = searchParams.get('title') || searchParams.get('policy') || '';

  const [companyName, setCompanyName] = useState<string>(companyParam || 'AutoFlow');
  const [policyTitle, setPolicyTitle] = useState<string>(policyTitleParam || '');
  const [messages, setMessages] = useState<
    Array<{ role: 'user' | 'assistant'; text: string; sources?: any[] }>
  >([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (companyParam) setCompanyName(companyParam);
    if (policyTitleParam) setPolicyTitle(policyTitleParam);

    const greeting = policyTitleParam
      ? `Hello! I am the AI assistant for ${companyParam || 'our organization'}, specifically trained on the "${policyTitleParam}" document. Ask me any question regarding this policy!`
      : `Hello! I am the AI assistant for ${companyParam || 'our organization'}. I read your verified policy documents from Pinecone DB and answer customer inquiries accurately. How can I assist you today?`;

    setMessages([{ role: 'assistant', text: greeting }]);
  }, [companyParam, policyTitleParam]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const userText = (customText || input).trim();
    if (!userText || loading) return;

    if (!apiKey) {
      setMessages((prev) => [
        ...prev,
        { role: 'user', text: userText },
        {
          role: 'assistant',
          text: '⚠️ Missing API Key: Please supply a valid chatbot API key in the URL parameter (?key=af_live_...).',
        },
      ]);
      setInput('');
      return;
    }

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userText }]);
    setLoading(true);

    try {
      const res = await queryChatbot({
        message: userText,
        apiKey,
        policyId: policyId || undefined,
      });

      if (res.success && res.response) {
        if (res.company && !companyParam) setCompanyName(res.company);
        if (res.policy && !policyTitleParam) setPolicyTitle(res.policy);

        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: res.response!,
            sources: res.sources,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: res.error || 'I apologize, but I was unable to retrieve a response from the knowledge base.',
          },
        ]);
      }
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Network error connecting to the AI knowledge base. Please try again.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col antialiased selection:bg-zinc-800 selection:text-white">
      {/* Header Bar */}
      <header className="h-16 border-b border-zinc-800/80 bg-zinc-900/60 backdrop-blur-md sticky top-0 z-20 px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center font-bold text-sm text-indigo-400 shrink-0 shadow-sm">
            {companyName.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-sm font-semibold text-zinc-100 truncate">{companyName}</h1>
              {policyTitle ? (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-950/60 text-indigo-300 border border-indigo-800/60 truncate max-w-[200px]">
                  📄 {policyTitle}
                </span>
              ) : (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/60 text-emerald-400 border border-emerald-800/60">
                  🏢 Full Knowledge Base
                </span>
              )}
            </div>
            <p className="text-[11px] font-mono text-zinc-400 truncate">
              {policyTitle
                ? `Policy-Scoped Assistant • ${policyTitle}`
                : 'Customer Support & Policy Knowledge Base'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Pinecone RAG Active</span>
          </span>
        </div>
      </header>

      {/* Main Chat Stream */}
      <main className="flex-1 max-w-3xl w-full mx-auto p-4 sm:p-6 flex flex-col justify-between">
        {/* Messages List */}
        <div className="space-y-4 pb-6">
          {!apiKey && (
            <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-800/60 text-xs text-amber-200 space-y-1">
              <div className="font-semibold text-amber-300">Notice: No API Key Provided</div>
              <p className="text-[11px] text-amber-200/80 leading-relaxed font-mono">
                This public chat link requires a client API key in the URL query string:
                <br />
                <code className="text-amber-100">?key=af_live_...</code>
                {policyId && <code className="text-amber-100">&policyId={policyId}</code>}
              </p>
            </div>
          )}

          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-sm ${
                  m.role === 'user'
                    ? 'bg-zinc-100 text-zinc-950 font-medium rounded-br-xs'
                    : 'bg-zinc-900/90 border border-zinc-800/80 text-zinc-200 rounded-bl-xs'
                }`}
              >
                <div className="whitespace-pre-wrap">{m.text}</div>

                {/* Referenced Policy Citations */}
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-zinc-800/70 space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                      Referenced Policy Sources:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {m.sources.map((s, sIdx) => (
                        <span
                          key={sIdx}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-950 text-indigo-300 border border-zinc-800"
                        >
                          📄 {s.title || s.file_name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <span className="text-[9px] font-mono text-zinc-600 mt-1 px-1">
                {m.role === 'user' ? 'You' : `${companyName} AI`}
              </span>
            </div>
          ))}

          {loading && (
            <div className="flex flex-col items-start">
              <div className="bg-zinc-900/90 border border-zinc-800/80 text-zinc-400 rounded-2xl rounded-bl-xs px-4 py-3 text-xs flex items-center gap-2.5 shadow-sm">
                <div className="w-3.5 h-3.5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                <span className="font-mono text-[11px]">
                  {policyTitle
                    ? `Searching "${policyTitle}" vectors in Pinecone...`
                    : 'Retrieving relevant policies from Pinecone DB...'}
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Floating Suggestion Pills */}
        {messages.length <= 2 && (
          <div className="mb-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                handleSendMessage(
                  undefined,
                  policyTitle
                    ? `What are the key terms in the ${policyTitle}?`
                    : 'What are the main company policies available?'
                )
              }
              className="px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-zinc-200 text-[11px] transition-colors cursor-pointer"
            >
              💡 {policyTitle ? `Overview of ${policyTitle}` : 'Overview of policies'}
            </button>
            <button
              type="button"
              onClick={() =>
                handleSendMessage(
                  undefined,
                  'What are the standard rules, requirements, or SLA timelines?'
                )
              }
              className="px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-zinc-200 text-[11px] transition-colors cursor-pointer"
            >
              ⏱️ Rules &amp; timelines
            </button>
          </div>
        )}

        {/* Input Bar */}
        <div className="sticky bottom-4 z-10">
          <form
            onSubmit={handleSendMessage}
            className="flex items-center gap-2 p-1.5 rounded-2xl bg-zinc-900/90 border border-zinc-800/90 backdrop-blur-md shadow-2xl focus-within:border-zinc-700 transition-colors"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder={
                policyTitle
                  ? `Ask anything about "${policyTitle}"...`
                  : `Ask anything about ${companyName}'s policies...`
              }
              className="flex-1 bg-transparent px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-4 py-2 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-medium text-xs transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0 shadow-sm"
            >
              Send
            </button>
          </form>

          <div className="mt-2 text-center text-[10px] font-mono text-zinc-600">
            Powered by AutoFlow AI • Enterprise RAG Knowledge Base
          </div>
        </div>
      </main>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-500 font-mono text-xs">
          Loading AI Chatbot...
        </div>
      }
    >
      <ChatContent />
    </Suspense>
  );
}
