// Shared mega-nav, embeddable on any sub-page.
// Set window._navBase = '../' (or '../../' for 2-deep pages) BEFORE loading this file.
// Mounts into <div id="mnav-root">.

(() => {
const base = window._navBase || '';

const NAV_MENUS = {
  Platform: {
    columns: [
      {
        title: 'Reach customers',
        items: [
          { icon: 'mail', label: 'Email campaigns', desc: 'Branded templates, A/B testing, deliverability tuned for cannabis senders.', href: `${base}email.html` },
          { icon: 'message-square', label: 'SMS & MMS', desc: 'TCPA-compliant, carrier-filtered, with dispensary-friendly shortcodes.', href: `${base}sms.html` },
          { icon: 'bell', label: 'Push notifications', desc: 'Geo-fenced, real-time, native in Apple & Google Wallet.', href: `${base}wallet.html` },
        ],
      },
      {
        title: 'Retain & grow',
        items: [
          { icon: 'wallet', label: 'Wallet loyalty', desc: 'True Apple & Google Wallet cards, not punch cards in disguise.', href: `${base}wallet.html` },
          { icon: 'sparkles', label: 'Playbooks · AI', desc: 'Sticky AI scans your POS and drafts the journey for you.', href: `${base}playbooks.html` },
          { icon: 'workflow', label: 'Journey Builder', desc: 'Visual automation: triggers, branches, delays, A/B forks.', href: `${base}journey-builder.html` },
          { icon: 'users', label: 'Segments & audiences', desc: 'Built on live POS data, no manual re-syncing required.', href: `${base}segments.html` },
        ],
      },
      {
        title: 'Operate',
        items: [
          { icon: 'bar-chart-3', label: 'Analytics', desc: 'Revenue attribution down to the SKU and staff rep.', href: `${base}pricing.html` },
          { icon: 'plug', label: 'Integrations', desc: '15+ POS, 10+ ESPs, plus a direct webhook layer.', href: `${base}pricing.html` },
          { icon: 'shield-check', label: 'Compliance', desc: 'I-502, AUMA, OMMA, and every state in between.', href: `${base}pricing.html` },
        ],
      },
    ],
    featured: { badge: 'Shipping soon', title: 'Playbooks · powered by Sticky AI', desc: 'AI reads your POS, finds the moments, and drafts the journey. You approve.', cta: 'See the magic', href: `${base}playbooks.html` },
  },
  Solutions: {
    columns: [
      {
        title: 'By dispensary size',
        items: [
          { icon: 'store', label: 'Single location', desc: 'Everything you need from day one, no setup fee.', href: `${base}solutions/single-location.html` },
          { icon: 'building-2', label: 'Multi-location (3–10)', desc: 'Shared lists, per-store creative, role-based access.', href: `${base}solutions/multi-location.html` },
          { icon: 'network', label: 'Enterprise (10+)', desc: 'SSO, rate limits, dedicated CSMs, sandbox.', href: `${base}solutions/enterprise.html` },
        ],
      },
      {
        title: 'Switching from',
        items: [
          { icon: 'repeat', label: 'SpringBig', desc: 'Free list + loyalty-balance migration in under 2 weeks.', href: `${base}solutions/switching-springbig.html` },
          { icon: 'repeat', label: 'Alpine IQ', desc: 'Match your AIQ contract, cut the cost by up to 60%.', href: `${base}solutions/switching-alpine-iq.html` },
          { icon: 'repeat', label: 'A generic ESP', desc: 'Move from Klaviyo, Mailchimp, or Attentive cleanly.', href: `${base}solutions/switching-generic-esp.html` },
        ],
      },
      {
        title: 'By POS',
        items: [
          { icon: 'plug-zap', label: 'Dutchie', desc: 'Real-time transaction & menu sync.', href: `${base}pricing.html` },
          { icon: 'plug-zap', label: 'Treez', desc: 'Treez Cloud native integration.', href: `${base}pricing.html` },
          { icon: 'plug-zap', label: 'Jane · Flowhub · Blaze', desc: 'Plus Cova, LeafLogix, Meadow, and more.', href: `${base}pricing.html` },
        ],
      },
    ],
    featured: { badge: 'Quiz', title: "Not sure which fits?", desc: "Answer two questions, we'll tell you exactly what plan you need.", cta: 'Take the 30-sec quiz', href: `${base}book-demo.html` },
  },
  Customers: {
    columns: [
      {
        title: 'Case studies',
        items: [
          { icon: 'trophy', label: 'Canopy Crossroads', desc: '11 stores · MI & OH · 4.2× return on every send.', href: `${base}customers/canopy-crossroads.html` },
          { icon: 'trophy', label: 'Terpwell Dispensary', desc: 'Portland, OR · 2.4× retention vs industry in 90 days.', href: `${base}customers/canopy-crossroads.html` },
          { icon: 'trophy', label: 'Field & Flower', desc: 'Denver, CO · Replaced Klaviyo + Zapier duct tape.', href: `${base}customers/canopy-crossroads.html` },
        ],
      },
      {
        title: 'Explore',
        items: [
          { icon: 'grid-3x3', label: 'All customer stories', desc: 'Filter by size, POS, and geography.', href: `${base}customers/canopy-crossroads.html` },
        ],
      },
      {
        title: 'Tools',
        items: [
          { icon: 'calculator', label: 'ROI calculator', desc: 'How much you\'d save vs SpringBig or AIQ.', href: `${base}pricing.html` },
          { icon: 'file-bar-chart', label: 'Benchmarks report', desc: '2026 dispensary retention & open-rate data.', href: `${base}gate.html?r=benchmarks-2026` },
          { icon: 'users-round', label: 'Operator community', desc: 'Private Slack for 600+ cannabis marketers.', href: `${base}book-demo.html` },
        ],
      },
    ],
    featured: { badge: 'Featured', title: '"Very easy yes."', desc: 'How Terpwell replaced 3 tools and boosted retention 2.4×.', cta: 'Read the story', href: `${base}customers/canopy-crossroads.html` },
  },
  Pricing: {
    columns: [
      {
        title: 'Plans',
        items: [
          { icon: 'sparkle', label: 'Essentials', desc: 'CA only · $399/mo · single location, email + SMS basics.', href: `${base}pricing.html` },
          { icon: 'zap', label: 'Growth', desc: '$599/mo · 50k emails included, Journey Builder, wallet loyalty.', href: `${base}pricing.html` },
          { icon: 'rocket', label: 'Scale', desc: '$999/mo · multi-store, priority support, advanced segments.', href: `${base}pricing.html` },
          { icon: 'crown', label: 'Enterprise', desc: 'Custom · SSO, sandbox, dedicated CSM, SLAs.', href: `${base}solutions/enterprise.html` },
        ],
      },
      {
        title: 'Compare & calculate',
        items: [
          { icon: 'list-checks', label: 'Compare all plans', desc: 'Full feature breakdown across tiers.', href: `${base}pricing.html` },
          { icon: 'calculator', label: 'ROI calculator', desc: "What you'd save vs your current tool.", href: `${base}pricing.html#credits` },
          { icon: 'receipt', label: 'Credit packs', desc: '1 credit = 15 emails, 1 SMS, or ½ MMS. Never expire.', href: `${base}pricing.html#credits` },
        ],
      },
    ],
    featured: { badge: 'Free', title: 'Migration is on us', desc: 'Switch from SpringBig or Alpine IQ at zero cost. Lists, balances, creative.', cta: 'Get a switch quote', href: `${base}book-demo.html` },
  },
  Resources: {
    columns: [
      {
        title: 'Learn',
        items: [
          { icon: 'life-buoy', label: 'Help Center', desc: '17 step-by-step product demos, 1&ndash;3 min each.', href: `${base}help-center.html` },
          { icon: 'graduation-cap', label: 'Sticky Academy', desc: 'Free certification for cannabis marketing operators.', href: `${base}help-center.html#academy` },
          { icon: 'award', label: 'Partner Program', desc: 'Certification track for agencies & consultants.', href: `${base}partner-program.html` },
          { icon: 'book-open', label: 'Blog', desc: 'Cannabis marketing playbooks, weekly.', href: `${base}blog/index.html` },
          { icon: 'calculator', label: 'ROI Calculator', desc: 'Estimate your 12-month lift, built on cohort data.', href: `${base}roi-calculator.html` },
        ],
      },
      {
        title: 'Build',
        items: [
          { icon: 'code', label: 'API docs', desc: 'REST + webhook reference (approval required).', href: `${base}api-docs.html` },
          { icon: 'terminal', label: 'Developer portal', desc: 'SDKs, sandboxes, and sample apps.', href: `${base}developers.html` },
          { icon: 'git-branch', label: 'Changelog', desc: 'Every ship, every week.', href: `${base}developers.html#changelog` },
        ],
      },
      {
        title: 'Support',
        items: [
          { icon: 'message-circle', label: 'Contact support', desc: 'Avg. first response: 8 minutes.', href: `${base}contact-support.html` },
          { icon: 'play-circle', label: 'Product walk-throughs', desc: 'Browse all 17 interactive demos.', href: `${base}help-center.html#library` },
          { icon: 'award', label: 'Become a Certified Coach', desc: 'For agencies & consultants serving dispensaries.', href: `${base}partner-program.html` },
        ],
      },
    ],
    featured: { badge: 'Report', title: '2026 Dispensary Benchmarks', desc: 'Median open rates, SMS CTR, and LTV across 1,400 stores.', cta: 'Download the PDF', href: `${base}gate.html?r=benchmarks-2026` },
  },
};

const MegaDropdown = ({ menuKey, menu, onClose }) => {
  React.useEffect(() => {
    window.lucide?.createIcons();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuKey, onClose]);

  return (
    <div className="absolute top-full left-0 right-0 z-40">
      <div className="fixed inset-0 top-[64px] bg-[#161518]/20 backdrop-blur-[2px]" onClick={onClose}></div>
      <div className="relative bg-white border-b border-[#EDEFF2] shadow-[0_18px_40px_-12px_rgba(17,24,28,0.12)]">
        <div className="max-w-[1240px] mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-1">
            {menu.columns.map(col => (
              <div key={col.title} className="flex flex-col gap-1">
                <div className="text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#898D94] mb-2 px-2">{col.title}</div>
                {col.items.map(item => (
                  <a key={item.label} href={item.href || '#'} className="group flex items-start gap-3 p-2 rounded-lg hover:bg-[#FAFAFB] transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-[#F4F4F6] group-hover:bg-[rgba(236,91,37,0.1)] flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                      <i data-lucide={item.icon} className="w-4 h-4 text-[#27272B] group-hover:text-[var(--sticky-orange)] transition-colors"></i>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-[#161518] leading-tight">{item.label}</div>
                      <div className="text-[12px] text-[#656971] leading-snug mt-0.5">{item.desc}</div>
                    </div>
                  </a>
                ))}
              </div>
            ))}
          </div>
          <a href={menu.featured.href || '#'} className="relative rounded-2xl overflow-hidden bg-[#161518] text-white p-6 flex flex-col justify-between group hover:ring-2 hover:ring-[var(--sticky-orange)] transition-all">
            <div className="absolute inset-0 opacity-30 pointer-events-none" style={{background:'radial-gradient(400px 200px at 100% 0%, rgba(236,91,37,0.5), transparent 60%)'}}></div>
            <div className="relative">
              <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.1em] font-semibold bg-[var(--sticky-orange)] px-2 py-1 rounded-full mb-4">{menu.featured.badge}</div>
              <div className="text-[20px] leading-[1.15] tracking-[-0.015em] font-medium mb-2">{menu.featured.title}</div>
              <div className="text-[13px] text-white/65 leading-snug">{menu.featured.desc}</div>
            </div>
            <div className="relative inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--sticky-orange)] mt-6 group-hover:gap-2.5 transition-all">
              {menu.featured.cta} <i data-lucide="arrow-right" className="w-3.5 h-3.5"></i>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

const MobileDrawer = ({ open, onClose }) => {
  const [expanded, setExpanded] = React.useState(null);
  React.useEffect(() => { window.lucide?.createIcons(); });
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div className="mnav-drawer lg:!hidden" data-open={open ? 'true' : 'false'} aria-hidden={!open}>
      <div className="flex items-center justify-between px-5 h-[64px] border-b border-[#EDEFF2]">
        <a href={`${base}index.html`} className="flex items-center gap-1.5">
          <img src={`${base}../assets/sticky-mark.png`} className="h-6 w-auto" alt="" />
          <span style={{fontFamily:'Margot,cursive',fontStyle:'italic'}} className="text-[28px] text-[#EC5B25] leading-none pb-0.5">sticky</span>
        </a>
        <button onClick={onClose} aria-label="Close menu" className="w-11 h-11 inline-flex items-center justify-center rounded-md hover:bg-[#F4F4F6]">
          <i data-lucide="x" className="w-5 h-5"></i>
        </button>
      </div>
      <div className="px-5 py-4">
        {Object.entries(NAV_MENUS).map(([key, menu]) => (
          <details key={key} open={expanded === key} onToggle={(e) => e.target.open && setExpanded(key)} className="group border-b border-[#EDEFF2]">
            <summary className="flex items-center justify-between py-4 cursor-pointer list-none text-[17px] font-medium text-[#161518]">
              {key}
              <i data-lucide="chevron-down" className="w-4 h-4 text-[#898D94] transition-transform group-open:rotate-180"></i>
            </summary>
            <div className="pb-4 flex flex-col gap-1">
              {menu.columns.flatMap(col => col.items).map(item => (
                <a key={item.label} href={item.href || '#'} className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#F4F4F6] active:bg-[#EDEFF2] transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-[#F4F4F6] flex items-center justify-center shrink-0 mt-0.5">
                    <i data-lucide={item.icon} className="w-4 h-4 text-[#27272B]"></i>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-medium text-[#161518] leading-tight">{item.label}</div>
                    <div className="text-[12.5px] text-[#656971] leading-snug mt-0.5">{item.desc}</div>
                  </div>
                </a>
              ))}
            </div>
          </details>
        ))}
        <div className="flex flex-col gap-2 pt-6">
          <a href={`${base}book-demo.html`} className="inline-flex items-center justify-center h-12 px-4 rounded-lg bg-white text-[#161518] border border-[#E6E8EB] font-medium text-[14px]">Book a demo</a>
          <a href={`${base}pricing.html`} className="inline-flex items-center justify-center h-12 px-4 rounded-lg bg-[#EC5B25] text-white font-medium text-[14px] gap-1.5">Start free <i data-lucide="arrow-right" className="w-4 h-4"></i></a>
          <a href={`${base}index.html`} className="inline-flex items-center justify-center h-12 px-4 rounded-lg text-[#27272B] hover:bg-[#F4F4F6] font-medium text-[14px]">Sign in</a>
        </div>
      </div>
    </div>
  );
};

const EmbedNav = () => {
  const [open, setOpen] = React.useState(null);
  const [drawer, setDrawer] = React.useState(false);

  React.useEffect(() => { window.lucide?.createIcons(); });

  React.useEffect(() => {
    if (!open) return;
    const onScroll = () => setOpen(null);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open]);

  // Detect active top-level section from current URL
  const path = window.location.pathname;
  const activeSection = Object.keys(NAV_MENUS).find(key => {
    if (key === 'Platform') return path.includes('email') || path.includes('sms') || path.includes('wallet') || path.includes('segments') || path.includes('journey');
    if (key === 'Solutions') return path.includes('solutions') || path.includes('switching');
    if (key === 'Customers') return path.includes('customers');
    if (key === 'Pricing') return path.includes('pricing');
    if (key === 'Resources') return path.includes('resources');
    return false;
  });

  return (
    <>
    <div className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-[#EDEFF2]" onMouseLeave={() => setOpen(null)}>
      <div className="max-w-[1240px] mx-auto px-[var(--container-x,24px)] h-[56px] lg:h-[64px] flex items-center gap-6 lg:gap-10 relative">
        <a href={`${base}index.html`} className="flex items-center gap-1.5 shrink-0">
          <img src={`${base}../assets/sticky-mark.png`} className="h-6 w-auto" alt="" />
          <span style={{fontFamily:'Margot,cursive',fontStyle:'italic'}} className="text-[26px] lg:text-[28px] text-[#EC5B25] leading-none pb-0.5">sticky</span>
        </a>
        <nav className="hidden lg:flex items-center gap-0.5 text-[14px] text-[#27272B]">
          {Object.keys(NAV_MENUS).map(l => (
            <button
              key={l}
              onMouseEnter={() => setOpen(l)}
              onClick={() => setOpen(open === l ? null : l)}
              className={`px-3 h-9 rounded-md hover:bg-[#F4F4F6] flex items-center gap-1 transition-colors ${(open === l || activeSection === l) ? 'bg-[#F4F4F6] text-[#161518]' : ''}`}>
              {l}
              <i data-lucide="chevron-down" className={`w-3.5 h-3.5 text-[#898D94] transition-transform ${open === l ? 'rotate-180' : ''}`}></i>
            </button>
          ))}
        </nav>
        <div className="ml-auto hidden lg:flex items-center gap-2 shrink-0">
          <a href={`${base}index.html`} className="inline-flex items-center justify-center h-9 px-3.5 text-[13px] rounded-md text-[#27272B] hover:bg-[#F4F4F6] font-medium transition-colors">Sign in</a>
          <a href={`${base}book-demo.html`} className="inline-flex items-center justify-center h-9 px-3.5 text-[13px] rounded-md bg-white text-[#161518] border border-[#E6E8EB] hover:bg-[#F8F9FA] font-medium transition-colors">Book a demo</a>
          <a href={`${base}pricing.html`} className="inline-flex items-center justify-center h-9 px-3.5 text-[13px] rounded-md bg-[#EC5B25] hover:bg-[#DA5B06] text-white font-medium transition-colors gap-1.5">Start free <i data-lucide="arrow-right" className="w-3.5 h-3.5"></i></a>
        </div>
        <div className="ml-auto flex lg:hidden items-center gap-1.5 shrink-0">
          <a href={`${base}pricing.html`} className="inline-flex items-center justify-center h-10 px-3 text-[13px] rounded-md bg-[#EC5B25] text-white font-medium gap-1">Start free</a>
          <button onClick={() => setDrawer(true)} aria-label="Open menu" className="w-11 h-11 inline-flex items-center justify-center rounded-md hover:bg-[#F4F4F6] active:bg-[#EDEFF2]">
            <i data-lucide="menu" className="w-5 h-5"></i>
          </button>
        </div>
      </div>
      {open && <MegaDropdown menuKey={open} menu={NAV_MENUS[open]} onClose={() => setOpen(null)} />}
    </div>
    <MobileDrawer open={drawer} onClose={() => setDrawer(false)} />
    </>
  );
};

const navRoot = document.getElementById('mnav-root');
if (navRoot) ReactDOM.createRoot(navRoot).render(<EmbedNav />);
})();
