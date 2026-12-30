'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  TeamChatChannel,
  TeamChatMember,
  TeamChatMessage,
  fetchTeamChatChannels,
  createTeamChatChannel,
  fetchTeamChatMessages,
  sendTeamChatMessage,
  sendTeamChatTyping,
  deleteTeamChatChannel,
} from '../lib/api';

interface TeamChatPanelProps {
  companyId: string;
  companyName?: string;
  token: string;
  currentUserId?: string;
  currentUserRole?: string;
  incomingEvent?: {
    seq: number;
    type: 'message' | 'typing' | 'channel_created' | 'channel_deleted';
    payload: any;
  } | null;
  onActiveChannelChange?: (channelId: string | null) => void;
}

export default function TeamChatPanel({
  companyId,
  companyName,
  token,
  currentUserId,
  currentUserRole,
  incomingEvent,
  onActiveChannelChange,
}: TeamChatPanelProps) {
  const [channels, setChannels] = useState<TeamChatChannel[]>([]);
  const [members, setMembers] = useState<TeamChatMember[]>([]);
  const [onlineIds, setOnlineIds] = useState<Set<string>>(new Set());
  const [activeChannelId, setActiveChannelId] = useState<string | null>(null);
  const [messages, setMessages] = useState<TeamChatMessage[]>([]);
  const [loadingChannels, setLoadingChannels] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unreadMap, setUnreadMap] = useState<Record<string, number>>({});
  const [typingUsers, setTypingUsers] = useState<Record<string, { name: string; expiresAt: number }>>({});

  // Create channel inline form
  const [showNewChannel, setShowNewChannel] = useState(false);
  const [newChannelName, setNewChannelName] = useState('');
  const [creatingChannel, setCreatingChannel] = useState(false);

  const endRef = useRef<HTMLDivElement | null>(null);
  const lastTypingSentRef = useRef<number>(0);

  const canManageChannels = currentUserRole === 'owner' || currentUserRole === 'admin';

  const loadChannels = useCallback(async () => {
    if (!companyId || !token) return;
    setLoadingChannels(true);
    setError(null);
    const res = await fetchTeamChatChannels(companyId, token);
    if (res.success && res.channels) {
      setChannels(res.channels);
      setMembers(res.members || []);
      setOnlineIds(new Set(res.onlineUserIds || []));
      setActiveChannelId((prev) => {
        if (prev && res.channels!.some((c) => c.id === prev)) return prev;
        const general = res.channels!.find((c) => c.type === 'general');
        return general ? general.id : res.channels![0]?.id || null;
      });
    } else {
      setError(res.error || 'Failed to load chat channels');
    }
    setLoadingChannels(false);
  }, [companyId, token]);

  useEffect(() => {
    setChannels([]);
    setMessages([]);
    setActiveChannelId(null);
    setUnreadMap({});
    loadChannels();
  }, [loadChannels]);

  useEffect(() => {
    onActiveChannelChange?.(activeChannelId);
    if (!activeChannelId || !companyId || !token) return;
    setUnreadMap((prev) => {
      if (!prev[activeChannelId]) return prev;
      const next = { ...prev };
      delete next[activeChannelId];
      return next;
    });
    let cancelled = false;
    setLoadingMessages(true);
    fetchTeamChatMessages(companyId, activeChannelId, token).then((res) => {
      if (cancelled) return;
      if (res.success && res.messages) {
        setMessages(res.messages);
      } else {
        setError(res.error || 'Failed to load messages');
      }
      setLoadingMessages(false);
    });
    return () => {
      cancelled = true;
    };
  }, [activeChannelId, companyId, token, onActiveChannelChange]);

  // Auto-scroll on new messages
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, activeChannelId]);

  // Clear expired typing indicators every 1.5s
  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      setTypingUsers((prev) => {
        let changed = false;
        const next: Record<string, { name: string; expiresAt: number }> = {};
        for (const [k, v] of Object.entries(prev)) {
          if (v.expiresAt > now) {
            next[k] = v;
          } else {
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  // Handle real-time SSE events forwarded from dashboard
  useEffect(() => {
    if (!incomingEvent) return;
    const { type, payload } = incomingEvent;

    if (type === 'message' && payload?.message) {
      const msg: TeamChatMessage = payload.message;
      const chId: string = payload.channelId || msg.channel_id;

      // Update channel last message preview
      setChannels((prev) =>
        prev.map((c) =>
          c.id === chId
            ? {
                ...c,
                last_message: {
                  content: msg.content,
                  sender_name: msg.sender_name,
                  created_at: msg.created_at,
                },
              }
            : c
        )
      );

      if (chId === activeChannelId) {
        setMessages((prev) => (prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]));
      } else if (msg.sender_id !== currentUserId) {
        setUnreadMap((prev) => ({ ...prev, [chId]: (prev[chId] || 0) + 1 }));
      }
    } else if (type === 'typing' && payload?.channelId === activeChannelId) {
      if (payload.userId && payload.userId !== currentUserId) {
        setTypingUsers((prev) => ({
          ...prev,
          [payload.userId]: {
            name: payload.name || 'Teammate',
            expiresAt: Date.now() + 3500,
          },
        }));
      }
    } else if (type === 'channel_created' || type === 'channel_deleted') {
      loadChannels();
    }
  }, [incomingEvent, activeChannelId, currentUserId, loadChannels]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const content = draft.trim();
    if (!content || !activeChannelId || sending) return;
    setSending(true);
    setDraft('');
    setError(null);
    const res = await sendTeamChatMessage(companyId, activeChannelId, content, token);
    if (res.success && res.message) {
      setMessages((prev) => (prev.some((m) => m.id === res.message!.id) ? prev : [...prev, res.message!]));
    } else {
      setDraft(content);
      setError(res.error || 'Failed to send message');
    }
    setSending(false);
  };

  const handleDraftChange = (value: string) => {
    setDraft(value);
    if (activeChannelId && Date.now() - lastTypingSentRef.current > 2000) {
      lastTypingSentRef.current = Date.now();
      sendTeamChatTyping(companyId, activeChannelId, token);
    }
  };

  const handleCreateChannel = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newChannelName.trim();
    if (!clean || creatingChannel) return;
    setCreatingChannel(true);
    setError(null);
    const res = await createTeamChatChannel(companyId, { type: 'custom', name: clean }, token);
    if (res.success && res.channel) {
      setNewChannelName('');
      setShowNewChannel(false);
      await loadChannels();
      setActiveChannelId(res.channel.id);
    } else {
      setError(res.error || 'Failed to create channel');
    }
    setCreatingChannel(false);
  };

  const handleStartDm = async (member: TeamChatMember) => {
    if (member.id === currentUserId) return;
    const existingDm = channels.find(
      (c) => c.type === 'dm' && (c.peer?.id === member.id || c.dm_user_a === member.id || c.dm_user_b === member.id)
    );
    if (existingDm) {
      setActiveChannelId(existingDm.id);
      return;
    }
    const res = await createTeamChatChannel(
      companyId,
      { type: 'dm', targetUserId: member.id, targetName: member.name },
      token
    );
    if (res.success && res.channel) {
      await loadChannels();
      setActiveChannelId(res.channel.id);
    } else {
      setError(res.error || 'Failed to open direct message');
    }
  };

  const handleDeleteChannel = async () => {
    if (!activeChannelId) return;
    const active = channels.find((c) => c.id === activeChannelId);
    if (!active || active.type === 'general') return;
    const res = await deleteTeamChatChannel(companyId, activeChannelId, token);
    if (res.success) {
      await loadChannels();
    } else {
      setError(res.error || 'Failed to delete channel');
    }
  };

  const groupChannels = channels.filter((c) => c.type !== 'dm');
  const activeChannel = channels.find((c) => c.id === activeChannelId) || null;
  const typingNames = Object.values(typingUsers).map((t) => t.name);

  return (
    <div className="flex flex-col h-[calc(100vh-110px)] min-h-[540px] rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden shadow-xl">
      <div className="flex flex-1 min-h-0">
        {/* Left Sidebar: Channels & Direct Messages */}
        <div className="w-64 shrink-0 border-r border-zinc-800 bg-zinc-900/40 flex flex-col">
          <div className="px-4 py-3.5 border-b border-zinc-800 flex items-center justify-between">
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-zinc-100 truncate">Team Chat</h2>
              {companyName && (
                <p className="text-[11px] text-zinc-500 truncate">{companyName}</p>
              )}
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Live
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-5">
            {/* Channels */}
            <div className="space-y-1">
              <div className="px-2 flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                  Channels
                </span>
                <button
                  type="button"
                  onClick={() => setShowNewChannel((v) => !v)}
                  className="text-zinc-400 hover:text-zinc-100 text-xs font-semibold px-1.5 py-0.5 rounded hover:bg-zinc-800 cursor-pointer"
                  title="New channel"
                >
                  +
                </button>
              </div>

              {showNewChannel && (
                <form onSubmit={handleCreateChannel} className="px-1 pb-2 flex gap-1.5">
                  <input
                    type="text"
                    placeholder="channel-name"
                    value={newChannelName}
                    onChange={(e) => setNewChannelName(e.target.value)}
                    autoFocus
                    className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={creatingChannel || !newChannelName.trim()}
                    className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium disabled:opacity-50 cursor-pointer"
                  >
                    Add
                  </button>
                </form>
              )}

              {loadingChannels ? (
                <div className="px-2 py-2 text-xs text-zinc-500">Loading...</div>
              ) : (
                groupChannels.map((ch) => {
                  const isActive = ch.id === activeChannelId;
                  const unread = unreadMap[ch.id] || 0;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setActiveChannelId(ch.id)}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-indigo-600/20 text-indigo-300 font-medium border border-indigo-500/30'
                          : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60 border border-transparent'
                      }`}
                    >
                      <span className="truncate">
                        <span className="text-zinc-500 mr-1.5">#</span>
                        {ch.display_name || ch.name}
                      </span>
                      {unread > 0 && (
                        <span className="ml-2 px-1.5 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-mono">
                          {unread}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {/* Direct Messages */}
            <div className="space-y-1">
              <div className="px-2 mb-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                  Direct Messages
                </span>
              </div>
              {members.filter((m) => m.id !== currentUserId).length === 0 ? (
                <div className="px-2 py-1 text-[11px] text-zinc-500">No other members yet.</div>
              ) : (
                members
                  .filter((m) => m.id !== currentUserId)
                  .map((m) => {
                    const dmChannel = channels.find(
                      (c) =>
                        c.type === 'dm' &&
                        (c.peer?.id === m.id || c.dm_user_a === m.id || c.dm_user_b === m.id)
                    );
                    const isActive = Boolean(dmChannel && dmChannel.id === activeChannelId);
                    const unread = dmChannel ? unreadMap[dmChannel.id] || 0 : 0;
                    const isOnline = onlineIds.has(m.id) || m.online;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleStartDm(m)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-indigo-600/20 text-indigo-300 font-medium border border-indigo-500/30'
                            : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60 border border-transparent'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${
                              isOnline ? 'bg-emerald-400' : 'bg-zinc-600'
                            }`}
                          />
                          <span className="truncate">{m.name}</span>
                        </span>
                        {unread > 0 && (
                          <span className="ml-2 px-1.5 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-mono">
                            {unread}
                          </span>
                        )}
                      </button>
                    );
                  })
              )}
            </div>
          </div>
        </div>

        {/* Right Pane: Active Channel Messages & Composer */}
        <div className="flex-1 flex flex-col min-w-0 bg-zinc-950">
          {/* Header */}
          <div className="px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/20">
            <div className="flex items-center gap-2 min-w-0">
              {activeChannel ? (
                <>
                  {activeChannel.type === 'dm' ? (
                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        activeChannel.peer && onlineIds.has(activeChannel.peer.id)
                          ? 'bg-emerald-400'
                          : 'bg-zinc-600'
                      }`}
                    />
                  ) : (
                    <span className="text-zinc-500 font-mono text-base">#</span>
                  )}
                  <h3 className="text-sm font-semibold text-zinc-100 truncate">
                    {activeChannel.display_name || activeChannel.name}
                  </h3>
                </>
              ) : (
                <h3 className="text-sm font-medium text-zinc-400">Select a channel</h3>
              )}
            </div>

            {activeChannel && activeChannel.type === 'custom' && canManageChannels && (
              <button
                type="button"
                onClick={handleDeleteChannel}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium text-rose-400 hover:bg-rose-950/50 border border-transparent hover:border-rose-800/60 transition-colors cursor-pointer"
              >
                Delete Channel
              </button>
            )}
          </div>

          {error && (
            <div className="mx-5 mt-3 px-3 py-2 rounded-lg bg-rose-950/50 border border-rose-800/70 text-xs text-rose-300 flex items-center justify-between">
              <span>{error}</span>
              <button
                type="button"
                onClick={() => setError(null)}
                className="text-rose-400 hover:text-rose-200 ml-3 cursor-pointer"
              >
                ✕
              </button>
            </div>
          )}

          {/* Message Feed */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {loadingMessages ? (
              <div className="flex items-center justify-center h-full text-xs text-zinc-500">
                Loading messages...
              </div>
            ) : messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-1">
                <p className="text-sm font-medium text-zinc-300">
                  {activeChannel
                    ? `No messages in ${activeChannel.type === 'dm' ? activeChannel.display_name : `#${activeChannel.display_name || activeChannel.name}`} yet`
                    : 'Choose a channel to start chatting'}
                </p>
                <p className="text-xs text-zinc-500">Send a message below to start the conversation.</p>
              </div>
            ) : (
              messages.map((msg) => {
                const isMine = msg.sender_id === currentUserId;
                const initials = (msg.sender_name || msg.sender_email || 'T')
                  .slice(0, 2)
                  .toUpperCase();
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3 ${isMine ? 'flex-row-reverse' : ''}`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0 ${
                        isMine
                          ? 'bg-indigo-600 text-white'
                          : 'bg-zinc-800 text-zinc-200 border border-zinc-700'
                      }`}
                    >
                      {initials}
                    </div>
                    <div className={`max-w-[72%] space-y-1 ${isMine ? 'items-end flex flex-col' : ''}`}>
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="font-medium text-zinc-200">
                          {isMine ? 'You' : msg.sender_name || msg.sender_email || 'Teammate'}
                        </span>
                        <span className="text-zinc-500 font-mono text-[10px]">
                          {new Date(msg.created_at).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <div
                        className={`px-3.5 py-2 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap break-words ${
                          isMine
                            ? 'bg-indigo-600 text-white rounded-tr-sm'
                            : 'bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-tl-sm'
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
            <div ref={endRef} />
          </div>

          {/* Typing indicator */}
          <div className="px-5 h-5 flex items-center text-[11px] text-zinc-400 italic">
            {typingNames.length > 0 && (
              <span>
                {typingNames.join(', ')} {typingNames.length === 1 ? 'is' : 'are'} typing...
              </span>
            )}
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSend}
            className="px-5 pb-4 pt-2 border-t border-zinc-800 flex items-center gap-2.5"
          >
            <input
              type="text"
              disabled={!activeChannelId}
              value={draft}
              onChange={(e) => handleDraftChange(e.target.value)}
              placeholder={
                activeChannel
                  ? `Message ${activeChannel.type === 'dm' ? activeChannel.display_name : `#${activeChannel.display_name || activeChannel.name}`}`
                  : 'Select a channel...'
              }
              className="flex-1 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!activeChannelId || !draft.trim() || sending}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer shrink-0"
            >
              {sending ? 'Sending...' : 'Send'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
