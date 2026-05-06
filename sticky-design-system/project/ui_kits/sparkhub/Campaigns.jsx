const Campaigns = () => {
  React.useEffect(() => { window.lucide?.createIcons(); });
  const [tab, setTab] = React.useState('All');

  const campaigns = [
    { name: 'Spring Flower Sale', channel: 'SMS', audience: '1,240', sent: 'Apr 14', open: '38%', click: '12%', status: 'sent' },
    { name: 'Weekend 2-for-1', channel: 'Email', audience: '3,810', sent: 'Apr 12', open: '29%', click: '7.2%', status: 'sent' },
    { name: 'Loyalty boost blast', channel: 'Push', audience: '2,205', sent: 'Apr 22', open: '—', click: '—', status: 'scheduled' },
    { name: 'Grand opening invite', channel: 'Email', audience: '—', sent: '—', open: '—', click: '—', status: 'draft' },
    { name: 'Lapsed VIP winback', channel: 'SMS', audience: '612', sent: 'Apr 22', open: '—', click: '—', status: 'queued' },
    { name: 'Last quarter newsletter', channel: 'Email', audience: '5,112', sent: 'Jan 30', open: '22%', click: '4.1%', status: 'archived' },
  ];
  const tabs = ['All', 'Sent', 'Scheduled', 'Draft', 'Archived'];
  const filtered = tab === 'All' ? campaigns : campaigns.filter(c => c.status === tab.toLowerCase());

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Campaigns</h1>
          <p className="text-[13px] text-[var(--fg-3)] mt-0.5">Blast SMS, email and push — all from one place.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" icon="upload">Import</Button>
          <Button size="sm" icon="plus">New campaign</Button>
        </div>
      </div>

      <div className="flex items-center gap-1 border-b border-[var(--border-1)]">
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`relative px-3 py-2 text-[13px] ${tab === t ? 'text-[var(--fg-1)] font-medium' : 'text-[var(--fg-3)] hover:text-[var(--fg-1)]'}`}>
            {t}
            {tab === t && <span className="absolute left-0 right-0 -bottom-px h-0.5 bg-[var(--sticky-orange)]"></span>}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2 pb-2">
          <div className="relative">
            <i data-lucide="search" className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--fg-4)]"></i>
            <input placeholder="Search" className="w-[200px] h-8 pl-8 pr-3 rounded-md bg-white border border-[var(--border-1)] text-[13px] focus:outline-none focus:border-[var(--sticky-orange)]" />
          </div>
          <button className="h-8 px-2.5 rounded-md border border-[var(--border-1)] bg-white text-[13px] flex items-center gap-1.5">
            <i data-lucide="filter" className="w-3.5 h-3.5"></i> Filter
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[12px] border border-[var(--border-1)] overflow-hidden">
        <table className="w-full text-[13px]">
          <thead className="bg-[var(--gray-50)] text-[var(--fg-3)]">
            <tr>
              <th className="text-left font-medium px-5 py-2.5">Campaign</th>
              <th className="text-left font-medium px-5 py-2.5">Channel</th>
              <th className="text-left font-medium px-5 py-2.5">Audience</th>
              <th className="text-left font-medium px-5 py-2.5">Sent</th>
              <th className="text-left font-medium px-5 py-2.5">Open</th>
              <th className="text-left font-medium px-5 py-2.5">Click</th>
              <th className="text-left font-medium px-5 py-2.5">Status</th>
              <th className="px-5 py-2.5"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.name} className="border-t border-[var(--border-1)] hover:bg-[var(--gray-50)]">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-md bg-[rgba(236,91,37,0.10)] text-[var(--sticky-orange)] flex items-center justify-center">
                      <i data-lucide="megaphone" className="w-3.5 h-3.5"></i>
                    </div>
                    <span className="font-medium">{c.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-[var(--fg-3)]">{c.channel}</td>
                <td className="px-5 py-3 text-[var(--fg-3)]">{c.audience}</td>
                <td className="px-5 py-3 text-[var(--fg-3)]">{c.sent}</td>
                <td className="px-5 py-3 tabular-nums">{c.open}</td>
                <td className="px-5 py-3 tabular-nums">{c.click}</td>
                <td className="px-5 py-3"><Badge tone={c.status} dot>{c.status}</Badge></td>
                <td className="px-5 py-3 text-right">
                  <button className="h-7 w-7 rounded-md hover:bg-[var(--gray-100)] flex items-center justify-center">
                    <i data-lucide="ellipsis" className="w-3.5 h-3.5"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

Object.assign(window, { Campaigns });
