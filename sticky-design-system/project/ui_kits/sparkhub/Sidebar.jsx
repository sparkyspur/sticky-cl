// Floating sidebar nav, a direct recreation of organisms/Sidebar/index.tsx
const NAV = [
  { name: 'Home', icon: 'home', key: 'home' },
  { name: 'Customers', icon: 'users', key: 'customers', children: [
    { name: 'All Customers', icon: 'users' },
    { name: 'Segments', icon: 'layers' },
    { name: 'Recently Viewed', icon: 'eye' },
  ]},
  { name: 'Campaigns', icon: 'send', key: 'campaigns', children: [
    { name: 'Campaign Blasts', icon: 'megaphone' },
    { name: 'Templates', icon: 'file-text' },
  ]},
  { name: 'Chat', icon: 'message-square', key: 'chat', children: [
    { name: 'Inbox', icon: 'inbox' },
    { name: 'Widget Styling', icon: 'palette' },
    { name: 'AI Assistant', icon: 'sparkles' },
  ]},
  { name: 'Loyalty', icon: 'gift', key: 'loyalty', children: [
    { name: 'Sticky Cards', icon: 'credit-card' },
    { name: 'Messaging', icon: 'message-circle' },
    { name: 'Geo Location', icon: 'map-pin' },
  ]},
  { name: 'Settings', icon: 'settings', key: 'settings', children: [
    { name: 'Integrations', icon: 'plug' },
    { name: 'Team Members', icon: 'users' },
    { name: 'Custom Fields', icon: 'braces' },
    { name: 'Organization Settings', icon: 'settings-2' },
  ]},
];

const Sidebar = ({ route, onNavigate }) => {
  const [expanded, setExpanded] = React.useState(new Set(['campaigns', 'chat', 'loyalty']));
  const toggle = k => setExpanded(prev => { const n = new Set(prev); n.has(k) ? n.delete(k) : n.add(k); return n; });

  React.useEffect(() => { window.lucide?.createIcons(); });

  return (
    <aside className="w-[256px] shrink-0 py-3 pl-3 flex flex-col gap-2 h-svh sticky top-0">
      {/* brand header */}
      <div className="flex items-center gap-2 px-2 py-2 rounded-md hover:bg-[rgba(236,91,37,0.10)] cursor-pointer">
        <img src="../../assets/sticky-mark.png" className="h-6 w-auto" alt="Sticky" />
        <div className="flex-1 min-w-0">
          <div className="text-[14px] font-semibold truncate">Green Leaf Co.</div>
        </div>
        <i data-lucide="chevrons-up-down" className="w-4 h-4 text-[var(--fg-3)]"></i>
      </div>

      <nav className="flex-1 flex flex-col gap-0.5 overflow-y-auto">
        {NAV.map(item => {
          const active = route.section === item.key;
          const open = expanded.has(item.key);
          return (
            <div key={item.key}>
              <button
                onClick={() => { if (item.children) toggle(item.key); onNavigate({ section: item.key, sub: null }); }}
                className={`w-full flex items-center gap-2.5 px-2 py-1.5 rounded-md text-[14px] text-[var(--fg-2)] hover:bg-[rgba(236,91,37,0.10)] hover:text-[var(--fg-1)] ${active ? 'bg-[rgba(236,91,37,0.10)] text-[var(--fg-1)] font-medium' : ''}`}
              >
                <i data-lucide={item.icon} className="w-4 h-4"></i>
                <span className="flex-1 text-left">{item.name}</span>
                {item.children && (
                  <i data-lucide="chevron-right" className={`w-4 h-4 transition-transform ${open ? 'rotate-90' : ''}`}></i>
                )}
              </button>
              {item.children && open && (
                <div className="mx-1 mt-0.5 ml-5 pl-2.5 border-l border-[var(--border-1)] flex flex-col gap-0.5">
                  {item.children.map(sub => {
                    const subActive = active && route.sub === sub.name;
                    return (
                      <button
                        key={sub.name}
                        onClick={() => onNavigate({ section: item.key, sub: sub.name })}
                        className={`flex items-center gap-2.5 px-2 py-1.5 rounded-md text-[13px] text-[var(--fg-2)] hover:bg-[rgba(236,91,37,0.10)] hover:text-[var(--fg-1)] ${subActive ? 'bg-[rgba(236,91,37,0.10)] text-[var(--fg-1)] font-medium' : ''}`}
                      >
                        <i data-lucide={sub.icon} className="w-4 h-4"></i>
                        <span>{sub.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-[var(--border-1)] pt-2 flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-[rgba(236,91,37,0.10)] cursor-pointer">
        <div className="w-8 h-8 rounded-full bg-[var(--sticky-orange)] text-white flex items-center justify-center font-semibold text-[13px]">DR</div>
        <div className="flex-1 min-w-0 text-[13px]">
          <div className="truncate font-medium">Dana Rivera</div>
          <div className="truncate text-[11px] text-[var(--fg-3)]">dana@greenleaf.co</div>
        </div>
        <i data-lucide="ellipsis-vertical" className="w-4 h-4 text-[var(--fg-3)]"></i>
      </div>
    </aside>
  );
};

Object.assign(window, { Sidebar });
