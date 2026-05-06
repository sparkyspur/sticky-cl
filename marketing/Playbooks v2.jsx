/* Playbooks.jsx, main page composition */

const PLAYBOOKS = [
  {
    id: 'wake-bake',
    name: 'Wake & Bake',
    emoji: '☀️',
    accent: '#FBA94A',
    portraitTone: 'warm',
    portraitSrc: '../assets/people/wake-bake.jpg',
    portraitLabel: 'wake & bake regular',
    tagline: 'Your 7am crowd, perfectly fed',
    insight: '127 customers walk in within 20 min of opening. 84% of them only buy flower.',
    audience: '127 early-bird flower buyers',
    trigger: 'POS visit between 7:00–9:30am, 3+ times in 60 days',
    sequence: [
      { ch: 'email', t: 'Day 0 · 6:45am', copy: 'Sunrise menu, your favorites are ready' },
      { ch: 'sms',   t: 'Day 0 · 6:55am', copy: '☀️ Doors at 7. Pair your flower with a Recess seltzer, 15% off today only.' },
      { ch: 'push',  t: 'Day 2 · 6:50am', copy: 'You missed yesterday, your strain is still in stock' },
      { ch: 'email', t: 'Day 5 · 7:10am', copy: 'Three pre-rolls that pair with your usual GG#4' },
    ],
    outcome: { lift: '+34%', metric: 'avg ticket', detail: 'in 21 days' },
  },
  {
    id: 'weekend-warriors',
    name: 'Weekend Warriors',
    emoji: '🌲',
    accent: '#7BC95C',
    portraitTone: 'green',
    portraitSrc: '../assets/people/weekend.jpg',
    portraitLabel: 'friday bulk buyer',
    tagline: 'Stocking up before Friday hits',
    insight: '380 customers buy 2× their normal cart on Fridays, but only when they remember.',
    audience: '380 Friday-bulk buyers',
    trigger: 'Fri purchase ≥1.8× weekly avg, 2+ times in 90 days',
    sequence: [
      { ch: 'email', t: 'Thu · 5pm',     copy: 'The weekend stash list, restock before Friday rush' },
      { ch: 'sms',   t: 'Fri · 11am',    copy: 'Friday party kit: 1/8 + pre-rolls + edibles bundle, $20 off' },
      { ch: 'push',  t: 'Fri · 4pm',     copy: 'Doors close at 9. Your usual is bagged.' },
    ],
    outcome: { lift: '+28%', metric: 'Friday GMV', detail: 'across 11 stores' },
  },
  {
    id: 'chill-nights',
    name: 'Chill Nights',
    emoji: '🌙',
    accent: '#8E7CFF',
    portraitTone: 'violet',
    portraitSrc: '../assets/people/chill.jpg',
    portraitLabel: 'evening indica buyer',
    tagline: 'Indica heads after sundown',
    insight: 'Your indica buyers shop after 7pm. They never see your evening offers.',
    audience: '612 evening indica buyers',
    trigger: '70%+ of past 6 purchases are indica/hybrid-leaning',
    sequence: [
      { ch: 'sms',   t: 'Day 0 · 7:30pm', copy: 'Wind-down bundle: Granddaddy Purp + a 5mg gummy. $8 off, tonight only.' },
      { ch: 'push',  t: 'Day 3 · 8:15pm', copy: 'New CBN tincture in, pairs with your usual nightcap strain' },
      { ch: 'email', t: 'Day 7 · 6:00pm', copy: 'Three indicas your taste twin tried last week' },
    ],
    outcome: { lift: '+19%', metric: 'evening visits', detail: 'after 4 weeks' },
  },
  {
    id: 'on-the-go',
    name: 'On-the-Go Hits',
    emoji: '⚡',
    accent: '#5BB6FF',
    portraitTone: 'cool',
    portraitSrc: '../assets/people/on-the-go.jpg',
    portraitLabel: 'lunch-break vape buyer',
    tagline: 'Discreet, fast, on a schedule',
    insight: '218 buyers grab disposables on lunch breaks. They\'ve never bought a pre-roll.',
    audience: '218 commuter / lunch-hour buyers',
    trigger: 'Avg dwell time <4 min, 60%+ purchases are vapes/dispos',
    sequence: [
      { ch: 'push',  t: 'Day 0 · 11:50am', copy: 'In and out in 4 min, your usual is at the front counter' },
      { ch: 'sms',   t: 'Day 2 · 12:10pm', copy: 'New mini pre-rolls (5-pack), same vibe, even more portable' },
      { ch: 'email', t: 'Day 5 · 11:00am', copy: 'A 2-min menu for the 12-min lunch break' },
    ],
    outcome: { lift: '+22%', metric: 'cross-category trial', detail: '90-day study' },
  },
  {
    id: 'birthday-week',
    name: 'Birthday Week',
    emoji: '🎂',
    accent: '#EC5B25',
    portraitTone: 'sand',
    portraitSrc: '../assets/people/birthday.jpg',
    portraitLabel: 'loyalty member',
    tagline: 'Treat them like a regular, even at scale',
    insight: 'Birthday is your single highest-converting trigger, 6× normal redemption.',
    audience: 'Every loyalty member, in their birthday week',
    trigger: '7 days before birthday on file',
    sequence: [
      { ch: 'email', t: '−7 days · 9am',  copy: 'A little something, pick your gift this week' },
      { ch: 'wallet',t: '−7 days · 9am',  copy: 'Birthday pass: free 1g + double points all week' },
      { ch: 'sms',   t: 'Birthday · 10am',copy: '🎂 Today only, anything you want, on us up to $40.' },
      { ch: 'push',  t: '+1 day · 6pm',   copy: 'Your gift expires Sunday, claim it now' },
    ],
    outcome: { lift: '6.1×', metric: 'redemption rate', detail: 'vs untargeted' },
  },
];

