const ChatInbox = () => {
  React.useEffect(() => { window.lucide?.createIcons(); });
  const [threads, setThreads] = React.useState([
    { id: 1, name: 'Maya Patel', channel: 'web', last: 'Hi, is the hybrid Pineapple back in stock?', unread: 2, time: '2m', msgs: [
      { from: 'them', text: 'Hi team!', time: '10:41' },
      { from: 'them', text: 'Is the hybrid Pineapple back in stock?', time: '10:41' },
    ]},
    { id: 2, name: 'James Wu', channel: 'sms', last: 'Thanks — see you tomorrow!', unread: 0, time: '18m', msgs: [
      { from: 'them', text: 'Can I pick up at 4?', time: '10:02' },
      { from: 'me', text: 'Absolutely — we\'ll have it ready.', time: '10:04' },
      { from: 'them', text: 'Thanks — see you tomorrow!', time: '10:12' },
    ]},
    { id: 3, name: 'Sofia Alvarez', channel: 'web', last: 'Do you stock edibles under 5mg?', unread: 1, time: '41m', msgs: [
      { from: 'them', text: 'Do you stock edibles under 5mg?', time: '09:55' },
    ]},
    { id: 4, name: 'Leo Brooks', channel: 'fb', last: 'Appreciate the recommendation 🙌', unread: 0, time: '2h', msgs: [
      { from: 'me', text: 'Try the Midnight Blueberry — most of our staff love it.', time: '08:30' },
      { from: 'them', text: 'Appreciate the recommendation 🙌', time: '08:42' },
    ]},
    { id: 5, name: 'Priya Rao', channel: 'web', last: "I'll be by around 6!", unread: 0, time: 'Yesterday', msgs: [
      { from: 'them', text: "I'll be by around 6!", time: 'Yesterday' },
    ]},
  ]);
  const [activeId, setActiveId] = React.useState(1);
  const [draft, setDraft] = React.useState('');
  const active = threads.find(t => t.id === activeId);

  const send = () => {
    if (!draft.trim()) return;
    setThreads(ts => ts.map(t => t.id === activeId ? { ...t, msgs: [...t.msgs, { from: 'me', text: draft, time: 'now' }], last: draft } : t));
    setDraft('');
  };

  const channelIcon = { web: 'globe', sms: 'message-square', fb: 'facebook' };

  return (
    <div className="flex flex-col gap-5 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Chat</h1>
          <p className="text-[13px] text-[var(--fg-3)] mt-0.5">One inbox for website chat, SMS and social DMs.</p>
        </div>
        <Button variant="outline" size="sm" icon="settings">Widget settings</Button>
      </div>

      <div className="flex-1 grid grid-cols-[320px_1fr_280px] gap-4 bg-white rounded-[12px] border border-[var(--border-1)] overflow-hidden" style={{minHeight: 600}}>
        {/* Thread list */}
        <div className="border-r border-[var(--border-1)] flex flex-col">
          <div className="p-3 border-b border-[var(--border-1)]">
            <div className="relative">
              <i data-lucide="search" className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--fg-4)]"></i>
              <input placeholder="Search messages" className="w-full h-8 pl-8 pr-3 rounded-md bg-[var(--gray-50)] border border-transparent text-[13px] focus:outline-none focus:border-[var(--sticky-orange)] focus:bg-white" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {threads.map(t => (
              <button key={t.id} onClick={() => setActiveId(t.id)}
                className={`w-full text-left px-3 py-3 border-b border-[var(--border-1)] flex gap-3 ${activeId === t.id ? 'bg-[rgba(236,91,37,0.08)]' : 'hover:bg-[var(--gray-50)]'}`}>
                <div className="relative">
                  <div className="w-9 h-9 rounded-full bg-[var(--gray-200)] text-[var(--fg-2)] flex items-center justify-center font-medium text-[13px]">{t.name.split(' ').map(n => n[0]).join('')}</div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-white border border-[var(--border-1)] flex items-center justify-center">
                    <i data-lucide={channelIcon[t.channel]} className="w-2.5 h-2.5 text-[var(--fg-3)]"></i>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="text-[13px] font-medium truncate">{t.name}</div>
                    <div className="text-[11px] text-[var(--fg-3)]">{t.time}</div>
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <div className="text-[12px] text-[var(--fg-3)] truncate pr-2">{t.last}</div>
                    {t.unread > 0 && <span className="shrink-0 px-1.5 min-w-[18px] h-[18px] rounded-full bg-[var(--sticky-orange)] text-white text-[10px] font-semibold flex items-center justify-center">{t.unread}</span>}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Thread */}
        <div className="flex flex-col">
          <div className="px-4 py-3 border-b border-[var(--border-1)] flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[var(--gray-200)] flex items-center justify-center font-medium text-[12px]">{active.name.split(' ').map(n => n[0]).join('')}</div>
            <div className="flex-1">
              <div className="text-[14px] font-medium">{active.name}</div>
              <div className="text-[11px] text-[var(--fg-3)]">Active now · Web widget</div>
            </div>
            <button className="h-8 w-8 rounded-md hover:bg-[var(--gray-100)] flex items-center justify-center"><i data-lucide="phone" className="w-4 h-4"></i></button>
            <button className="h-8 w-8 rounded-md hover:bg-[var(--gray-100)] flex items-center justify-center"><i data-lucide="ellipsis" className="w-4 h-4"></i></button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-2.5 bg-[var(--gray-50)]">
            {active.msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] rounded-[14px] px-3.5 py-2 text-[13px] ${m.from === 'me' ? 'bg-[var(--sticky-orange)] text-white rounded-br-sm' : 'bg-white border border-[var(--border-1)] rounded-bl-sm'}`}>
                  {m.text}
                  <div className={`text-[10px] mt-0.5 ${m.from === 'me' ? 'text-white/80' : 'text-[var(--fg-4)]'}`}>{m.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-[var(--border-1)] p-3 flex items-center gap-2">
            <button className="h-9 w-9 rounded-md hover:bg-[var(--gray-100)] flex items-center justify-center"><i data-lucide="paperclip" className="w-4 h-4"></i></button>
            <input value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Reply to the customer…"
              className="flex-1 h-9 px-3 rounded-md border border-[var(--border-1)] text-[14px] focus:outline-none focus:border-[var(--sticky-orange)]" />
            <Button size="sm" icon="send" onClick={send}>Send</Button>
          </div>
        </div>

        {/* Context panel */}
        <div className="border-l border-[var(--border-1)] p-4 flex flex-col gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-wide text-[var(--fg-4)] mb-2">Customer</div>
            <div className="text-[14px] font-medium">{active.name}</div>
            <div className="text-[12px] text-[var(--fg-3)]">Member since Feb 2024</div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-md border border-[var(--border-1)] p-2.5">
              <div className="text-[11px] text-[var(--fg-3)]">Orders</div>
              <div className="text-[16px] font-semibold">14</div>
            </div>
            <div className="rounded-md border border-[var(--border-1)] p-2.5">
              <div className="text-[11px] text-[var(--fg-3)]">LTV</div>
              <div className="text-[16px] font-semibold">$1,284</div>
            </div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wide text-[var(--fg-4)] mb-2">Tags</div>
            <div className="flex flex-wrap gap-1.5">
              <Badge tone="queued">VIP</Badge>
              <Badge tone="sent">Repeat buyer</Badge>
              <Badge tone="draft">Loyalty</Badge>
            </div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wide text-[var(--fg-4)] mb-2">Last order</div>
            <div className="rounded-md border border-[var(--border-1)] p-2.5">
              <div className="text-[13px] font-medium">#A-10284 · $142.50</div>
              <div className="text-[11px] text-[var(--fg-3)]">3 items · 2 min ago</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { ChatInbox });
