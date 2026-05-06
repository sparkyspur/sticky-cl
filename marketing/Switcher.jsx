// Wallet Loyalty deep-dive, the "we invented this" moment
const WalletLoyalty = () => {
  React.useEffect(() => window.lucide?.createIcons());
  return (
    <section className="section-y bg-[#161518] text-white relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full hidden md:block" style={{background: 'radial-gradient(circle, rgba(236,91,37,0.25), transparent 70%)'}}></div>
      <div className="relative container-page">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center">
          <div>
            <SectionHead dark
              eyebrow="Wallet loyalty · since 2019"
              title="We invented wallet-based loyalty for cannabis. Everyone else is catching up."
              subtitle="Apple Wallet. Google Wallet. Real cards that sit next to your customer's boarding pass, not a punch-card iframe pretending to be one. It&apos;s why retention at Sticky dispensaries is 2.4× the industry average."
            />
            <div className="mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {[
                ['Lock screen presence', 'Cards auto-surface at geo-fence entry. Customers see you before they open an app.'],
                ['Live push updates', 'Update points, tier, offers on the card itself. No "check your app" moment.'],
                ['Staff POS tap-to-scan', 'Every POS we support. Barcode or NFC. No new hardware.'],
                ['Built-in compliance', 'Age-gate, state-rule-aware, opt-in flows that pass every audit we&apos;ve seen.'],
              ].map(([t, b]) => (
                <div key={t}>
                  <div className="flex items-center gap-2 text-[14px] font-medium"><i data-lucide="check" className="w-4 h-4 text-[var(--sticky-orange)]"></i>{t}</div>
                  <div className="text-[13px] text-white/65 mt-1 pl-6" dangerouslySetInnerHTML={{__html: b}}></div>
                </div>
              ))}
            </div>
            <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <MButton variant="orange" size="lg" iconRight="arrow-right" onClick={() => window.location.href='book-demo.html'} className="w-full sm:w-auto">See Sticky Cards in action</MButton>
              <MButton variant="on-dark-ghost" size="lg" className="w-full sm:w-auto">Compare to punch-cards</MButton>
            </div>
          </div>
          <div className="relative flex items-center justify-center scale-[0.78] sm:scale-90 lg:scale-100 origin-center">
            <div className="relative">
              {[0,1,2].map(i => (
                <div key={i} className="w-[320px] rounded-2xl p-5 text-white absolute shadow-[0_20px_60px_-10px_rgba(0,0,0,0.5)]" style={{
                  background: ['linear-gradient(135deg, #EC5B25, #DA5B06)', 'linear-gradient(135deg, #0E8157, #064E3B)', 'linear-gradient(135deg, #1E1E1E, #3D3D3D)'][i],
                  top: i * 24,
                  left: i * -24,
                  zIndex: 3 - i,
                  transform: `rotate(${(i - 1) * -3}deg)`,
                }}>
                  <div className="flex items-center justify-between mb-8">
                    <img src="../assets/sticky-mark.png" className="h-5 w-auto brightness-0 invert" alt="" />
                    <span className="text-[10px] uppercase tracking-[0.1em] opacity-80">Sticky Card</span>
                  </div>
                  <div className="text-[11px] opacity-70">{['Green Leaf Co.','Emerald Row','High·Line'][i]}</div>
                  <div className="text-[22px] mt-0.5" style={{fontFamily: 'Margot, cursive', fontStyle: 'italic'}}>{['Dana R.','Dana R.','Dana R.'][i]}</div>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] opacity-70">Points</div>
                      <div className="text-[20px] font-medium tabular-nums">{[1240, 840, 320][i]}</div>
                    </div>
                    <div>
                      <div className="text-[10px] opacity-70">Tier</div>
                      <div className="text-[14px] font-medium">{['Gold', 'Silver', 'Member'][i]}</div>
                    </div>
                    <div className="w-10 h-10 bg-white rounded grid place-items-center">
                      <div className="w-6 h-6 grid grid-cols-3 grid-rows-3 gap-px">
                        {Array.from({length: 9}).map((_, j) => <div key={j} className="bg-[#161518]" style={{opacity: Math.random() > 0.4 ? 1 : 0}}></div>)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <div style={{height: 280, width: 320}}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Competitive switcher
const Switcher = () => {
  React.useEffect(() => window.lucide?.createIcons());
  const [pick, setPick] = React.useState('springbig');

  const meta = {
    springbig: {
      eyebrow: 'Switching is easy',
      title: 'Everything SpringBig promised, actually delivered.',
      subtitle: 'SpringBig built the category. Sticky built what came next. Real wallet cards, a visual Journey Builder, and pricing that doesn\'t penalize growth. We migrate your lists, templates, and loyalty balances for free.',
      quote: '"We were paying SpringBig $1,800/mo and still manually texting promo blasts. Sticky cut that to $480 and automated the whole thing in two weeks."',
      quoteBy: 'Ops Director, Canopy Crossroads · 6 locations',
      cta: 'Get a SpringBig switch quote',
      ctaSecondary: 'Read the migration guide',
    },
    aiq: {
      eyebrow: 'Alpine IQ vs Sticky',
      title: 'AIQ is powerful. It\'s also a 6-month implementation.',
      subtitle: 'Alpine IQ was built for enterprise MSOs with engineering teams. Sticky is built for operators who want campaigns running this week. Same depth where it counts, none of the complexity where it doesn\'t.',
      quote: '"AIQ quoted us $28k to onboard across our three stores. Sticky had us live in 9 days, total."',
      quoteBy: 'Owner, Terpwell Dispensary · Portland, OR',
      cta: 'See Sticky vs Alpine IQ',
      ctaSecondary: 'Book a live comparison',
    },
    other: {
      eyebrow: 'Generic ESPs vs Sticky',
      title: 'Klaviyo and Mailchimp don\'t know what a Dutchie POS is.',
      subtitle: 'General-purpose email tools don\'t understand cannabis compliance, POS attribution, or wallet loyalty. You end up building workarounds for everything. Sticky ships with all of it on day one.',
      quote: '"We spent 8 months hacking Klaviyo with Zapier to get POS data in. Sticky did it out of the box with a 15-minute integration."',
      quoteBy: 'Marketing Lead, Field & Flower · Denver, CO',
      cta: 'Switch from your ESP',
      ctaSecondary: 'See all integrations',
    },
  };

  const rows = {
    springbig: [
      ['Wallet loyalty (Apple & Google Wallet)', true, 'Link-only iframe'],
      ['Native push notifications', true, false],
      ['Visual Journey Builder', true, 'Limited automations'],
      ['POS-attributed revenue reporting', true, true],
      ['Abandoned cart & winback flows', true, 'Paid add-on'],
      ['Per-dispensary pricing (not per-brand)', true, false],
      ['Free migration & white-glove onboarding', true, false],
    ],
    aiq: [
      ['Wallet loyalty (Apple & Google Wallet)', true, false],
      ['Native push notifications', true, 'SMS only'],
      ['Visual no-code Journey Builder', true, false],
      ['POS-attributed revenue reporting', true, 'Partial / custom dev'],
      ['Abandoned cart & winback flows', true, false],
      ['Onboarding under 2 weeks', true, false],
      ['Free migration & white-glove onboarding', true, false],
    ],
    other: [
      ['Wallet loyalty (Apple & Google Wallet)', true, false],
      ['Cannabis compliance built-in (I-502, AUMA)', true, false],
      ['POS integrations (Dutchie, Treez, Jane)', true, false],
      ['State-aware send-time enforcement', true, false],
      ['Strain & product-aware segmentation', true, false],
      ['Revenue attribution without Zapier', true, false],
      ['Free migration & white-glove onboarding', true, false],
    ],
  };

  const names = { springbig: 'SpringBig', aiq: 'Alpine IQ', other: 'Generic ESP' };
  const m = meta[pick];

  return (
    <section className="section-y bg-white border-t border-[#EDEFF2]">
      <div className="container-page">

        {/* Tab switcher */}
        <div className="flex items-center gap-1 p-1 bg-[#F4F4F6] rounded-lg w-fit max-w-full mx-auto mb-10 md:mb-12 overflow-x-auto" style={{scrollSnapType: 'x mandatory'}}>
          {Object.keys(rows).map(k => (
            <button key={k} onClick={() => setPick(k)} style={{scrollSnapAlign: 'start'}}
              className={`px-3 sm:px-4 h-10 sm:h-9 rounded-md text-[13px] font-medium transition-colors whitespace-nowrap ${pick === k ? 'bg-white text-[#161518] shadow-[0_1px_2px_rgba(17,24,28,0.08)]' : 'text-[#656971] hover:text-[#161518]'}`}>
              Sticky vs {names[k]}
            </button>
          ))}
        </div>

        {/* Per-tab header */}
        <div className="max-w-[880px] mx-auto mb-10">
          <SectionHead center eyebrow={m.eyebrow} title={m.title} subtitle={m.subtitle} />
        </div>

        {/* Comparison table, desktop grid, mobile cards */}
        <div className="max-w-[880px] mx-auto bg-white rounded-2xl border border-[#E6E8EB] overflow-hidden hidden md:block">
          <div className="grid grid-cols-[1.6fr_1fr_1fr]">
            {/* Column headers */}
            <div className="p-4 border-b border-[#EDEFF2] text-[11px] uppercase tracking-[0.08em] text-[#898D94] font-medium flex items-end">Feature</div>
            <div className="p-4 border-b border-l border-[#EDEFF2] bg-[rgba(236,91,37,0.06)] text-center">
              <div className="flex items-center justify-center gap-1.5">
                <img src="../assets/sticky-mark.png" className="h-5 w-auto" alt="" />
                <span style={{fontFamily: 'Margot, cursive', fontStyle: 'italic'}} className="text-[20px] text-[var(--sticky-orange)] leading-none pb-0.5">sticky</span>
              </div>
            </div>
            <div className="p-4 border-b border-l border-[#EDEFF2] text-center">
              <span className="text-[14px] font-medium text-[#656971]">{names[pick]}</span>
            </div>

            {/* Rows */}
            {rows[pick].map(([label, a, b], i) => (
              <React.Fragment key={label}>
                <div className={`p-4 text-[14px] text-[#27272B] ${i < rows[pick].length - 1 ? 'border-b border-[#EDEFF2]' : ''}`}>{label}</div>
                <div className={`p-4 border-l border-[#EDEFF2] text-center bg-[rgba(236,91,37,0.03)] ${i < rows[pick].length - 1 ? 'border-b border-[#EDEFF2]' : ''}`}>
                  {a === true
                    ? <i data-lucide="check" className="w-4 h-4 text-[#0E8157] inline"></i>
                    : <span className="text-[13px] text-[#27272B]">{a}</span>}
                </div>
                <div className={`p-4 border-l border-[#EDEFF2] text-center ${i < rows[pick].length - 1 ? 'border-b border-[#EDEFF2]' : ''}`}>
                  {b === true
                    ? <i data-lucide="check" className="w-4 h-4 text-[#0E8157] inline"></i>
                    : b === false
                    ? <i data-lucide="minus" className="w-4 h-4 text-[#C6CED6] inline"></i>
                    : <span className="text-[13px] text-[#898D94]">{b}</span>}
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Mobile-only stacked card layout */}
        <div className="md:hidden max-w-[440px] mx-auto flex flex-col gap-3">
          {rows[pick].map(([label, a, b]) => (
            <div key={label} className="bg-white rounded-xl border border-[#E6E8EB] p-4">
              <div className="text-[14px] font-medium text-[#161518] leading-snug" style={{textWrap:'balance'}}>{label}</div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-[rgba(236,91,37,0.06)] border border-[rgba(236,91,37,0.18)] p-3">
                  <div className="flex items-center gap-1 mb-1.5">
                    <img src="../assets/sticky-mark.png" className="h-3.5 w-auto" alt="" />
                    <span style={{fontFamily:'Margot,cursive',fontStyle:'italic'}} className="text-[14px] text-[var(--sticky-orange)] leading-none">sticky</span>
                  </div>
                  <div className="text-[13px] text-[#27272B] leading-snug">
                    {a === true ? <span className="inline-flex items-center gap-1 text-[#0E8157] font-medium"><i data-lucide="check" className="w-3.5 h-3.5"></i> Yes</span> : a}
                  </div>
                </div>
                <div className="rounded-lg bg-[#FAFAFB] border border-[#EDEFF2] p-3">
                  <div className="text-[11px] uppercase tracking-[0.08em] text-[#898D94] font-medium mb-1.5">{names[pick]}</div>
                  <div className="text-[13px] text-[#656971] leading-snug">
                    {b === true ? <span className="inline-flex items-center gap-1 text-[#0E8157] font-medium"><i data-lucide="check" className="w-3.5 h-3.5"></i> Yes</span>
                      : b === false ? <span className="inline-flex items-center gap-1 text-[#C6CED6]"><i data-lucide="minus" className="w-3.5 h-3.5"></i> No</span>
                      : b}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Per-tab quote */}
        <div className="max-w-[640px] mx-auto mt-10 bg-[#FAFAFB] rounded-2xl border border-[#EDEFF2] p-6 text-center">
          <p className="text-[16px] text-[#27272B] leading-relaxed" style={{textWrap: 'pretty'}}>
            <span className="text-[var(--sticky-orange)] mr-1">"</span>{m.quote.replace(/^"|"$/g, '')}<span className="text-[var(--sticky-orange)] ml-1">"</span>
          </p>
          <p className="mt-3 text-[12px] text-[#898D94]">{m.quoteBy}</p>
        </div>

        {/* CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <MButton variant="orange" size="lg" iconRight="arrow-right" onClick={() => window.location.href='book-demo.html'} className="w-full sm:w-auto">{m.cta}</MButton>
          <MButton variant="outline" size="lg" className="w-full sm:w-auto">{m.ctaSecondary}</MButton>
        </div>

      </div>
    </section>
  );
};

Object.assign(window, { WalletLoyalty, Switcher });