function Playbooks({ t, setTweak }) {
  return (
    <div className="relative">
      <Hero variant={t.heroVariant} tone={t.tone} showEmbers={t.showEmbers && t.theme !== 'light'} theme={t.theme} />
      <ScanSection />
      <PlaybookGallery showPortraits={t.showPortraits} />
      {t.showPortraits && <RegularsStrip />}
      <Compliance />
      <DealerSection theme={t.theme} showPortraits={t.showPortraits} />
      <ClosingCTA />
      <Footer />

      <TweaksPanel>
        <TweakSection label="Page theme" />
        <TweakRadio label="Mode" value={t.theme}
                    options={['dark','light','gradient']}
                    onChange={(v) => setTweak('theme', v)} />
        <TweakSection label="Hero treatment" />
        <TweakRadio label="Variant" value={t.heroVariant}
                    options={['people','orb','liveScan']}
                    onChange={(v) => setTweak('heroVariant', v)} />
        <TweakSection label="Human element" />
        <TweakToggle label="Show people imagery" value={t.showPortraits}
                     onChange={(v) => setTweak('showPortraits', v)} />
        <TweakSection label="Copy tone" />
        <TweakRadio label="Voice" value={t.tone}
                    options={['magical','warm','direct']}
                    onChange={(v) => setTweak('tone', v)} />
        <TweakSection label="Atmosphere" />
        <TweakToggle label="Floating embers" value={t.showEmbers}
                     onChange={(v) => setTweak('showEmbers', v)} />
        <TweakSection label="Color" />
        <TweakColor label="Accent" value={t.accent}
                    onChange={(v) => setTweak('accent', v)} />
      </TweaksPanel>
    </div>
  );
}

/* ── HERO ─────────────────────────────────────────────────────────── */
const HERO_COPY = {
  magical: {
    eyebrow: 'Sticky Playbooks · Powered by Sticky AI',
    headline: ['The marketing that ', 'finds itself.'],
    sub: "Sticky reads your POS, watches your customers' patterns, and quietly stitches together the right message at the right moment, so the magic happens whether you have time for it or not.",
  },
  warm: {
    eyebrow: 'Sticky Playbooks',
    headline: ['Marketing that knows ', 'your regulars.'],
    sub: 'You can\'t remember every customer\'s favorite strain. We can. Sticky watches every order, every visit, and quietly sets up campaigns that feel personal, because they are.',
  },
  direct: {
    eyebrow: 'Sticky Playbooks',
    headline: ['Auto-generated journeys ', 'for every customer pattern.'],
    sub: 'Sticky AI scans your POS, finds the segments worth marketing to, and ships the email, SMS, push, and wallet flow. You approve. They convert.',
  },
};

