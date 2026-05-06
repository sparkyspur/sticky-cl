// Wallet Loyalty deep-dive, the "we invented this" moment
const WalletLoyalty = () => {
  React.useEffect(() => window.lucide?.createIcons());
  return (
    <section className="py-28 bg-[#161518] text-white relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full" style={{background: 'radial-gradient(circle, rgba(236,91,37,0.25), transparent 70%)'}}></div>
      <div className="relative max-w-[1240px] mx-auto px-6">
        <div className="grid grid-cols-[1.1fr_1fr] gap-16 items-center">
          <div>
            <SectionHead dark
              eyebrow="Wallet loyalty · since 2019"
              title="We invented wallet-based loyalty for cannabis. Everyone else is catching up."
              subtitle="Apple Wallet. Google Wallet. Real cards that sit next to your customer's boarding pass, not a punch-card iframe pretending to be one. It&apos;s why retention at Sticky dispensaries is 2.4× the industry average."
            />
            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6">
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
            <div className="mt-10 flex items-center gap-3">
              <MButton variant="orange" size="lg" iconRight="arrow-right">See Sticky Cards in action</MButton>
              <MButton variant="on-dark-ghost" size="lg">Compare to punch-cards</MButton>
            </div>
          </div>
          <div className="relative flex items-center justify-center">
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
                    <img src={window.__resources.stickyMark} className="h-5 w-auto brightness-0 invert" alt="" />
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
  const rows = {
    springbig: [
      ['Wallet-based loyalty (Apple/Google)', true, 'Link-only'],
      ['Native push notifications', true, false],
      ['Visual Journey Builder', true, 'Limited'],
      ['POS-attributed revenue', true, true],
      ['Abandoned cart + winback', true, 'Add-on'],
      ['Per-dispensary pricing (not per-brand)', true, false],
      ['Free migration & onboarding', true, false],
    ],
    aiq: [
      ['Wallet-based loyalty (Apple/Google)', true, false],
      ['Native push notifications', true, 'SMS only'],
      ['Visual Journey Builder', true, false],
      ['POS-attributed revenue', true, 'Partial'],
      ['Abandoned cart + winback', true, false],
      ['Modern UI for staff', true, false],
      ['Free migration & onboarding', true, false],
    ],
    other: [
      ['Wallet-based loyalty (Apple/Google)', true, '-'],
      ['Cannabis-compliant out of the box', true, false],
      ['POS integrations (Dutchie, Treez, Jane)', true, '-'],
      ['State-aware send-time compliance', true, false],
      ['Strain-aware segmentation', true, false],
      ['Free migration & onboarding', true, false],
    ],
  };
  const names = { springbig: 'SpringBig', aiq: 'Alpine IQ', other: 'Generic ESP' };

  return (
    <section className="py-28 bg-white border-t border-[#EDEFF2]">
      <div className="max-w-[1240px] mx-auto px-6">
        <SectionHead center
          eyebrow="Switching is easy"
          title="Why dispensaries are leaving SpringBig and Alpine IQ."
          subtitle="We migrate your lists, templates, and loyalty balances for free. Most teams are sending their first Sticky campaign in under a week."
        />
        <div className="mt-10 flex items-center justify-center gap-1 p-1 bg-[#F4F4F6] rounded-lg w-fit mx-auto">
          {Object.keys(rows).map(k => (
            <button key={k} onClick={() => setPick(k)}
              className={`px-4 h-9 rounded-md text-[13px] font-medium transition-colors ${pick === k ? 'bg-white text-[#161518] shadow-[0_1px_2px_rgba(17,24,28,0.08)]' : 'text-[#656971] hover:text-[#161518]'}`}>
              Sticky vs {names[k]}
            </button>
          ))}
        </div>

        <div className="mt-10 max-w-[880px] mx-auto bg-white rounded-2xl border border-[#E6E8EB] overflow-hidden">
          <div className="grid grid-cols-[1.6fr_1fr_1fr]">
            <div className="p-4 border-b border-[#EDEFF2]"></div>
            <div className="p-4 border-b border-l border-[#EDEFF2] bg-[rgba(236,91,37,0.06)] text-center">
              <div className="flex items-center justify-center gap-1.5">
                <img src={window.__resources.stickyMark} className="h-5 w-auto" alt="" />
                <span style={{fontFamily: 'Margot, cursive', fontStyle: 'italic'}} className="text-[20px] text-[var(--sticky-orange)] leading-none pb-0.5">sticky</span>
              </div>
            </div>
            <div className="p-4 border-b border-l border-[#EDEFF2] text-center text-[14px] font-medium text-[#656971]">{names[pick]}</div>

            {rows[pick].map(([label, a, b], i) => (
              <React.Fragment key={label}>
                <div className={`p-4 text-[14px] text-[#27272B] ${i < rows[pick].length - 1 ? 'border-b border-[#EDEFF2]' : ''}`}>{label}</div>
                <div className={`p-4 border-l border-[#EDEFF2] text-center bg-[rgba(236,91,37,0.03)] ${i < rows[pick].length - 1 ? 'border-b' : ''}`}>
                  {a === true ? <i data-lucide="check" className="w-4 h-4 text-[#0E8157] inline"></i> : <span className="text-[13px] text-[#27272B]">{a}</span>}
                </div>
                <div className={`p-4 border-l border-[#EDEFF2] text-center ${i < rows[pick].length - 1 ? 'border-b' : ''}`}>
                  {b === true ? <i data-lucide="check" className="w-4 h-4 text-[#0E8157] inline"></i> :
                   b === false ? <i data-lucide="minus" className="w-4 h-4 text-[#C6CED6] inline"></i> :
                   <span className="text-[13px] text-[#898D94]">{b}</span>}
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-3">
          <MButton variant="orange" size="lg" iconRight="arrow-right">Get a switch quote</MButton>
          <MButton variant="outline" size="lg">Read a migration story</MButton>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { WalletLoyalty, Switcher });
