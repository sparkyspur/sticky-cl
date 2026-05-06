// Nav + Hero
const NAV_MENUS = {
  Platform: {
    columns: [
      {
        title: 'Reach customers',
        items: [
          { icon: 'mail', label: 'Email campaigns', desc: 'Branded templates, A/B testing, deliverability tuned for cannabis senders.', href: 'email.html' },
          { icon: 'message-square', label: 'SMS & MMS', desc: 'TCPA-compliant, carrier-filtered, with dispensary-friendly shortcodes.', href: 'sms.html' },
          { icon: 'bell', label: 'Push notifications', desc: 'Geo-fenced, real-time, native in Apple & Google Wallet.', href: 'wallet.html' },
        ],
      },
      {
        title: 'Retain & grow',
        items: [
          { icon: 'wallet', label: 'Wallet loyalty', desc: 'True Apple & Google Wallet cards, not punch cards in disguise.' },
          { icon: 'sparkles', label: 'Playbooks · AI', desc: 'Sticky AI scans your POS and drafts the journey for you.', href: 'playbooks.html' },
          { icon: 'workflow', label: 'Journey Builder', desc: 'Visual automation: triggers, branches, delays, A/B forks.', href: 'journey-builder.html' },
          { icon: 'users', label: 'Segments & audiences', desc: 'Built on live POS data, no manual re-syncing required.', href: 'segments.html' },
        ],
      },
      {
        title: 'Operate',
        items: [
          { icon: 'bar-chart-3', label: 'Analytics', desc: 'Revenue attribution down to the SKU and staff rep.' },
          { icon: 'plug', label: 'Integrations', desc: '15+ POS, 10+ ESPs, plus a direct webhook layer.' },
          { icon: 'shield-check', label: 'Compliance', desc: 'I-502, AUMA, OMMA, and every state in between.' },
        ],
      },
    ],
    featured: { badge: 'Shipping soon', title: 'Playbooks · powered by Sticky AI', desc: 'AI reads your POS, finds the moments, and drafts the journey. You approve.', cta: 'See the magic', href: 'playbooks.html' },
  },
  Solutions: {
    columns: [
      {
        title: 'By dispensary size',
        items: [
          { icon: 'store', label: 'Single location', desc: 'Everything you need from day one, no setup fee.', href: 'solutions/single-location.html' },
          { icon: 'building-2', label: 'Multi-location (3–10)', desc: 'Shared lists, per-store creative, role-based access.', href: 'solutions/multi-location.html' },
          { icon: 'network', label: 'Enterprise (10+)', desc: 'SSO, rate limits, dedicated CSMs, sandbox.', href: 'solutions/enterprise.html' },
        ],
      },
      {
        title: 'Switching from',
        items: [
          { icon: 'repeat', label: 'SpringBig', desc: 'Free list + loyalty-balance migration in under 2 weeks.' },
          { icon: 'repeat', label: 'Alpine IQ', desc: 'Match your AIQ contract, cut the cost by up to 60%.' },
          { icon: 'repeat', label: 'A generic ESP', desc: 'Move from Klaviyo, Mailchimp, or Attentive cleanly.' },
        ],
      },
      {
        title: 'By POS',
        items: [
          { icon: 'plug-zap', label: 'Dutchie', desc: 'Real-time transaction & menu sync.' },
          { icon: 'plug-zap', label: 'Treez', desc: 'Treez Cloud native integration.' },
          { icon: 'plug-zap', label: 'Jane · Flowhub · Blaze', desc: 'Plus Cova, LeafLogix, Meadow, and more.' },
        ],
      },
    ],
    featured: { badge: 'Quiz', title: 'Not sure which fits?', desc: 'Answer two questions, we\'ll tell you exactly what plan you need.', cta: 'Take the 30-sec quiz' },
  },
  Customers: {
    columns: [
      {
        title: 'Case studies',
        items: [
          { icon: 'trophy', label: 'Canopy Crossroads', desc: '11 stores · MI & OH · 4.2× return on every send.', href: 'customers/canopy-crossroads.html' },
          { icon: 'trophy', label: 'Terpwell Dispensary', desc: 'Portland, OR · 2.4× retention vs industry in 90 days.', href: 'customers/canopy-crossroads.html' },
          { icon: 'trophy', label: 'Field & Flower', desc: 'Denver, CO · Replaced Klaviyo + Zapier duct tape.', href: 'customers/canopy-crossroads.html' },
        ],
      },
      {
        title: 'Explore',
        items: [
          { icon: 'grid-3x3', label: 'All customer stories', desc: 'Filter by size, POS, and geography.' },
          { icon: 'star', label: 'Reviews', desc: '4.9/5 on G2 · verified cannabis operators.' },
          { icon: 'map-pin', label: 'Customer map', desc: 'Who\'s running Sticky in your state.' },
        ],
      },
      {
        title: 'Tools',
        items: [
          { icon: 'calculator', label: 'ROI calculator', desc: 'How much you\'d save vs SpringBig or AIQ.' },
          { icon: 'file-bar-chart', label: 'Benchmarks report', desc: '2026 dispensary retention & open-rate data.' },
          { icon: 'users-round', label: 'Operator community', desc: 'Private Slack for 600+ cannabis marketers.' },
        ],
      },
    ],
    featured: { badge: 'Featured', title: '"Very easy yes."', desc: 'How Terpwell replaced 3 tools and boosted retention 2.4×.', cta: 'Read the story' },
  },
  Pricing: {
    columns: [
      {
        title: 'Plans',
        items: [
          { icon: 'sparkle', label: 'Essentials', desc: 'CA only · $399/mo · single location, email + SMS basics.', href: 'pricing.html' },
          { icon: 'zap', label: 'Growth', desc: '$599/mo · 50k emails included, Journey Builder, wallet loyalty.', href: 'pricing.html' },
          { icon: 'rocket', label: 'Scale', desc: '$999/mo · multi-store, priority support, advanced segments.', href: 'pricing.html' },
          { icon: 'crown', label: 'Enterprise', desc: 'Custom · SSO, sandbox, dedicated CSM, SLAs.', href: 'pricing.html' },
        ],
      },
      {
        title: 'Compare & calculate',
        items: [
          { icon: 'list-checks', label: 'Compare all plans', desc: 'Full feature breakdown across tiers.', href: 'pricing.html' },
          { icon: 'calculator', label: 'ROI calculator', desc: 'What you\'d save vs your current tool.', href: 'pricing.html#credits' },
          { icon: 'receipt', label: 'Credit packs', desc: '1 credit = 15 emails, 1 SMS, or ½ MMS. Never expire.', href: 'pricing.html#credits' },
        ],
      },
    ],
    featured: { badge: 'Free', title: 'Migration is on us', desc: 'Switch from SpringBig or Alpine IQ at zero cost. Lists, balances, creative.', cta: 'Get a switch quote' },
  },
  Resources: {
    columns: [
      {
        title: 'Learn',
        items: [
          { icon: 'life-buoy', label: 'Help Center', desc: '17 step-by-step product demos, 1–3 min each.', href: 'help-center.html' },
          { icon: 'graduation-cap', label: 'Sticky Academy', desc: 'Free certification for cannabis marketing operators.', href: 'help-center.html#academy' },
          { icon: 'award', label: 'Partner Program', desc: 'Certification track for agencies & consultants.', href: 'partner-program.html' },
          { icon: 'book-open', label: 'Blog', desc: 'Cannabis marketing playbooks, weekly.' },
        ],
      },
      {
        title: 'Build',
        items: [
          { icon: 'code', label: 'API docs', desc: 'REST + webhook reference.' },
          { icon: 'terminal', label: 'Developer portal', desc: 'SDKs, sandboxes, and sample apps.' },
          { icon: 'git-branch', label: 'Changelog', desc: 'Every ship, every week.' },
        ],
      },
      {
        title: 'Support',
        items: [
          { icon: 'message-circle', label: 'Contact support', desc: 'Avg. first response: 8 minutes.' },
          { icon: 'play-circle', label: 'Product walk-throughs', desc: 'Browse all 17 interactive demos.', href: 'help-center.html#library' },
          { icon: 'award', label: 'Become a Certified Coach', desc: 'For agencies & consultants serving dispensaries.', href: 'partner-program.html' },
        ],
      },
    ],
    featured: { badge: 'Report', title: '2026 Dispensary Benchmarks', desc: 'Median open rates, SMS CTR, and LTV across 1,400 stores.', cta: 'Download the PDF', href: 'gate.html?r=benchmarks-2026' },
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
    <div className="absolute top-full left-0 right-0 z-40 animate-in">
      {/* Backdrop */}
      <div className="fixed inset-0 top-[64px] bg-[#161518]/20 backdrop-blur-[2px]" onClick={onClose}></div>
      {/* Panel */}
      <div className="relative bg-white border-b border-[#EDEFF2] shadow-[0_18px_40px_-12px_rgba(17,24,28,0.12)]">
        <div className="max-w-[1240px] mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-1">
            {menu.columns.map(col => (
              <div key={col.title} className="flex flex-col gap-1">
                <div className="text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#898D94] mb-2 px-2">{col.title}</div>
                {col.items.map(item => (
                  <a key={item.label} href={item.href || '#'} className="mnav-item group flex items-start gap-3 p-2 rounded-lg transition-colors">
                    <div className="mnav-icon-box w-8 h-8 rounded-lg bg-[#F4F4F6] flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                      <i data-lucide={item.icon} className="mnav-icon w-4 h-4 text-[#27272B] transition-colors"></i>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-[#161518] leading-tight">{item.label}</div>
                      <div className="text-[12px] text-[#656971] leading-snug mt-0.5" style={{textWrap:'pretty'}}>{item.desc}</div>
                    </div>
                  </a>
                ))}
              </div>
            ))}
          </div>

          {/* Featured card */}
          <a href={menu.featured.href || '#'} className="relative rounded-2xl overflow-hidden bg-[#161518] text-white p-6 flex flex-col justify-between group hover:ring-2 hover:ring-[var(--sticky-orange)] transition-all">
            <div className="absolute inset-0 opacity-30 pointer-events-none" style={{
              background: 'radial-gradient(400px 200px at 100% 0%, rgba(236,91,37,0.5), transparent 60%)'
            }}></div>
            <div className="relative">
              <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.1em] font-semibold bg-[var(--sticky-orange)] px-2 py-1 rounded-full mb-4">
                {menu.featured.badge}
              </div>
              <div className="text-[20px] leading-[1.15] tracking-[-0.015em] font-medium mb-2" style={{textWrap:'balance'}}>{menu.featured.title}</div>
              <div className="text-[13px] text-white/65 leading-snug" style={{textWrap:'pretty'}}>{menu.featured.desc}</div>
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
  React.useEffect(() => { window.lucide?.createIcons(); });
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  return (
    <div className="mnav-drawer lg:!hidden" data-open={open ? 'true' : 'false'} aria-hidden={!open}>
      <div className="flex items-center justify-between px-5 h-[64px] border-b border-[#EDEFF2]">
        <a href="index.html" className="flex items-center gap-1.5">
          <img src="../assets/sticky-mark.png" className="h-6 w-auto" alt="" />
          <span style={{fontFamily: 'Margot, cursive', fontStyle: 'italic'}} className="text-[28px] text-[var(--sticky-orange)] leading-none pb-0.5">sticky</span>
        </a>
        <button onClick={onClose} aria-label="Close menu" className="w-11 h-11 inline-flex items-center justify-center rounded-md hover:bg-[#F4F4F6]">
          <i data-lucide="x" className="w-5 h-5"></i>
        </button>
      </div>
      <div className="px-5 py-4">
        {Object.entries(NAV_MENUS).map(([key, menu]) => (
          <details key={key} className="group border-b border-[#EDEFF2]">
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
          <a href="book-demo.html" className="inline-flex items-center justify-center h-12 px-4 rounded-lg bg-white text-[#161518] border border-[#E6E8EB] font-medium text-[14px]">Book a demo</a>
          <a href="pricing.html" className="inline-flex items-center justify-center h-12 px-4 rounded-lg bg-[#EC5B25] text-white font-medium text-[14px] gap-1.5">Start free <i data-lucide="arrow-right" className="w-4 h-4"></i></a>
          <a href="index.html" className="inline-flex items-center justify-center h-12 px-4 rounded-lg text-[#27272B] hover:bg-[#F4F4F6] font-medium text-[14px]">Sign in</a>
        </div>
      </div>
    </div>
  );
};

const MNav = () => {
  const [open, setOpen] = React.useState(null);
  const [drawer, setDrawer] = React.useState(false);
  const navRef = React.useRef(null);
  React.useEffect(() => window.lucide?.createIcons());

  React.useEffect(() => {
    if (!open) return;
    const onScroll = () => setOpen(null);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open]);

  return (
    <>
    <div ref={navRef} className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-[#EDEFF2]" onMouseLeave={() => setOpen(null)}>
      <div className="max-w-[1240px] mx-auto px-[var(--container-x,24px)] h-[56px] lg:h-[64px] flex items-center gap-6 lg:gap-10 relative">
        <a className="flex items-center gap-1.5 shrink-0">
          <img src="../assets/sticky-mark.png" className="h-6 w-auto" alt="" />
          <span style={{fontFamily: 'Margot, cursive', fontStyle: 'italic'}} className="text-[26px] lg:text-[28px] text-[var(--sticky-orange)] leading-none pb-0.5">sticky</span>
        </a>
        <nav className="hidden lg:flex items-center gap-0.5 text-[14px] text-[#27272B]">
          {Object.keys(NAV_MENUS).map(l => (
            <button
              key={l}
              onMouseEnter={() => setOpen(l)}
              onClick={() => setOpen(open === l ? null : l)}
              className={`mnav-btn px-3 h-9 rounded-md flex items-center gap-1 transition-colors text-[#27272B] ${open === l ? 'mnav-open text-[#161518]' : ''}`}>
              {l}
              <i data-lucide="chevron-down" className={`w-3.5 h-3.5 text-[#898D94] transition-transform ${open === l ? 'rotate-180' : ''}`}></i>
            </button>
          ))}
        </nav>
        <div className="ml-auto hidden lg:flex items-center gap-2 shrink-0">
          <MButton variant="ghost" size="sm">Sign in</MButton>
          <MButton variant="outline" size="sm" onClick={() => window.location.href='book-demo.html'}>Book a demo</MButton>
          <MButton variant="orange" size="sm" iconRight="arrow-right" onClick={() => window.location.href='pricing.html'}>Start free</MButton>
        </div>
        <div className="ml-auto flex lg:hidden items-center gap-1.5 shrink-0">
          <a href="pricing.html" className="inline-flex items-center justify-center h-10 px-3 text-[13px] rounded-md bg-[#EC5B25] text-white font-medium gap-1">Start free</a>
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

const Hero = () => {
  React.useEffect(() => window.lucide?.createIcons());
  return (
    <section className="relative overflow-hidden">
      {/* soft radial wash */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(1200px 500px at 50% -10%, rgba(236,91,37,0.12), transparent 60%)'
      }}></div>
      <div className="relative container-page pt-12 md:pt-20 pb-12 md:pb-16">
        <div className="flex flex-col items-center text-center gap-5 md:gap-7 max-w-[880px] mx-auto">
          <a href="changelog.html" className="inline-flex items-center gap-2 text-[12px] font-medium text-[#27272B] bg-white border border-[#E6E8EB] rounded-full pl-2 pr-3.5 py-1 shadow-[0_1px_2px_rgba(17,24,28,0.04)] hover:border-[#161518] hover:shadow-[0_4px_12px_-4px_rgba(17,24,28,0.12)] transition-all">
            <span className="px-1.5 py-0.5 text-[10px] uppercase tracking-wider bg-[var(--sticky-orange)] text-white rounded-full">New</span>
            <span className="hidden sm:inline">Journey Builder &amp; Push are live</span>
            <span className="sm:hidden">Journey Builder is live</span>
            <i data-lucide="arrow-right" className="w-3 h-3 text-[#898D94]"></i>
          </a>

          <h1 className="t-display-xl text-[#161518]" style={{textWrap: 'balance'}}>
            The marketing platform <br className="hidden sm:inline"/>
            <span style={{fontFamily: 'Margot, cursive', fontStyle: 'italic'}} className="text-[var(--sticky-orange)] align-middle pr-2 t-margot-xl">dispensaries</span>
            {' '}are switching to.
          </h1>

          <p className="t-lead text-[#5F5F61] max-w-[640px]" style={{textWrap: 'pretty'}}>
            Email, SMS, push, and the industry&apos;s first true wallet-based loyalty, all driven by one Journey Builder. Built for cannabis. Priced like it shouldn&apos;t be.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <MButton variant="orange" size="lg" iconRight="arrow-right" className="w-full sm:w-auto">Start free, no card</MButton>
            <MButton variant="outline" size="lg" icon="play" className="w-full sm:w-auto">Watch the tour · 2 min</MButton>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-2 sm:gap-x-6 sm:gap-y-2 text-[12px] text-[#656971] pt-2">
            <div className="flex items-center gap-1.5"><i data-lucide="check" className="w-3.5 h-3.5 text-[#0E8157]"></i> 14-day free trial</div>
            <div className="flex items-center gap-1.5"><i data-lucide="check" className="w-3.5 h-3.5 text-[#0E8157]"></i> Free migration from SpringBig &amp; AIQ</div>
            <div className="flex items-center gap-1.5"><i data-lucide="check" className="w-3.5 h-3.5 text-[#0E8157]"></i> Compliance-ready (I-502, AUMA, OMMA)</div>
          </div>
        </div>

        {/* Product composite */}
        <div className="mt-10 md:mt-16 relative reveal">
          <HeroComposite />
        </div>
      </div>

      {/* logo ticker, dual-row marquee */}
      <div className="border-y border-[#EDEFF2] bg-white overflow-hidden">
        <div className="container-page py-5 flex flex-col gap-1">
          <div className="text-center text-[11px] uppercase tracking-[0.12em] text-[#898D94] mb-2">Trusted by 1,400+ dispensaries across North America</div>
        </div>
        <LogoTicker />
      </div>
    </section>
  );
};

const LOGOS = [
  'Green Leaf Co.', 'High·Line', 'Emerald Row', 'The Bloom', 'Kindred Cannabis',
  'Terpwell', 'Foxtrot Farms', 'Northstar', 'Canopy Crossroads', 'Moonrise',
  'Field & Flower', 'Sungrown', 'Ember House', 'Pacifica Greens', 'Maple Leaf Rx',
  'Honeydew Co.', 'The Garden', 'Root & Stem', 'Dusk Collective', 'Verdant',
];

const LogoTicker = () => {
  return (
    <div className="relative py-4" style={{
      maskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
      WebkitMaskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
    }}>
      <div className="flex gap-12 ticker-track whitespace-nowrap">
        {[...LOGOS, ...LOGOS].map((n, i) => (
          <span key={i} className="text-[20px] font-medium tracking-tight text-[#656971] opacity-80 flex items-center gap-3 shrink-0">
            <span className="w-1 h-1 rounded-full bg-[#C6CED6]"></span>{n}
          </span>
        ))}
      </div>
    </div>
  );
};

const HeroComposite = () => {
  return (
    <>
    {/* Mobile-only composite: phone-first, no dashboard mock */}
    <div className="md:hidden relative mx-auto max-w-[420px] flex flex-col items-center gap-4">
      <div className="w-[220px] rounded-[28px] bg-[#161518] p-1.5 shadow-[0_30px_70px_-10px_rgba(17,24,28,0.35)]">
        <div className="rounded-[22px] bg-white overflow-hidden">
          <div className="bg-[var(--sticky-orange)] aspect-[9/10] p-4 flex flex-col justify-between text-white">
            <div className="flex items-center justify-between">
              <img src="../assets/sticky-mark.png" className="h-5 w-auto brightness-0 invert opacity-90" alt="" />
              <span className="text-[10px] uppercase tracking-wider opacity-80">Sticky Card</span>
            </div>
            <div>
              <div className="text-[11px] opacity-80">Green Leaf Co.</div>
              <div className="text-[18px] font-medium" style={{fontFamily: 'Margot, cursive', fontStyle: 'italic'}}>Dana</div>
              <div className="mt-3 flex items-center gap-1">
                {Array.from({length: 10}).map((_, i) => (
                  <div key={i} className={`w-4 h-4 rounded-full border-2 border-white ${i < 7 ? 'bg-white' : ''}`}></div>
                ))}
              </div>
              <div className="text-[10px] opacity-80 mt-2">7/10 to next reward</div>
            </div>
          </div>
          <div className="p-2.5">
            <div className="text-[11px] font-medium">+250 pts · Spring Flower Sale</div>
            <div className="text-[10px] text-[#898D94]">Tap to redeem in-store</div>
          </div>
        </div>
      </div>
      <div className="w-full max-w-[300px] bg-white rounded-2xl border border-[#E6E8EB] shadow-[0_20px_50px_-10px_rgba(17,24,28,0.18)] p-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-full bg-[var(--sticky-orange)] text-white flex items-center justify-center">
            <i data-lucide="message-square" className="w-3.5 h-3.5"></i>
          </div>
          <div>
            <div className="text-[11px] font-medium">SMS · Green Leaf</div>
            <div className="text-[10px] text-[#898D94]">Delivered · 11:02 AM</div>
          </div>
        </div>
        <div className="bg-[#F4F4F6] rounded-xl rounded-bl-sm px-3 py-2 text-[12px] leading-snug">
          Hey Dana, your fav Blue Dream is back 🌿 Tap to grab 15% off tonight only.
        </div>
        <div className="mt-2 text-[10px] text-[#0E8157] flex items-center gap-1">
          <i data-lucide="trending-up" className="w-3 h-3"></i> 22% CTR · 4.8x ROAS
        </div>
      </div>
    </div>

    {/* Tablet+ composite (original) */}
    <div className="hidden md:block relative mx-auto" style={{maxWidth: 1100}}>
      {/* Dashboard card, modeled on the real SparkHub screenshots */}
      <div className="bg-white rounded-[16px] border border-[#E6E8EB] shadow-[0_30px_80px_-20px_rgba(17,24,28,0.18),0_8px_24px_-8px_rgba(17,24,28,0.08)] overflow-hidden">
        {/* chrome */}
        <div className="h-9 border-b border-[#EDEFF2] bg-[#FAFAFB] flex items-center gap-1.5 px-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]"></span>
          <div className="mx-auto text-[11px] text-[#898D94]">app.sticky.co / campaigns</div>
        </div>
        <div className="grid grid-cols-[180px_1fr] min-h-[460px] bg-white">
          {/* Sidebar, matches real app: workspace switcher + nav + sub-nav + user card */}
          <div className="border-r border-[#EDEFF2] bg-white flex flex-col justify-between text-[12px]">
            <div className="p-2.5 flex flex-col gap-0.5">
              {/* workspace switcher */}
              <div className="flex items-center gap-2 px-2 py-1.5 rounded-md border border-transparent hover:bg-[#F4F4F6]">
                <img src="../assets/sticky-mark.png" className="h-4 w-auto" alt="" />
                <span className="font-semibold text-[12.5px] truncate">Canopy Crossroads</span>
                <i data-lucide="chevrons-up-down" className="w-3 h-3 ml-auto text-[#898D94]"></i>
              </div>
              <div className="h-1"></div>
              {[
                ['home','Home', false, null],
                ['users','Customers', false, null],
                ['send','Campaigns', true, ['Campaign Blasts','Templates']],
                ['gift','Loyalty', false, null],
                ['settings','Settings', false, null],
              ].map(([i,l,a,subs]) => (
                <React.Fragment key={l}>
                  <div className={`flex items-center gap-2 px-2 py-1.5 rounded-md ${a ? 'text-[#161518] font-semibold' : 'text-[#27272B]'}`}>
                    <i data-lucide={i} className="w-3.5 h-3.5"></i>
                    <span>{l}</span>
                    {subs && <i data-lucide="chevron-down" className="w-3 h-3 ml-auto text-[#898D94]"></i>}
                  </div>
                  {subs && a && subs.map((s, si) => (
                    <div key={s} className={`flex items-center gap-2 ml-4 pl-2 py-1.5 rounded-md ${si === 0 ? 'bg-[rgba(236,91,37,0.10)] text-[#161518] font-medium' : 'text-[#27272B]'}`}>
                      <i data-lucide={si === 0 ? 'megaphone' : 'file-text'} className="w-3 h-3"></i>
                      <span>{s}</span>
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>
            {/* user card */}
            <div className="p-2.5 border-t border-[#EDEFF2] flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[var(--sticky-orange)] text-white text-[10px] font-semibold flex items-center justify-center">CC</div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-medium truncate">Canopy Support</div>
                <div className="text-[10px] text-[#898D94] truncate">support@canopy.co</div>
              </div>
              <i data-lucide="ellipsis-vertical" className="w-3 h-3 text-[#898D94]"></i>
            </div>
          </div>

          {/* Main */}
          <div className="flex flex-col bg-white">
            {/* top utility bar */}
            <div className="h-10 border-b border-[#EDEFF2] flex items-center gap-3 px-4">
              <i data-lucide="panel-left" className="w-3.5 h-3.5 text-[#898D94]"></i>
              <div className="relative flex-1 max-w-[320px]">
                <i data-lucide="search" className="w-3 h-3 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#898D94]"></i>
                <div className="h-6 pl-7 pr-2 rounded-md bg-[#F4F4F6] flex items-center text-[11px] text-[#898D94] justify-between">
                  Search contacts...
                  <span className="text-[9px] bg-white border border-[#E6E8EB] rounded px-1 py-px">⌘K</span>
                </div>
              </div>
              <div className="ml-auto relative">
                <i data-lucide="bell" className="w-3.5 h-3.5 text-[#27272B]"></i>
                <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[#EC5B25]"></span>
              </div>
            </div>
            {/* page */}
            <div className="p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="text-[20px] font-semibold tracking-tight">All Campaigns</div>
                <div className="flex items-center gap-1.5">
                  <div className="h-7 px-2.5 border border-[#E6E8EB] rounded-md text-[11px] flex items-center gap-1.5 text-[#27272B]"><i data-lucide="file-text" className="w-3 h-3"></i>Templates</div>
                  <div className="h-7 px-2.5 border border-[#E6E8EB] rounded-md text-[11px] flex items-center gap-1.5 text-[#27272B]"><i data-lucide="list" className="w-3 h-3"></i>List</div>
                  <div className="h-7 px-2.5 rounded-md text-[11px] font-medium flex items-center gap-1.5 text-white whitespace-nowrap bg-[var(--sticky-orange)]">Create campaign</div>
                </div>
              </div>
              {/* search + filter row */}
              <div className="flex items-center gap-2">
                <div className="h-7 flex-1 bg-white border border-[#E6E8EB] rounded-md flex items-center px-2.5 gap-1.5 text-[11px] text-[#898D94]">
                  <i data-lucide="search" className="w-3 h-3"></i>Search campaigns...
                </div>
                <div className="h-7 px-2.5 border border-[#E6E8EB] rounded-md text-[11px] flex items-center gap-1.5 text-[#27272B]">All <i data-lucide="chevron-down" className="w-3 h-3"></i></div>
                <div className="h-7 px-2.5 border border-[#E6E8EB] rounded-md text-[11px] flex items-center gap-1.5 text-[#27272B]"><i data-lucide="filter" className="w-3 h-3"></i>Filters</div>
              </div>
              {/* table */}
              <div className="border border-[#E6E8EB] rounded-md overflow-hidden">
                <div className="grid grid-cols-[1.4fr_0.6fr_0.7fr_0.9fr_0.7fr_0.7fr_0.7fr] items-center h-7 px-3 bg-[#FAFAFB] border-b border-[#EDEFF2] text-[10px] text-[#898D94] font-medium">
                  <div>Name</div><div>Type</div><div>Status</div><div>Sent Date</div><div>Opens</div><div>Open %</div><div>Revenue</div>
                </div>
                {[
                  ['4/20 Kickoff','EMAIL','sent','Apr 16, 2026','2,069','24.6%','$18,072'],
                  ['4/20 Countdown','EMAIL','sent','Apr 10, 2026','2,015','22.1%','$14,826'],
                  ['4/20 Email Blast','EMAIL','sent','Apr 7, 2026','1,999','22.7%','$8,754'],
                  ['Weekend 2-for-1','SMS','sent','Apr 5, 2026','1,442','31.2%','$6,104'],
                  ['Loyalty boost','PUSH','draft','-','-','-','$0'],
                ].map(([name,type,st,date,op,pct,rev], i) => (
                  <div key={i} className="grid grid-cols-[1.4fr_0.6fr_0.7fr_0.9fr_0.7fr_0.7fr_0.7fr] items-center h-8 px-3 border-b border-[#EDEFF2] last:border-0 text-[11px]">
                    <div className="font-medium">{name}</div>
                    <div className="text-[10px] text-[#656971] tracking-wider">{type}</div>
                    <div>
                      {st === 'sent' && <span className="inline-block px-1.5 py-0.5 text-[9px] rounded bg-[#047857] text-white font-semibold">Sent</span>}
                      {st === 'draft' && <span className="inline-block px-1.5 py-0.5 text-[9px] rounded bg-[#161518] text-white font-semibold">Draft</span>}
                    </div>
                    <div className="text-[#656971]">{date}</div>
                    <div className="tabular-nums">{op}</div>
                    <div className="tabular-nums">{pct}</div>
                    <div className="tabular-nums font-medium">{rev}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating phone */}
      <div data-parallax="-0.04" className="parallax absolute -right-6 -bottom-6 w-[220px] rounded-[28px] bg-[#161518] p-1.5 shadow-[0_30px_70px_-10px_rgba(17,24,28,0.35)] hidden md:block">
        <div className="rounded-[22px] bg-white overflow-hidden">
          <div className="bg-[var(--sticky-orange)] aspect-[9/10] p-4 flex flex-col justify-between text-white">
            <div className="flex items-center justify-between">
              <img src="../assets/sticky-mark.png" className="h-5 w-auto brightness-0 invert opacity-90" alt="" />
              <span className="text-[10px] uppercase tracking-wider opacity-80">Sticky Card</span>
            </div>
            <div>
              <div className="text-[11px] opacity-80">Green Leaf Co.</div>
              <div className="text-[18px] font-medium" style={{fontFamily: 'Margot, cursive', fontStyle: 'italic'}}>Dana</div>
              <div className="mt-3 flex items-center gap-1">
                {Array.from({length: 10}).map((_, i) => (
                  <div key={i} className={`w-4 h-4 rounded-full border-2 border-white ${i < 7 ? 'bg-white' : ''}`}></div>
                ))}
              </div>
              <div className="text-[10px] opacity-80 mt-2">7/10 to next reward</div>
            </div>
          </div>
          <div className="p-2.5">
            <div className="text-[11px] font-medium">+250 pts · Spring Flower Sale</div>
            <div className="text-[10px] text-[#898D94]">Tap to redeem in-store</div>
          </div>
        </div>
      </div>

      {/* Floating SMS */}
      <div data-parallax="0.06" className="parallax absolute -left-6 bottom-10 w-[260px] bg-white rounded-2xl border border-[#E6E8EB] shadow-[0_20px_50px_-10px_rgba(17,24,28,0.22)] p-3 hidden md:block">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-full bg-[var(--sticky-orange)] text-white flex items-center justify-center">
            <i data-lucide="message-square" className="w-3.5 h-3.5"></i>
          </div>
          <div>
            <div className="text-[11px] font-medium">SMS &middot; Green Leaf</div>
            <div className="text-[10px] text-[#898D94]">Delivered · 11:02 AM</div>
          </div>
        </div>
        <div className="bg-[#F4F4F6] rounded-xl rounded-bl-sm px-3 py-2 text-[12px] leading-snug">
          Hey Dana, your fav Blue Dream is back 🌿 Tap to grab 15% off tonight only: grnleaf.co/bd
        </div>
        <div className="mt-2 text-[10px] text-[#0E8157] flex items-center gap-1">
          <i data-lucide="trending-up" className="w-3 h-3"></i> 22% CTR · 4.8x ROAS
        </div>
      </div>
    </div>
    </>
  );
};

Object.assign(window, { MNav, Hero, HeroComposite, LogoTicker });
