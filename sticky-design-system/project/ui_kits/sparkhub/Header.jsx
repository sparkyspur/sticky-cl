// Sticky top header with search + notifications
const Header = ({ onToggleSidebar, title }) => {
  React.useEffect(() => { window.lucide?.createIcons(); });
  return (
    <div className="sticky top-0 z-10 flex flex-row border-b border-[var(--border-1)] bg-white/70 backdrop-blur-xl rounded-t-[12px]">
      <div className="flex h-[60px] items-center gap-3 px-4">
        <button onClick={onToggleSidebar} className="h-9 w-9 rounded-md border border-[var(--border-1)] bg-white hover:bg-[var(--gray-50)] flex items-center justify-center">
          <i data-lucide="panel-left" className="w-4 h-4"></i>
        </button>
      </div>
      <div className="mt-5 h-6 w-px bg-[var(--border-1)]" />
      <div className="flex-1 flex items-center px-4">
        <div className="relative w-full max-w-[440px]">
          <i data-lucide="search" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--fg-4)]"></i>
          <input placeholder="Search customers, campaigns, messages…" className="w-full h-9 pl-9 pr-3 rounded-md bg-[var(--gray-50)] border border-transparent text-[14px] focus:outline-none focus:border-[var(--border-1)] focus:bg-white placeholder:text-[var(--fg-4)]" />
        </div>
      </div>
      <div className="flex justify-end items-center px-4 gap-2">
        <button className="h-9 w-9 rounded-md hover:bg-[var(--gray-100)] flex items-center justify-center relative">
          <i data-lucide="bell" className="w-4 h-4"></i>
          <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[var(--sticky-orange)]"></span>
        </button>
        <button className="h-9 w-9 rounded-md hover:bg-[var(--gray-100)] flex items-center justify-center">
          <i data-lucide="life-buoy" className="w-4 h-4"></i>
        </button>
      </div>
    </div>
  );
};

Object.assign(window, { Header });
