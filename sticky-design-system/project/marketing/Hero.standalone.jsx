// Nav + Hero
const MNav = () => {
  const [open, setOpen] = React.useState(null);
  React.useEffect(() => window.lucide?.createIcons());
  return (
    <div className="sticky top-0 z-50 backdrop-blur-xl bg-white/75 border-b border-[#EDEFF2]">
      <div className="max-w-[1240px] mx-auto px-6 h-[64px] flex items-center gap-10">
        <a className="flex items-center gap-1.5">
          <img src={window.__resources.stickyMark} className="h-6 w-auto" alt="" />
          <span style={{fontFamily: 'Margot, cursive', fontStyle: 'italic'}} className="text-[28px] text-[var(--sticky-orange)] leading-none pb-0.5">sticky</span>
        </a>
        <nav className="flex items-center gap-1 text-[14px] text-[#27272B]">
          {['Platform', 'Solutions', 'Customers', 'Pricing', 'Resources'].map(l => (
            <button key={l} onClick={() => setOpen(open === l ? null : l)} className={`px-3 h-9 rounded-md hover:bg-[#F4F4F6] flex items-center gap-1 ${open === l ? 'bg-[#F4F4F6]' : ''}`}>
              {l}<i data-lucide="chevron-down" className="w-3.5 h-3.5 text-[#898D94]"></i>
            </button>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <MButton variant="ghost" size="sm">Sign in</MButton>
          <MButton variant="outline" size="sm" onClick={() => window.location.href='book-demo.html'}>Book a demo</MButton>
          <MButton variant="orange" size="sm" iconRight="arrow-right">Start free</MButton>
        </div>
      </div>
    </div>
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
      <div className="relative max-w-[1240px] mx-auto px-6 pt-20 pb-16">
        <div className="flex flex-col items-center text-center gap-7 max-w-[880px] mx-auto">
          <div className="inline-flex items-center gap-2 text-[12px] font-medium text-[#27272B] bg-white border border-[#E6E8EB] rounded-full pl-2 pr-3.5 py-1 shadow-[0_1px_2px_rgba(17,24,28,0.04)]">
            <span className="px-1.5 py-0.5 text-[10px] uppercase tracking-wider bg-[var(--sticky-orange)] text-white rounded-full">New</span>
            Journey Builder &amp; Push are live
            <i data-lucide="arrow-right" className="w-3 h-3 text-[#898D94]"></i>
          </div>

          <h1 className="text-[84px] leading-[0.96] tracking-[-0.035em] font-medium text-[#161518]" style={{textWrap: 'balance'}}>
            The marketing platform <br/>
            <span className="relative inline-block">
              <span style={{fontFamily: 'Margot, cursive', fontStyle: 'italic'}} className="text-[var(--sticky-orange)] text-[112px] align-middle pr-2">dispensaries</span>
            </span>
            {' '}are switching to.
          </h1>

          <p className="text-[20px] leading-[1.5] text-[#5F5F61] max-w-[640px]" style={{textWrap: 'pretty'}}>
            Email, SMS, push, and the industry&apos;s first true wallet-based loyalty, all driven by one Journey Builder. Built for cannabis. Priced like it shouldn&apos;t be.
          </p>

          <div className="flex items-center gap-3">
            <MButton variant="orange" size="lg" iconRight="arrow-right">Start free, no card</MButton>
            <MButton variant="outline" size="lg" icon="play">Watch the tour · 2 min</MButton>
          </div>

          <div className="flex items-center gap-6 text-[12px] text-[#656971] pt-2">
            <div className="flex items-center gap-1.5"><i data-lucide="check" className="w-3.5 h-3.5 text-[#0E8157]"></i> 14-day free trial</div>
            <div className="flex items-center gap-1.5"><i data-lucide="check" className="w-3.5 h-3.5 text-[#0E8157]"></i> Free migration from SpringBig &amp; AIQ</div>
            <div className="flex items-center gap-1.5"><i data-lucide="check" className="w-3.5 h-3.5 text-[#0E8157]"></i> Compliance-ready (I-502, AUMA, OMMA)</div>
          </div>
        </div>

        {/* Product composite */}
        <div className="mt-16 relative reveal">
          <HeroComposite />
        </div>
      </div>

      {/* logo ticker, dual-row marquee */}
      <div className="border-y border-[#EDEFF2] bg-white overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-6 py-5 flex flex-col gap-1">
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
    <div className="relative mx-auto" style={{maxWidth: 1100}}>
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
                <img src={window.__resources.stickyMark} className="h-4 w-auto" alt="" />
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
              <img src={window.__resources.stickyMark} className="h-5 w-auto brightness-0 invert opacity-90" alt="" />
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
  );
};

Object.assign(window, { MNav, Hero, HeroComposite, LogoTicker });
