const StatCard = ({ label, value, delta, deltaTone = 'pos', icon }) => {
  React.useEffect(() => { window.lucide?.createIcons(); });
  const toneColor = deltaTone === 'pos' ? 'text-[var(--color-success)]' : 'text-[var(--color-danger)]';
  return (
    <div className="bg-white rounded-[12px] border border-[var(--border-1)] p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-[13px] text-[var(--fg-3)]">{label}</span>
        <div className="w-8 h-8 rounded-md bg-[rgba(236,91,37,0.10)] text-[var(--sticky-orange)] flex items-center justify-center">
          <i data-lucide={icon} className="w-4 h-4"></i>
        </div>
      </div>
      <div className="text-[28px] font-semibold tracking-tight text-[var(--fg-1)]">{value}</div>
      <div className={`flex items-center gap-1 text-[12px] ${toneColor}`}>
        <i data-lucide={deltaTone === 'pos' ? 'trending-up' : 'trending-down'} className="w-3.5 h-3.5"></i>
        <span>{delta}</span>
        <span className="text-[var(--fg-3)]">vs last month</span>
      </div>
    </div>
  );
};

Object.assign(window, { StatCard });
