const AppShell = ({ children, route, onNavigate }) => (
  <div className="min-h-svh bg-[var(--bg-1)] flex">
    <Sidebar route={route} onNavigate={onNavigate} />
    <div className="flex-1 p-3 pl-3">
      <div className="bg-white border border-[var(--border-1)] rounded-[12px] min-h-[calc(100svh-24px)] overflow-hidden flex flex-col">
        <Header onToggleSidebar={() => {}} />
        <div className="flex-1 p-6 overflow-y-auto bg-[var(--bg-1)]">
          {children}
        </div>
      </div>
    </div>
  </div>
);

Object.assign(window, { AppShell });
