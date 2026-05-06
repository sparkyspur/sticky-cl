// Stats, testimonial, pricing teaser, CTA, footer
const Stats = () => {
  React.useEffect(() => window.lucide?.createIcons());
  const stats = [
    ['$1.2B', 'Revenue attributed to Sticky in 2025'],
    ['2.4×', 'Average lift in repeat visit rate'],
    ['38%', 'Of Sticky email lifts from wallet re-engagement'],
    ['1,400+', 'Dispensaries running on Sticky today'],
  ];
  return (
    <section className="py-20 bg-[#FAFAFB] border-y border-[#EDEFF2]">
      <div className="max-w-[1240px] mx-auto px-6 grid grid-cols-4 gap-8">
        {stats.map(([v, l]) => (
          <div key={l}>
            <div className="text-[52px] leading-none font-medium tracking-[-0.03em] text-[#161518]" style={{fontFamily: 'Owners, Geist'}}>{v}</div>
            <div className="text-[13px] text-[#5F5F61] mt-2 leading-snug" style={{textWrap: 'balance'}}>{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Testimonial = () => {
  React.useEffect(() => window.lucide?.createIcons());
  return (
    <section className="py-28 bg-white">
      <div className="max-w-[1000px] mx-auto px-6">
        <div className="relative">
          <div className="absolute -top-6 -left-2 text-[140px] leading-none text-[var(--sticky-orange)] opacity-20" style={{fontFamily: 'Margot, cursive', fontStyle: 'italic'}}>&ldquo;</div>
          <blockquote className="relative text-[34px] leading-[1.2] tracking-[-0.018em] text-[#161518] font-medium" style={{textWrap: 'balance'}}>
            We left SpringBig on a Friday and sent our first Sticky journey the following Tuesday. Two weeks in, our loyalty redemption rate doubled, and the staff actually enjoys using it. The wallet cards alone pay for the platform.
          </blockquote>
          <div className="mt-8 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#161518] text-white flex items-center justify-center font-medium">DR</div>
            <div>
              <div className="text-[15px] font-medium">Dana Rivera</div>
              <div className="text-[13px] text-[#656971]">Head of Marketing, Green Leaf Co. · 14 locations</div>
            </div>
            <div className="ml-auto flex items-center gap-6 text-[12px] text-[#898D94]">
              <div><div className="text-[24px] font-medium text-[#161518] tabular-nums">+42%</div>Repeat visits</div>
              <div><div className="text-[24px] font-medium text-[#161518] tabular-nums">8×</div>ROI in 90 days</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Integrations = () => {
  React.useEffect(() => window.lucide?.createIcons());
  const cats = [
    ['Cannabis POS', ['Dutchie', 'Treez', 'Flowhub', 'Blaze', 'Cova', 'Greenline', 'TechPOS', 'Growflow', 'MJ Freeway', 'POSaBIT', 'Proteus420', 'Givex POS']],
    ['CRM &amp; marketing', ['Klaviyo', 'HubSpot CRM', 'Marsello', 'Alpine IQ', 'Breadstack']],
    ['Commerce', ['Shopify']],
  ];
  return (
    <section className="py-28 bg-[#F4F4F6]">
      <div className="max-w-[1240px] mx-auto px-6">
        <SectionHead center
          eyebrow="Integrations"
          title="Plugs into everything your store already runs on."
          subtitle="Real two-way sync with every major dispensary POS. Customers, orders, inventory, live, not nightly."
        />
        <div className="mt-16 grid grid-cols-2 gap-6">
          {cats.map(([cat, items]) => (
            <div key={cat} className="bg-white rounded-2xl border border-[#E6E8EB] p-6">
              <div className="text-[12px] uppercase tracking-[0.06em] text-[#898D94] mb-4" dangerouslySetInnerHTML={{__html: cat}}></div>
              <div className="flex flex-col gap-2.5">
                {items.map(n => (
                  <div key={n} className="flex items-center gap-2.5 text-[14px] text-[#27272B]">
                    <div className="w-8 h-8 rounded-md bg-[#F4F4F6] flex items-center justify-center text-[12px] font-medium text-[#5F5F61]">{n[0]}</div>
                    {n}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BigCTA = () => (
  <section className="py-28 bg-white">
    <div className="max-w-[1240px] mx-auto px-6">
      <div className="relative overflow-hidden rounded-[32px] p-16 text-center" style={{
        background: 'radial-gradient(800px 400px at 50% 20%, rgba(255,255,255,0.18), transparent 60%), linear-gradient(135deg, #EC5B25, #DA5B06)'
      }}>
        <img src={window.__resources.starShape} className="absolute top-10 right-16 w-28 opacity-30 rotate-12" alt="" />
        <img src={window.__resources.starShape} className="absolute bottom-10 left-16 w-20 opacity-20 -rotate-12" alt="" />
        <div className="relative">
          <h2 className="text-[56px] leading-[1] tracking-[-0.03em] font-medium text-white max-w-[720px] mx-auto" style={{textWrap: 'balance'}}>
            Your customers deserve more than a punch card.
          </h2>
          <p className="text-[18px] text-white/85 mt-5 max-w-[540px] mx-auto leading-[1.5]" style={{textWrap: 'pretty'}}>
            Start free. We&apos;ll migrate your old platform for you, lists, templates, loyalty balances and all.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <MButton variant="on-dark" size="lg" iconRight="arrow-right">Start free</MButton>
            <MButton variant="on-dark-ghost" size="lg" onClick={() => window.location.href='book-demo.html'}>Book a 20-min demo</MButton>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => {
  React.useEffect(() => window.lucide?.createIcons());
  const cols = [
    ['Platform', ['Email', 'SMS &amp; MMS', 'Push', 'Wallet Loyalty', 'Playbooks &middot; AI', 'Journey Builder']],
    ['Solutions', ['Single store', 'Multi-location', 'Vertically-integrated', 'Delivery', 'Agencies']],
    ['Resources', ['Playbooks', 'Benchmarks report', 'Compliance guide', 'API docs', 'Changelog']],
    ['Company', ['About', 'Customers', 'Careers', 'Press', 'Contact']],
  ];
  return (
    <footer className="bg-[#161518] text-white/80 pt-20 pb-10">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr_1fr] gap-10 pb-14 border-b border-white/10">
          <div>
            <div className="flex items-center gap-1.5 mb-4">
              <img src={window.__resources.stickyMark} className="h-7 w-auto" alt="" />
              <span style={{fontFamily: 'Margot, cursive', fontStyle: 'italic'}} className="text-[32px] text-[var(--sticky-orange)] leading-none pb-0.5">sticky</span>
            </div>
            <p className="text-[13px] leading-[1.5] text-white/60 max-w-[280px]">The retention platform built for cannabis retail. Email, SMS, push, and wallet-based loyalty, on one canvas.</p>
            <div className="mt-6 flex items-center gap-2">
              {[
                { key: 'twitter', label: 'X', icon: 'at-sign' },
                { key: 'linkedin', label: 'LinkedIn', icon: 'briefcase' },
                { key: 'instagram', label: 'Instagram', icon: 'camera' },
                { key: 'youtube', label: 'YouTube', icon: 'play' },
              ].map(i => (
                <a key={i.key} title={i.label} className="w-8 h-8 rounded-md border border-white/15 hover:border-white/40 hover:bg-white/5 flex items-center justify-center">
                  <i data-lucide={i.icon} className="w-3.5 h-3.5"></i>
                </a>
              ))}
            </div>
          </div>
          {cols.map(([t, items]) => (
            <div key={t}>
              <div className="text-[13px] font-medium text-white mb-4">{t}</div>
              <div className="flex flex-col gap-2.5">
                {items.map(x => <a key={x} className="text-[13px] text-white/60 hover:text-white" dangerouslySetInnerHTML={{__html: x}}></a>)}
              </div>
            </div>
          ))}
        </div>
        <div className="pt-6 flex items-center justify-between text-[12px] text-white/50">
          <div>© 2026 Sticky, Inc. Cannabis marketing, handled.</div>
          <div className="flex items-center gap-6">
            <a>Privacy</a><a>Terms</a><a>Security</a><a>DPA</a>
            <span className="flex items-center gap-1.5"><i data-lucide="shield-check" className="w-3.5 h-3.5"></i>SOC 2 Type II</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

Object.assign(window, { Stats, Testimonial, Integrations, BigCTA, Footer });