function Hero({ variant, tone, showEmbers, theme }) {
  const c = HERO_COPY[tone] || HERO_COPY.magical;
  const v = ['people','orb','liveScan'].includes(variant) ? variant : 'people';
  const isLight = theme === 'light';
  return (
    <section className="relative overflow-hidden">
      {!isLight && <div className="stars"></div>}
      {!isLight && <div className="grain"></div>}
      {showEmbers && <Embers />}

      <div className="relative max-w-[1280px] mx-auto px-5 md:px-6 pt-16 md:pt-24 pb-20 md:pb-32">
        <div className="reveal">
          <div className="eyebrow mb-6">{c.eyebrow}</div>
        </div>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
          <div>
            <h1 className="t-display reveal reveal-d1" style={{textWrap:'balance', color:'var(--fg)'}}>
              {c.headline[0]}<span className="shimmer italic" style={{fontFamily:'Inter Tight'}}>{c.headline[1]}</span>
            </h1>
            <p className="body-lg max-w-[560px] mt-7 reveal reveal-d2" style={{textWrap:'pretty'}}>
              {c.sub}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-9 reveal reveal-d3 hero-cta-row">
              <a href="book-demo.html" className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-[var(--o)] text-white text-[14.5px] font-medium hover:bg-[#DA5B06] transition-colors shadow-[0_0_40px_rgba(236,91,37,0.4)]">
                See it on your POS <i data-lucide="arrow-right" className="w-4 h-4"></i>
              </a>
              <a href="#gallery" className="inline-flex items-center gap-2 h-12 px-6 rounded-full text-[14.5px] font-medium transition-colors"
                 style={{background:'var(--surface-2)', border:'1px solid var(--border-strong)', color:'var(--fg)'}}>
                Browse the playbooks
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5 mt-8 reveal reveal-d4 text-[12.5px]" style={{color:'var(--fg-soft)'}}>
              <span className="inline-flex items-center gap-1.5"><i data-lucide="check" className="w-3.5 h-3.5 text-[var(--ember)]"></i> Approve every send before it ships</span>
              <span className="inline-flex items-center gap-1.5"><i data-lucide="check" className="w-3.5 h-3.5 text-[var(--ember)]"></i> Quiet-hours & opt-ins automatic</span>
              <span className="inline-flex items-center gap-1.5"><i data-lucide="check" className="w-3.5 h-3.5 text-[var(--ember)]"></i> Live POS sync</span>
            </div>
          </div>

          <div className="relative h-[420px] md:h-[520px] reveal reveal-d2 hidden sm:block">
            {v === 'people' && <HeroPeople />}
            {v === 'orb' && <HeroOrb />}
            {v === 'liveScan' && <HeroLiveScan />}
          </div>
        </div>
      </div>
    </section>
  );
}

function Embers() {
  const dots = React.useMemo(() => Array.from({length: 14}, (_, i) => ({
    left: `${5 + Math.random() * 90}%`,
    delay: `${Math.random() * 4}s`,
    dx: `${(Math.random() - 0.5) * 60}px`,
    duration: `${3 + Math.random() * 4}s`,
  })), []);
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {dots.map((d, i) => (
        <span key={i} className="ember" style={{
          left: d.left, animationDelay: d.delay, animationDuration: d.duration,
          '--dx': d.dx,
        }}></span>
      ))}
    </div>
  );
}

