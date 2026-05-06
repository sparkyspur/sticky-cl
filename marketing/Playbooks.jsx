/* Playbooks.jsx, main page composition */

const PLAYBOOKS = [
  {
    id: 'wake-bake',
    name: 'Wake & Bake',
    emoji: '☀️',
    accent: '#FBA94A',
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
      <Hero variant={t.heroVariant} tone={t.tone} showEmbers={t.showEmbers} />
      <ScanSection />
      <PlaybookGallery />
      <Compliance />
      <DealerSection />
      <ClosingCTA />
      <Footer />

      <TweaksPanel>
        <TweakSection label="Hero treatment" />
        <TweakRadio label="Variant" value={t.heroVariant}
                    options={['orb','grid','liveScan']}
                    onChange={(v) => setTweak('heroVariant', v)} />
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

function Hero({ variant, tone, showEmbers }) {
  const c = HERO_COPY[tone] || HERO_COPY.magical;
  return (
    <section className="relative overflow-hidden">
      <div className="stars"></div>
      <div className="grain"></div>
      {showEmbers && <Embers />}

      <div className="relative max-w-[1280px] mx-auto px-5 md:px-6 pt-16 md:pt-24 pb-20 md:pb-32">
        <div className="reveal">
          <div className="eyebrow mb-6">{c.eyebrow}</div>
        </div>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
          <div>
            <h1 className="t-display reveal reveal-d1" style={{textWrap:'balance'}}>
              {c.headline[0]}<span className="shimmer italic" style={{fontFamily:'Inter Tight'}}>{c.headline[1]}</span>
            </h1>
            <p className="body-lg max-w-[560px] mt-7 reveal reveal-d2" style={{textWrap:'pretty'}}>
              {c.sub}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-9 reveal reveal-d3">
              <a href="book-demo.html" className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-[var(--o)] text-white text-[14.5px] font-medium hover:bg-[#DA5B06] transition-colors shadow-[0_0_40px_rgba(236,91,37,0.4)]">
                See it on your POS <i data-lucide="arrow-right" className="w-4 h-4"></i>
              </a>
              <a href="#gallery" className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-white/8 border border-white/15 text-[#F5F2EC] text-[14.5px] font-medium hover:bg-white/12 transition-colors backdrop-blur">
                Browse the playbooks
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5 mt-8 reveal reveal-d4 text-[12.5px] text-white/55">
              <span className="inline-flex items-center gap-1.5"><i data-lucide="check" className="w-3.5 h-3.5 text-[var(--ember)]"></i> Approve every send before it ships</span>
              <span className="inline-flex items-center gap-1.5"><i data-lucide="check" className="w-3.5 h-3.5 text-[var(--ember)]"></i> Quiet-hours & opt-ins automatic</span>
              <span className="inline-flex items-center gap-1.5"><i data-lucide="check" className="w-3.5 h-3.5 text-[var(--ember)]"></i> Live POS sync</span>
            </div>
          </div>

          <div className="relative h-[420px] md:h-[480px] reveal reveal-d2 hidden sm:block">
            {variant === 'orb' && <HeroOrb />}
            {variant === 'grid' && <HeroGrid />}
            {variant === 'liveScan' && <HeroLiveScan />}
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

function HeroGrid() {
  return (
    <div className="relative h-full">
      <div className="grid grid-cols-3 gap-3 h-full">
        {PLAYBOOKS.slice(0,5).concat([{id:'more', name:'+ 12 more', accent:'#666', emoji:'✨'}]).map((p, i) => (
          <div key={p.id} className={`glass rounded-2xl p-4 flex flex-col justify-between ${i % 2 ? 'float-2' : 'float-1'}`}
               style={{ borderColor: p.accent ? `${p.accent}30` : undefined }}>
            <div>
              <div className="text-[18px] mb-2">{p.emoji}</div>
              <div className="text-[13px] font-medium leading-tight">{p.name}</div>
            </div>
            {p.tagline && <div className="text-[10.5px] text-white/45 mono uppercase tracking-wide">Auto-generated</div>}
          </div>
        ))}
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
    <section className="relative py-20 md:py-28 border-t border-white/5">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="reveal mb-10 md:mb-14 max-w-[720px]">
          <div className="eyebrow mb-4">How it happens</div>
          <h2 className="t-1" style={{textWrap:'balance'}}>You stay in your shop. <br/><span className="text-white/55">Sticky stays in the data.</span></h2>
        </div>
        <div className="grid md:grid-cols-4 gap-4">
          {steps.map((s, i) => (
            <div key={s.n} className={`reveal reveal-d${i+1} glass rounded-2xl p-6 relative overflow-hidden`}>
              <div className="mono text-[11px] text-[var(--ember)] mb-4">{s.n}</div>
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center mb-5">
                <i data-lucide={s.icon} className="w-4.5 h-4.5 text-[var(--ember)]"></i>
              </div>
              <div className="text-[17px] font-medium leading-snug mb-2">{s.title}</div>
              <p className="text-[13.5px] text-white/55 leading-[1.55]" style={{textWrap:'pretty'}}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── PLAYBOOK GALLERY ─────────────────────────────────────────────── */
function PlaybookGallery() {
  const [active, setActive] = React.useState('wake-bake');
  const p = PLAYBOOKS.find(x => x.id === active) || PLAYBOOKS[0];
  return (
    <section id="gallery" className="relative py-20 md:py-28 border-t border-white/5">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(700px 400px at 50% 20%, rgba(236,91,37,0.10), transparent 60%)'
      }}></div>
      <div className="relative max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="reveal mb-12 max-w-[820px]">
          <div className="eyebrow mb-4">Five live playbooks</div>
          <h2 className="t-1" style={{textWrap:'balance'}}>Every dispensary has these regulars. <br/><span className="shimmer italic">We just help you see them.</span></h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 reveal reveal-d1">
          {PLAYBOOKS.map(pb => (
            <button key={pb.id} onClick={() => setActive(pb.id)}
              className={`px-4 h-10 rounded-full text-[13px] font-medium transition-all flex items-center gap-2 ${active === pb.id ? 'bg-white text-[#0A0B0E]' : 'bg-white/5 border border-white/10 text-white/75 hover:bg-white/10'}`}>
              <span>{pb.emoji}</span>{pb.name}
            </button>
          ))}
        </div>

        {/* Detail card */}
        <div key={p.id} className="grid lg:grid-cols-[1fr_1.2fr] gap-6">
          {/* Left: insight */}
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

/* ── COMPLIANCE ────────────────────────────────────────────────────── */
function Compliance() {
  const guards = [
    { icon: 'moon', title: 'Quiet hours, automatic', desc: 'No SMS before 9am or after 9pm, calculated per recipient timezone, per state law.' },
    { icon: 'shield-check', title: 'Opt-ins enforced', desc: 'TCPA-compliant double opt-in, with consent records exported on demand.' },
    { icon: 'filter', title: 'Carrier-friendly copy', desc: 'AI rewrites flagged words before they ever hit a shortcode. Zero blocks across 1,400 senders.' },
    { icon: 'eye', title: 'You see every send', desc: 'Preview, approve, edit, or kill. Nothing ships without a human nod.' },
  ];
  return (
    <section className="relative py-20 md:py-28 border-t border-white/5">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-14 items-start">
          <div className="reveal">
            <div className="eyebrow mb-4">Trust, baked in</div>
            <h2 className="t-1 mb-5" style={{textWrap:'balance'}}>Magical, but never reckless.</h2>
            <p className="body-lg max-w-[460px]" style={{textWrap:'pretty'}}>
              Cannabis marketing has rules. Sticky knows them, quiet hours, opt-ins, carrier filtering, state-by-state, and they're enforced before a single message leaves the building.
            </p>
            <div className="mt-7 inline-flex items-center gap-3 px-4 py-2.5 rounded-full glass-warm">
              <i data-lucide="shield-check" className="w-4 h-4 text-[var(--ember)]"></i>
              <span className="text-[13px] text-white/85 font-medium">Zero compliance violations across 14M+ campaigns</span>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {guards.map((g, i) => (
              <div key={g.title} className={`reveal reveal-d${i+1} glass rounded-2xl p-6`}>
                <div className="w-9 h-9 rounded-xl bg-[var(--ember)]/10 border border-[var(--ember)]/30 flex items-center justify-center mb-4">
                  <i data-lucide={g.icon} className="w-4 h-4 text-[var(--ember)]"></i>
                </div>
                <div className="text-[15.5px] font-medium mb-1.5">{g.title}</div>
                <p className="text-[13px] text-white/55 leading-[1.55]" style={{textWrap:'pretty'}}>{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── DEALER SECTION (the human story) ─────────────────────────────── */
function DealerSection() {
  return (
    <section className="relative py-20 md:py-32 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(900px 500px at 50% 50%, rgba(251,169,74,0.10), transparent 60%)'
      }}></div>

      <div className="relative max-w-[920px] mx-auto px-6 text-center">
        <div className="reveal eyebrow mb-6 justify-center" style={{display:'inline-flex'}}>The whole point</div>
        <h2 className="reveal reveal-d1 h-display mb-8" style={{textWrap:'balance'}}>
          Bringing back the <span className="shimmer italic">guy who knew your name.</span>
        </h2>
        <p className="reveal reveal-d2 body-lg max-w-[680px] mx-auto mb-12" style={{textWrap:'pretty'}}>
          The old dealer remembered what you smoked, kept your strain aside, and asked how Tuesday went. Then weed went legal, and somewhere in the rush to scale, that part got lost.
        </p>

        <div className="reveal reveal-d3 grid md:grid-cols-2 gap-5 mb-14 text-left">
          <div className="glass rounded-2xl p-7 relative">
            <div className="mono text-[10.5px] uppercase tracking-[0.14em] text-white/40 mb-3">Then</div>
            <div className="text-[20px] font-medium leading-[1.3] mb-3" style={{textWrap:'balance'}}>"Hey, I held back an eighth of that GG#4 you liked last time."</div>
            <div className="text-[12.5px] text-white/45 mono">Your guy · 2008</div>
          </div>
          <div className="glass-warm rounded-2xl p-7 relative">
            <div className="mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--ember)] mb-3">Now</div>
            <div className="text-[20px] font-medium leading-[1.3] mb-3" style={{textWrap:'balance'}}>"Sarah, your GG#4 is back in stock. We saved one for you. See you at 7?"</div>
            <div className="text-[12.5px] text-white/55 mono">Sticky-generated SMS · this morning</div>
          </div>
        </div>

        <p className="reveal reveal-d4 text-[18px] md:text-[22px] leading-[1.4] text-white/85 max-w-[720px] mx-auto" style={{textWrap:'balance'}}>
          We're not trying to make buying weed more artificial. <span className="text-white">We're using technology to make it more human again</span>, at the scale you actually operate.
        </p>
      </div>
    </section>
  );
}

/* ── CLOSING CTA ──────────────────────────────────────────────────── */
function ClosingCTA() {
  return (
    <section className="relative py-20 md:py-28 border-t border-white/5">
      <div className="max-w-[1100px] mx-auto px-5 md:px-6">
        <div className="reveal glass rounded-3xl p-8 sm:p-12 md:p-16 relative overflow-hidden text-center">
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'radial-gradient(700px 400px at 50% 0%, rgba(236,91,37,0.18), transparent 60%)'
          }}></div>
          <div className="relative">
            <div className="eyebrow mb-5 justify-center" style={{display:'inline-flex'}}>Make buying cannabis great again</div>
            <h2 className="t-1 mb-5 max-w-[760px] mx-auto" style={{textWrap:'balance'}}>
              Plug in your POS. Watch the playbooks appear.
            </h2>
            <p className="body-lg max-w-[540px] mx-auto mb-9" style={{textWrap:'pretty'}}>
              Sticky scans your last 90 days within 10 minutes of connecting. The first three playbooks usually surface before the demo ends.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a href="book-demo.html" className="inline-flex items-center gap-2 h-13 px-7 rounded-full bg-[var(--o)] text-white text-[15px] font-medium hover:bg-[#DA5B06] transition-colors shadow-[0_0_50px_rgba(236,91,37,0.45)]" style={{height:'52px'}}>
                Get my Playbooks <i data-lucide="arrow-right" className="w-4 h-4"></i>
              </a>
              <a href="gate.html?r=journey-playbook" className="inline-flex items-center gap-2 px-7 rounded-full bg-white/8 border border-white/15 text-white text-[15px] font-medium hover:bg-white/12 transition-colors" style={{height:'52px'}}>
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
    <footer className="py-10 border-t border-white/5">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6 flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-white/45">
        <div><span className="text-white/85 font-medium">Sticky</span> · Playbooks</div>
        <div className="flex items-center gap-5">
          <a href="index.html" className="hover:text-white">Home</a>
          <a href="journey-builder.html" className="hover:text-white">Journey Builder</a>
          <a href="gate.html?r=benchmarks-2026" className="hover:text-white">Benchmarks</a>
          <a href="book-demo.html" className="hover:text-white">Book a demo</a>
        </div>
      </div>
    </footer>
  );
}

window.Playbooks = Playbooks;
window.PLAYBOOKS = PLAYBOOKS;
