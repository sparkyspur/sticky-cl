const Dashboard = () => {
  React.useEffect(() => { window.lucide?.createIcons(); });

  const orders = [
    { id: '#A-10284', customer: 'Maya Patel', items: 3, total: '$142.50', status: 'Completed', time: '2m ago' },
    { id: '#A-10283', customer: 'James Wu', items: 1, total: '$38.00', status: 'Ready', time: '14m ago' },
    { id: '#A-10282', customer: 'Sofia Alvarez', items: 5, total: '$287.25', status: 'Preparing', time: '22m ago' },
    { id: '#A-10281', customer: 'Leo Brooks', items: 2, total: '$64.00', status: 'Completed', time: '41m ago' },
    { id: '#A-10280', customer: 'Priya Rao', items: 4, total: '$186.80', status: 'Completed', time: '1h ago' },
  ];
  const statusTone = {
    Completed: 'sent', Ready: 'queued', Preparing: 'scheduled',
  };

  // mini inline sparkline path
  const points = [24, 31, 28, 42, 38, 52, 47, 61, 58, 72, 68, 84];
  const maxP = Math.max(...points);
  const path = points.map((p, i) => `${(i / (points.length - 1)) * 100},${100 - (p / maxP) * 90}`).join(' ');

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Home</h1>
          <p className="text-[13px] text-[var(--fg-3)] mt-0.5">Welcome back, Dana. Here's what's happening across Green Leaf Co.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" icon="calendar">Last 30 days</Button>
          <Button size="sm" icon="plus">New campaign</Button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Revenue" value="$84,210" delta="+12.4%" icon="dollar-sign" />
        <StatCard label="Orders" value="1,248" delta="+8.2%" icon="shopping-bag" />
        <StatCard label="Active customers" value="6,410" delta="+3.1%" icon="users" />
        <StatCard label="Repeat rate" value="42%" delta="-0.8%" deltaTone="neg" icon="repeat" />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white rounded-[12px] border border-[var(--border-1)] p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-[14px] font-semibold">Revenue</div>
              <div className="text-[12px] text-[var(--fg-3)]">Daily, last 12 weeks</div>
            </div>
            <div className="flex gap-1 text-[12px]">
              {['7D', '30D', '90D', '12M'].map(l => (
                <button key={l} className={`px-2.5 py-1 rounded-md ${l === '90D' ? 'bg-[var(--gray-100)] text-[var(--fg-1)]' : 'text-[var(--fg-3)] hover:bg-[var(--gray-50)]'}`}>{l}</button>
              ))}
            </div>
          </div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-[180px]">
            <defs>
              <linearGradient id="spark-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--sticky-orange)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="var(--sticky-orange)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polyline points={path} fill="none" stroke="var(--sticky-orange)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            <polygon points={`${path} 100,100 0,100`} fill="url(#spark-grad)" />
          </svg>
          <div className="flex justify-between text-[11px] text-[var(--fg-3)] mt-1">
            {['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10','W11','W12'].map(w => <span key={w}>{w}</span>)}
          </div>
        </div>

        <div className="bg-white rounded-[12px] border border-[var(--border-1)] p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="text-[14px] font-semibold">Top campaigns</div>
            <button className="text-[12px] text-[var(--sticky-orange)]">View all</button>
          </div>
          <div className="flex flex-col gap-3">
            {[
              { name: 'Spring Flower Sale', tone: 'sent', metric: '38% open' },
              { name: 'Weekend 2-for-1', tone: 'sent', metric: '29% open' },
              { name: 'Loyalty boost blast', tone: 'scheduled', metric: 'Scheduled' },
              { name: 'Grand opening invite', tone: 'draft', metric: 'Draft' },
            ].map(c => (
              <div key={c.name} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-[var(--gray-50)] flex items-center justify-center">
                  <i data-lucide="megaphone" className="w-4 h-4 text-[var(--fg-3)]"></i>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium truncate">{c.name}</div>
                  <div className="text-[11px] text-[var(--fg-3)]">{c.metric}</div>
                </div>
                <Badge tone={c.tone}>{c.tone}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[12px] border border-[var(--border-1)] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-1)]">
          <div>
            <div className="text-[14px] font-semibold">Recent orders</div>
            <div className="text-[12px] text-[var(--fg-3)]">Live from your POS integrations</div>
          </div>
          <Button variant="outline" size="sm" icon="arrow-up-right">Open orders</Button>
        </div>
        <table className="w-full text-[13px]">
          <thead className="bg-[var(--gray-50)] text-[var(--fg-3)]">
            <tr>
              <th className="text-left font-medium px-5 py-2.5">Order</th>
              <th className="text-left font-medium px-5 py-2.5">Customer</th>
              <th className="text-left font-medium px-5 py-2.5">Items</th>
              <th className="text-left font-medium px-5 py-2.5">Total</th>
              <th className="text-left font-medium px-5 py-2.5">Status</th>
              <th className="text-right font-medium px-5 py-2.5">Placed</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} className="border-t border-[var(--border-1)] hover:bg-[var(--gray-50)]">
                <td className="px-5 py-3 font-medium">{o.id}</td>
                <td className="px-5 py-3">{o.customer}</td>
                <td className="px-5 py-3 text-[var(--fg-3)]">{o.items}</td>
                <td className="px-5 py-3">{o.total}</td>
                <td className="px-5 py-3"><Badge tone={statusTone[o.status]}>{o.status}</Badge></td>
                <td className="px-5 py-3 text-right text-[var(--fg-3)]">{o.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

Object.assign(window, { Dashboard });