function HeroPeople() {
  // 4 portraits arranged as a collage. Replace src with real photos when uploaded.
  // Files expected at: assets/people/wake-bake.jpg, weekend.jpg, chill.jpg, on-the-go.jpg
  const cards = [
    { name: 'Sarah, 34', tag: 'Wake & Bake', strain: 'GG#4 · 7:12am', tone: 'warm',   pos: 'col-span-1 row-span-2', anim: 'float-1', src: '../assets/people/wake-bake.jpg' },
    { name: 'Marcus, 41', tag: 'Weekend Warrior', strain: 'bulk · Fri 5pm', tone: 'green', pos: 'col-span-1 row-span-1', anim: 'float-2', src: '../assets/people/weekend.jpg' },
    { name: 'Jules, 28',  tag: 'Chill Nights', strain: 'indica · 9pm', tone: 'violet', pos: 'col-span-1 row-span-1', anim: 'float-3', src: '../assets/people/chill.jpg' },
    { name: 'Devon, 31',  tag: 'On-the-Go',  strain: 'vape · 12pm',  tone: 'cool',  pos: 'col-span-2 row-span-1', anim: 'float-1', src: '../assets/people/on-the-go.jpg' },
  ];
  return (
    <div className="relative h-full">
      {/* Glow behind */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(500px 400px at 60% 50%, rgba(236,91,37,0.18), transparent 60%)'
      }}></div>

      <div className="relative grid grid-cols-2 grid-rows-3 gap-3 h-full hero-people-collage">
        {cards.map((p, i) => (
          <div key={i} className={`${p.pos} ${p.anim} relative rounded-2xl overflow-hidden glass`}
               style={{padding: 0}}>
            <div className="portrait absolute inset-0" data-tone={p.tone}>
              {/* When a real image exists, it replaces the gradient */}
              <img src={p.src} alt={p.name} loading="lazy"
                   onError={(e) => { e.currentTarget.style.display = 'none'; }} />
              <span className="ph-label">photo · {p.tag.toLowerCase()}</span>
            </div>
            {/* Bottom gradient for legibility */}
            <div className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none"
                 style={{background:'linear-gradient(180deg, transparent, rgba(0,0,0,0.75))'}}></div>
            {/* Name chip */}
            <div className="absolute left-3 bottom-3 right-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--ember)]" style={{boxShadow:'0 0 8px #FBA94A'}}></span>
                <div className="text-[12px] mono uppercase tracking-[0.12em] text-white/85 font-semibold">{p.tag}</div>
              </div>
              <div className="text-[15px] font-medium text-white leading-tight">{p.name}</div>
              <div className="text-[11px] mono text-white/65 mt-0.5">{p.strain}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Sticky AI badge in the middle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none hero-ai-badge">
        <div className="px-3.5 py-2 rounded-full backdrop-blur-md flex items-center gap-2"
             style={{background:'rgba(10,11,14,0.78)', border:'1px solid rgba(251,169,74,0.4)', boxShadow:'0 0 30px rgba(236,91,37,0.4)'}}>
          <span className="w-2 h-2 rounded-full bg-[var(--ember)] animate-pulse" style={{boxShadow:'0 0 8px #FBA94A'}}></span>
          <span className="mono text-[10.5px] uppercase tracking-[0.16em] text-white font-semibold">Sticky AI · 4 patterns matched</span>
        </div>
      </div>
    </div>
  );
}

function HeroOrb() {
  return (
    <div className="relative h-full flex items-center justify-center">
      {/* Orbiting rings */}
      <div className="absolute w-[420px] h-[420px] rounded-full border border-white/8" style={{transform:'rotate(-20deg)'}}></div>
      <div className="absolute w-[560px] h-[560px] rounded-full border border-white/5"></div>

      {/* Customer chips orbiting */}
      <ChipBubble x="-160px" y="-90px" anim="float-1" name="Sarah · Wake & Bake" tag="GG#4 · 7:12am" tone="ember" />
      <ChipBubble x="170px"  y="-130px" anim="float-2" name="Marcus · Weekend Warrior" tag="bulk · Fri 5pm" tone="green" />
      <ChipBubble x="-180px" y="120px"  anim="float-3" name="Jules · Chill Nights" tag="indica · 9pm" tone="purple" />
      <ChipBubble x="180px"  y="100px"  anim="float-1" name="Devon · On-the-Go" tag="vape · 12pm" tone="blue" />

      {/* Center orb */}
      <div className="orb relative flex items-center justify-center">
        <span className="relative mono uppercase tracking-[0.18em] text-[10px] text-white/90 font-semibold">Sticky AI</span>
      </div>
    </div>
  );
}

function ChipBubble({ x, y, anim, name, tag, tone }) {
  const tones = {
    ember:  { bg: 'rgba(251,169,74,0.12)', border: 'rgba(251,169,74,0.4)', dot:'#FBA94A' },
    green:  { bg: 'rgba(123,201,92,0.10)', border: 'rgba(123,201,92,0.35)', dot:'#7BC95C' },
    purple: { bg: 'rgba(142,124,255,0.12)', border: 'rgba(142,124,255,0.4)', dot:'#8E7CFF' },
    blue:   { bg: 'rgba(91,182,255,0.12)', border: 'rgba(91,182,255,0.4)', dot:'#5BB6FF' },
  }[tone] || {};
  return (
    <div className={`absolute ${anim} px-3 py-2 rounded-full backdrop-blur-md`}
         style={{ left: '50%', top: '50%', transform: `translate(calc(-50% + ${x}), calc(-50% + ${y}))`, background: tones.bg, border: `1px solid ${tones.border}` }}>
      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full" style={{background: tones.dot, boxShadow:`0 0 8px ${tones.dot}`}}></span>
        <div className="text-[11.5px] font-medium text-white whitespace-nowrap">{name}</div>
        <div className="text-[10px] mono text-white/55 whitespace-nowrap">{tag}</div>
      </div>
    </div>
  );
}

function HeroLiveScan() {
  const [idx, setIdx] = React.useState(0);
  React.useEffect(() => {
    const iv = setInterval(() => setIdx(i => (i + 1) % 5), 1400);
    return () => clearInterval(iv);
  }, []);
  const lines = [
    { who: 'C-4128', txt: 'flower · 7:14am · GG#4 · $42', match: false },
    { who: 'C-4128', txt: 'flower · 7:09am · GG#4 · $42', match: true },
    { who: 'C-4128', txt: 'flower · 7:21am · GG#4 · $44', match: true },
    { who: 'C-7621', txt: 'flower · 7:18am · Sour D · $48', match: true },
    { who: 'C-9034', txt: 'flower · 7:03am · Wedding Cake · $52', match: true },
  ];
  return (
    <div className="glass rounded-2xl p-5 h-full flex flex-col font-mono text-[12px]">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/8">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--ember)] animate-pulse"></span>
          <span className="mono text-[11px] uppercase tracking-[0.14em] text-white/70">Sticky AI · Live POS scan</span>
        </div>
        <span className="mono text-[10.5px] text-white/45">{Math.min(idx + 1, 5)}/5 matched</span>
      </div>
      <div className="flex-1 space-y-2 overflow-hidden">
        {lines.map((l, i) => (
          <div key={i} className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${i <= idx ? 'bg-[var(--ember)]/10 border border-[var(--ember)]/30 opacity-100' : 'bg-white/3 border border-white/5 opacity-40'}`}>
            <span className={i <= idx ? 'text-[var(--ember)]' : 'text-white/30'}>{i <= idx ? '●' : '○'}</span>
            <span className="text-white/55">{l.who}</span>
            <span className="text-white/75 flex-1">{l.txt}</span>
            {i <= idx && <span className="text-[10px] uppercase tracking-wider text-[var(--ember)]">match</span>}
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-white/8">
        <div className="text-[11px] text-white/55">→ Pattern detected: <span className="text-white">Wake & Bake</span></div>
        <div className="text-[11px] text-white/55">→ Building 4-step journey…</div>
      </div>
    </div>
  );
}

/* ── SCAN SECTION (how it works) ──────────────────────────────────── */
function ScanSection() {
  const steps = [
    { n: '01', title: 'Sticky reads your POS', desc: 'Every order, every visit, every loyalty event, flowing in live. No reports to run.', icon: 'database' },
    { n: '02', title: 'It finds the patterns', desc: 'Wake-and-bakers. Indica heads. Bulk-buyers. Birthday weeks. The segments worth talking to.', icon: 'sparkles' },
    { n: '03', title: 'It drafts the playbook', desc: 'Email, SMS, push, wallet, all with timing, copy, offers, and compliance pre-checked.', icon: 'workflow' },
    { n: '04', title: 'You approve, it ships', desc: 'One tap to send. Or schedule it, tweak it, A/B it. Always your call.', icon: 'check-circle-2' },
  ];
  return (
    <section className="relative py-20 md:py-28" style={{borderTop:'1px solid var(--border)'}}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="reveal mb-10 md:mb-14 max-w-[720px]">
          <div className="eyebrow mb-4">How it happens</div>
          <h2 className="t-1" style={{textWrap:'balance', color:'var(--fg)'}}>You stay in your shop. <br/><span style={{color:'var(--fg-soft)'}}>Sticky stays in the data.</span></h2>
        </div>
        <div className="grid md:grid-cols-4 gap-4">
          {steps.map((s, i) => (
            <div key={s.n} className={`reveal reveal-d${i+1} glass rounded-2xl p-6 relative overflow-hidden`}>
              <div className="mono text-[11px] text-[var(--ember)] mb-4">{s.n}</div>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5" style={{background:'var(--surface-2)', border:'1px solid var(--border)'}}>
                <i data-lucide={s.icon} className="w-4.5 h-4.5 text-[var(--ember)]"></i>
              </div>
              <div className="text-[17px] font-medium leading-snug mb-2" style={{color:'var(--fg)'}}>{s.title}</div>
              <p className="text-[13.5px] leading-[1.55]" style={{textWrap:'pretty', color:'var(--fg-soft)'}}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── PLAYBOOK GALLERY ─────────────────────────────────────────────── */
function PlaybookGallery({ showPortraits }) {
  const [active, setActive] = React.useState('wake-bake');
  const p = PLAYBOOKS.find(x => x.id === active) || PLAYBOOKS[0];
  return (
    <section id="gallery" className="relative py-20 md:py-28" style={{borderTop:'1px solid var(--border)'}}>
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(700px 400px at 50% 20%, rgba(236,91,37,0.10), transparent 60%)'
      }}></div>
      <div className="relative max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="reveal mb-12 max-w-[820px]">
          <div className="eyebrow mb-4">Five live playbooks</div>
          <h2 className="t-1" style={{textWrap:'balance', color:'var(--fg)'}}>Every dispensary has these regulars. <br/><span className="shimmer italic">We just help you see them.</span></h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 reveal reveal-d1 pb-tabs">
          {PLAYBOOKS.map(pb => (
            <button key={pb.id} onClick={() => setActive(pb.id)}
              className="px-4 h-10 rounded-full text-[13px] font-medium transition-all flex items-center gap-2"
              style={ active === pb.id
                ? {background: 'var(--fg)', color:'var(--bg)'}
                : {background: 'var(--surface-2)', border:'1px solid var(--border)', color:'var(--fg-mute)'}}>
              <span>{pb.emoji}</span>{pb.name}
            </button>
          ))}
        </div>

        {/* Detail card */}
        <div key={p.id} className={`grid gallery-detail ${showPortraits ? 'lg:grid-cols-[0.85fr_1fr_1.2fr]' : 'lg:grid-cols-[1fr_1.2fr]'} gap-6`} style={{containerType:'inline-size'}}>
          {/* Portrait */}
          {showPortraits && (
            <div className="glass rounded-3xl overflow-hidden relative min-h-[420px]">
              <div className="portrait absolute inset-0" data-tone={p.portraitTone}>
                <img src={p.portraitSrc} alt={p.name} loading="lazy"
                     onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                <span className="ph-label">photo · {p.portraitLabel}</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none"
                   style={{background:'linear-gradient(180deg, transparent, rgba(0,0,0,0.85))'}}></div>
              <div className="absolute left-5 bottom-5 right-5">
                <div className="text-[36px] mb-2">{p.emoji}</div>
                <div className="mono text-[10.5px] uppercase tracking-[0.14em] text-white/65 mb-1.5">A real {p.name.toLowerCase()}</div>
                <div className="text-[20px] font-medium text-white leading-tight" style={{textWrap:'balance'}}>{p.tagline}</div>
              </div>
            </div>
          )}

          {/* Insight card */}
          <div className="glass rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full opacity-30 blur-3xl" style={{background: p.accent}}></div>
            <div className="relative">
              <div className="text-[40px] mb-4">{p.emoji}</div>
              <div className="mono text-[11px] uppercase tracking-[0.14em] text-white/50 mb-2">Playbook</div>
              <div className="text-[32px] font-medium leading-[1.05] tracking-[-0.02em] mb-2" style={{color: p.accent}}>{p.name}</div>
              <div className="text-[15px] text-white/70 mb-7" style={{textWrap:'pretty'}}>{p.tagline}</div>

              <div className="space-y-4 text-[13.5px]">
                <div>
                  <div className="mono text-[10.5px] uppercase tracking-[0.14em] text-white/40 mb-1.5">The pattern</div>
                  <div className="text-white/85 leading-[1.5]" style={{textWrap:'pretty'}}>{p.insight}</div>
                </div>
                <div>
                  <div className="mono text-[10.5px] uppercase tracking-[0.14em] text-white/40 mb-1.5">Audience</div>
                  <div className="text-white/85">{p.audience}</div>
                </div>
                <div>
                  <div className="mono text-[10.5px] uppercase tracking-[0.14em] text-white/40 mb-1.5">Trigger</div>
                  <div className="text-white/65 mono text-[12px]">{p.trigger}</div>
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-white/10 flex items-baseline gap-3">
                <div className="text-[40px] font-semibold leading-none" style={{color: p.accent}}>{p.outcome.lift}</div>
                <div className="text-[13px] text-white/65">{p.outcome.metric} <span className="text-white/40">· {p.outcome.detail}</span></div>
              </div>
            </div>
          </div>

          {/* Right: journey timeline */}
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center justify-between mb-7">
              <div>
                <div className="mono text-[10.5px] uppercase tracking-[0.14em] text-white/40 mb-1">Generated journey</div>
                <div className="text-[18px] font-medium">The {p.sequence.length}-step sequence</div>
              </div>
              <div className="px-2.5 py-1 rounded-full bg-[var(--ember)]/10 border border-[var(--ember)]/30 text-[var(--ember)] text-[10.5px] mono uppercase tracking-[0.14em] font-semibold">Awaiting your approval</div>
            </div>

            <div className="space-y-3">
              {p.sequence.map((s, i) => <JourneyStep key={i} step={s} accent={p.accent} last={i === p.sequence.length - 1} />)}
            </div>

            <div className="mt-7 pt-6 border-t border-white/10 flex items-center gap-3">
              <button className="t-11 px-5 rounded-full bg-[var(--o)] text-white text-[13.5px] font-medium hover:bg-[#DA5B06] transition-colors flex items-center gap-2">
                <i data-lucide="check" className="w-4 h-4"></i> Approve & launch
              </button>
              <button className="t-11 px-5 rounded-full bg-white/5 border border-white/10 text-white/75 text-[13.5px] font-medium hover:bg-white/10 transition-colors">
                Edit copy
              </button>
              <div className="ml-auto text-[12px] text-white/45 mono">est. ship · 4 sec</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function JourneyStep({ step, accent, last }) {
  const icons = { email: 'mail', sms: 'message-square', push: 'bell', wallet: 'wallet' };
  const labels = { email: 'Email', sms: 'SMS', push: 'Push', wallet: 'Wallet pass' };
  return (
    <div className="relative flex gap-4 group">
      <div className="flex flex-col items-center shrink-0">
        <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center"
             style={{borderColor: `${accent}55`}}>
          <i data-lucide={icons[step.ch]} className="w-4 h-4" style={{color: accent}}></i>
        </div>
        {!last && <div className="flex-1 w-px my-1" style={{background: 'linear-gradient(180deg, rgba(255,255,255,0.15), transparent)'}}></div>}
      </div>
      <div className="flex-1 pb-4">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[11px] mono uppercase tracking-[0.12em] font-semibold" style={{color: accent}}>{labels[step.ch]}</span>
          <span className="text-[11px] mono text-white/40">· {step.t}</span>
        </div>
        <div className="text-[14px] text-white/85 leading-[1.45]" style={{textWrap:'pretty'}}>"{step.copy}"</div>
      </div>
    </div>
  );
}

/* ── REGULARS STRIP ── real-people portraits with quotes ─────────── */
function RegularsStrip() {
  const regulars = [
    { name: 'Sarah K.', city: 'Denver, CO', visit: '7:12am, every Tue/Thu', strain: 'GG#4', quote: 'They text me before sunrise. My usual is bagged when I walk in.', tone: 'warm', src: '../assets/people/regular-sarah.jpg', tag: 'Wake & Bake' },
    { name: 'Marcus T.', city: 'Detroit, MI', visit: 'Friday 5–7pm', strain: 'mixed bulk', quote: 'I used to forget to stop in. Now Friday at 4 my phone goes off. Sold.', tone: 'green', src: '../assets/people/regular-marcus.jpg', tag: 'Weekend Warrior' },
    { name: 'Jules R.', city: 'Portland, OR', visit: '8–10pm weeknights', strain: 'indica & CBN', quote: 'They knew I switched to indica before I did. Honestly creepy in a nice way.', tone: 'violet', src: '../assets/people/regular-jules.jpg', tag: 'Chill Nights' },
    { name: 'Devon P.', city: 'Boston, MA', visit: '12:05pm lunch', strain: 'disposable vapes', quote: 'In, out, four minutes. Same vape every Tuesday. They just have it ready.', tone: 'cool', src: '../assets/people/regular-devon.jpg', tag: 'On-the-Go' },
  ];
  return (
    <section className="relative py-20 md:py-28" style={{borderTop:'1px solid var(--border)'}}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="reveal mb-10 md:mb-12 max-w-[760px]">
          <div className="eyebrow mb-4">The regulars</div>
          <h2 className="t-1" style={{textWrap:'balance', color:'var(--fg)'}}>
            Behind every playbook, <span className="shimmer italic">a real person</span> walking through your door.
          </h2>
          <p className="body-lg max-w-[600px] mt-5" style={{textWrap:'pretty'}}>
            Sticky's segments aren't abstractions. They're the people you'd recognize on the sidewalk, we just give you the receipts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 regulars-grid">
          {regulars.map((r, i) => (
            <div key={i} className={`reveal reveal-d${(i%4)+1} glass rounded-2xl overflow-hidden flex flex-col`}>
              <div className="portrait relative h-[260px]" data-tone={r.tone}>
                <img src={r.src} alt={r.name} loading="lazy"
                     onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                <span className="ph-label">photo · {r.name.toLowerCase()}</span>
                <div className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none"
                     style={{background:'linear-gradient(180deg, transparent, rgba(0,0,0,0.78))'}}></div>
                <div className="absolute left-3.5 bottom-3.5 right-3.5">
                  <div className="mono text-[10px] uppercase tracking-[0.14em] text-[var(--ember)] font-semibold mb-1">{r.tag}</div>
                  <div className="text-[16px] font-medium text-white leading-tight">{r.name}</div>
                  <div className="text-[11px] mono text-white/65 mt-0.5">{r.city}</div>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="text-[14px] leading-[1.5] italic" style={{color:'var(--fg-mute)', textWrap:'pretty'}}>"{r.quote}"</div>
                <div className="mt-4 pt-4 flex items-center justify-between text-[11px] mono" style={{borderTop:'1px solid var(--border)', color:'var(--fg-faint)'}}>
                  <span>{r.visit}</span>
                  <span>→ {r.strain}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── COMPLIANCE ────────────────────────────────────────────────────── */
function Compliance() {
  const guards = [
    { icon: 'moon', title: 'Quiet hours, automatic', desc: 'No SMS before 9am or after 9pm, calculated per recipient timezone, per state law.' },
    { icon: 'shield-check', title: 'Opt-ins enforced', desc: 'TCPA-compliant double opt-in, with consent records exported on demand.' },
    { icon: 'filter', title: 'Carrier-friendly copy', desc: 'AI rewrites flagged words before they ever hit a shortcode. Zero blocks across 1,400 senders.' },
    { icon: 'eye', title: 'You see every send', desc: 'Preview, approve, edit, or kill. Nothing ships without a human nod.' },
  ];
  return (
    <section className="relative py-20 md:py-28" style={{borderTop:'1px solid var(--border)'}}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-14 items-start">
          <div className="reveal">
            <div className="eyebrow mb-4">Trust, baked in</div>
            <h2 className="t-1 mb-5" style={{textWrap:'balance', color:'var(--fg)'}}>Magical, but never reckless.</h2>
            <p className="body-lg max-w-[460px]" style={{textWrap:'pretty'}}>
              Cannabis marketing has rules. Sticky knows them, quiet hours, opt-ins, carrier filtering, state-by-state, and they're enforced before a single message leaves the building.
            </p>
            <div className="mt-7 inline-flex items-center gap-3 px-4 py-2.5 rounded-full glass-warm">
              <i data-lucide="shield-check" className="w-4 h-4 text-[var(--ember)]"></i>
              <span className="text-[13px] font-medium" style={{color:'var(--fg)'}}>Zero compliance violations across 14M+ campaigns</span>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {guards.map((g, i) => (
              <div key={g.title} className={`reveal reveal-d${i+1} glass rounded-2xl p-6`}>
                <div className="w-9 h-9 rounded-xl bg-[var(--ember)]/10 border border-[var(--ember)]/30 flex items-center justify-center mb-4">
                  <i data-lucide={g.icon} className="w-4 h-4 text-[var(--ember)]"></i>
                </div>
                <div className="text-[15.5px] font-medium mb-1.5" style={{color:'var(--fg)'}}>{g.title}</div>
                <p className="text-[13px] leading-[1.55]" style={{textWrap:'pretty', color:'var(--fg-soft)'}}>{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── DEALER SECTION (the human story) ─────────────────────────────── */
function DealerSection({ theme, showPortraits }) {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden" style={{borderTop:'1px solid var(--border)'}}>
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(900px 500px at 50% 50%, rgba(251,169,74,0.10), transparent 60%)'
      }}></div>

      <div className="relative max-w-[1180px] mx-auto px-6">
        <div className="text-center mb-14">
          <div className="reveal eyebrow mb-6 justify-center" style={{display:'inline-flex'}}>The whole point</div>
          <h2 className="reveal reveal-d1 t-display mb-8" style={{textWrap:'balance', color:'var(--fg)'}}>
            Bringing back the <span className="shimmer italic">guy who knew your name.</span>
          </h2>
          <p className="reveal reveal-d2 body-lg max-w-[680px] mx-auto" style={{textWrap:'pretty'}}>
            The old dealer remembered what you smoked, kept your strain aside, and asked how Tuesday went. Then weed went legal, and somewhere in the rush to scale, that part got lost.
          </p>
        </div>

        <div className="reveal reveal-d3 grid md:grid-cols-2 gap-5 mb-14">
          <div className="glass rounded-2xl p-7 relative">
            <div className="flex items-center gap-3 mb-5">
              {showPortraits && (
                <div className="w-12 h-12 rounded-full overflow-hidden portrait shrink-0" data-tone="warm">
                  <img src="../assets/people/old-dealer.jpg" alt=""
                       onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                </div>
              )}
              <div>
                <div className="mono text-[10.5px] uppercase tracking-[0.14em]" style={{color:'var(--fg-faint)'}}>Then</div>
                <div className="text-[12.5px] mono" style={{color:'var(--fg-soft)'}}>Your guy · 2008</div>
              </div>
            </div>
            <div className="text-[20px] font-medium leading-[1.3]" style={{textWrap:'balance', color:'var(--fg)'}}>"Hey, I held back an eighth of that GG#4 you liked last time."</div>
          </div>
          <div className="glass-warm rounded-2xl p-7 relative">
            <div className="flex items-center gap-3 mb-5">
              {showPortraits && (
                <div className="w-12 h-12 rounded-full overflow-hidden portrait shrink-0" data-tone="warm">
                  <img src="../assets/people/wake-bake.jpg" alt=""
                       onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                </div>
              )}
              <div>
                <div className="mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--ember)]">Now</div>
                <div className="text-[12.5px] mono" style={{color:'var(--fg-soft)'}}>Sticky-generated SMS · this morning</div>
              </div>
            </div>
            <div className="text-[20px] font-medium leading-[1.3]" style={{textWrap:'balance', color:'var(--fg)'}}>"Sarah, your GG#4 is back in stock. We saved one for you. See you at 7?"</div>
          </div>
        </div>

        <p className="reveal reveal-d4 text-[18px] md:text-[22px] leading-[1.4] max-w-[720px] mx-auto text-center" style={{textWrap:'balance', color:'var(--fg-mute)'}}>
          We're not trying to make buying weed more artificial. <span style={{color:'var(--fg)'}}>We're using technology to make it more human again</span>, at the scale you actually operate.
        </p>
      </div>
    </section>
  );
}

/* ── CLOSING CTA ──────────────────────────────────────────────────── */
function ClosingCTA() {
  return (
    <section className="relative py-20 md:py-28" style={{borderTop:'1px solid var(--border)'}}>
      <div className="max-w-[1100px] mx-auto px-5 md:px-6">
        <div className="reveal glass rounded-3xl p-8 sm:p-12 md:p-16 relative overflow-hidden text-center">
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'radial-gradient(700px 400px at 50% 0%, rgba(236,91,37,0.18), transparent 60%)'
          }}></div>
          <div className="relative">
            <div className="eyebrow mb-5 justify-center" style={{display:'inline-flex'}}>Make buying cannabis great again</div>
            <h2 className="t-1 mb-5 max-w-[760px] mx-auto" style={{textWrap:'balance', color:'var(--fg)'}}>
              Plug in your POS. Watch the playbooks appear.
            </h2>
            <p className="body-lg max-w-[540px] mx-auto mb-9" style={{textWrap:'pretty'}}>
              Sticky scans your last 90 days within 10 minutes of connecting. The first three playbooks usually surface before the demo ends.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 closing-cta-row">
              <a href="book-demo.html" className="inline-flex items-center gap-2 h-13 px-7 rounded-full bg-[var(--o)] text-white text-[15px] font-medium hover:bg-[#DA5B06] transition-colors shadow-[0_0_50px_rgba(236,91,37,0.45)]" style={{height:'52px'}}>
                Get my Playbooks <i data-lucide="arrow-right" className="w-4 h-4"></i>
              </a>
              <a href="gate.html?r=journey-playbook" className="inline-flex items-center gap-2 px-7 rounded-full text-[15px] font-medium transition-colors" style={{height:'52px', background:'var(--surface-2)', border:'1px solid var(--border-strong)', color:'var(--fg)'}}>
                Download the playbook PDF
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10" style={{borderTop:'1px solid var(--border)'}}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6 flex flex-wrap items-center justify-between gap-4 text-[12.5px]" style={{color:'var(--fg-faint)'}}>
        <div><span className="font-medium" style={{color:'var(--fg)'}}>Sticky</span> · Playbooks</div>
        <div className="flex items-center gap-5">
          <a href="index.html">Home</a>
          <a href="journey-builder.html">Journey Builder</a>
          <a href="gate.html?r=benchmarks-2026">Benchmarks</a>
          <a href="book-demo.html">Book a demo</a>
        </div>
      </div>
    </footer>
  );
}

window.Playbooks = Playbooks;
window.PLAYBOOKS = PLAYBOOKS;
