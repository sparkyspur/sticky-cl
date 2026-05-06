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
    <section className="section-y-sm bg-[#FAFAFB] border-y border-[#EDEFF2]">
      <div className="container-page grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {stats.map(([v, l]) => (
          <div key={l}>
            <div className="font-medium tracking-[-0.03em] text-[#161518] leading-none" style={{fontFamily: 'Owners, Geist', fontSize:'clamp(36px, 5.5vw, 52px)'}}>{v}</div>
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
    <section className="section-y bg-white">
      <div className="max-w-[1000px] mx-auto container-x">
        <div className="relative">
          <div className="absolute -top-6 -left-2 leading-none text-[var(--sticky-orange)] opacity-20 pointer-events-none" style={{fontFamily: 'Margot, cursive', fontStyle: 'italic', fontSize:'clamp(80px, 14vw, 140px)'}}>&ldquo;</div>
          <blockquote className="relative font-medium tracking-[-0.018em] text-[#161518]" style={{textWrap: 'balance', fontSize:'clamp(22px, 3.4vw, 34px)', lineHeight:'1.2'}}>
            We left SpringBig on a Friday and sent our first Sticky journey the following Tuesday. Two weeks in, our loyalty redemption rate doubled, and the staff actually enjoys using it. The wallet cards alone pay for the platform.
          </blockquote>
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#161518] text-white flex items-center justify-center font-medium shrink-0">DR</div>
              <div>
                <div className="text-[15px] font-medium">Dana Rivera</div>
                <div className="text-[13px] text-[#656971]">Head of Marketing, Green Leaf Co. · 14 locations</div>
              </div>
            </div>
            <div className="sm:ml-auto flex items-center gap-6 text-[12px] text-[#898D94]">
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

  // POS = inner ring (orange / brand). CRM & commerce = outer ring (slate).
  const pos = ['Dutchie','Treez','Flowhub','Blaze','Cova','Greenline','TechPOS','Growflow','MJ Freeway','POSaBIT','Proteus420'];
  const crm = ['Klaviyo','HubSpot','Marsello','Alpine IQ','Breadstack','Shopify'];

  const HubDiagram = () => {
    const W = 920, H = 620, cx = W / 2, cy = H / 2;
    const innerR = 180;   // POS ring
    const outerR = 290;   // CRM ring

    // Distribute evenly around full circle, but rotate so labels don't sit at extreme top/bottom
    const ringPositions = (count, radius, rotate = 0) =>
      Array.from({length: count}, (_, i) => {
        const a = (i / count) * Math.PI * 2 + rotate;
        return { angle: a, x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a) };
      });

    const posNodes = ringPositions(pos.length, innerR, -Math.PI / 2 + 0.05).map((p, i) => ({...p, name: pos[i]}));
    const crmNodes = ringPositions(crm.length, outerR, -Math.PI / 2 + Math.PI / crm.length).map((p, i) => ({...p, name: crm[i]}));

    return (
      <div className="relative w-full" style={{maxWidth: W, margin: '0 auto'}}>
        <style>{`
          @keyframes pulse-dot { 0% { opacity: 0; offset-distance: 0%; } 8% { opacity: 1; } 92% { opacity: 1; } 100% { opacity: 0; offset-distance: 100%; } }
          @keyframes rev-pulse-dot { 0% { opacity: 0; offset-distance: 100%; } 8% { opacity: 1; } 92% { opacity: 1; } 100% { opacity: 0; offset-distance: 0%; } }
          .pulse-dot { animation: pulse-dot 2.6s linear infinite; }
          .pulse-dot.rev { animation-name: rev-pulse-dot; }
          @keyframes ring-spin { to { transform: rotate(360deg); } }
          .ring-spin { transform-origin: ${cx}px ${cy}px; animation: ring-spin 60s linear infinite; }
          .ring-spin-rev { transform-origin: ${cx}px ${cy}px; animation: ring-spin 90s linear infinite reverse; }
          @keyframes core-pulse { 0%, 100% { opacity: 0.35; transform: scale(1); } 50% { opacity: 0.55; transform: scale(1.06); } }
          .core-pulse { transform-origin: ${cx}px ${cy}px; animation: core-pulse 3.2s ease-in-out infinite; }
        `}</style>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{overflow:'visible', display:'block'}}>
          <defs>
            <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EC5B25" stopOpacity="0.4" />
              <stop offset="40%" stopColor="#EC5B25" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#EC5B25" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ring-fade" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#161518" stopOpacity="0" />
              <stop offset="60%" stopColor="#161518" stopOpacity="0" />
              <stop offset="100%" stopColor="#161518" stopOpacity="0.04" />
            </radialGradient>
            <filter id="chip-shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#161518" floodOpacity="0.08" />
            </filter>
            <filter id="hub-shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="8" stdDeviation="14" floodColor="#EC5B25" floodOpacity="0.4" />
            </filter>
          </defs>

          {/* Background atmosphere */}
          <circle cx={cx} cy={cy} r={300} fill="url(#ring-fade)" />
          <circle cx={cx} cy={cy} r={140} fill="url(#core-glow)" className="core-pulse" />

          {/* Concentric guide rings */}
          <circle cx={cx} cy={cy} r={innerR} fill="none" stroke="#D9DCE0" strokeWidth="1" strokeDasharray="2 6" className="ring-spin" />
          <circle cx={cx} cy={cy} r={outerR} fill="none" stroke="#D9DCE0" strokeWidth="1" strokeDasharray="2 6" className="ring-spin-rev" />
          <circle cx={cx} cy={cy} r={innerR} fill="none" stroke="rgba(236,91,37,0.08)" strokeWidth="1" />
          <circle cx={cx} cy={cy} r={outerR} fill="none" stroke="rgba(22,21,24,0.06)" strokeWidth="1" />

          {/* Tick marks on rings (subtle, gives a "dial" feel) */}
          {Array.from({length: 60}).map((_, i) => {
            const a = (i / 60) * Math.PI * 2;
            const r1 = innerR - 4, r2 = innerR + 4;
            return (
              <line key={`tk1-${i}`}
                x1={cx + r1 * Math.cos(a)} y1={cy + r1 * Math.sin(a)}
                x2={cx + r2 * Math.cos(a)} y2={cy + r2 * Math.sin(a)}
                stroke="#C6CED6" strokeOpacity={i % 5 === 0 ? 0.5 : 0.2} strokeWidth="1" />
            );
          })}

          {/* Spokes — POS (solid hairline, brand orange) */}
          {posNodes.map((n) => {
            // Stop short of node and start outside core
            const dx = n.x - cx, dy = n.y - cy;
            const len = Math.hypot(dx, dy);
            const ux = dx / len, uy = dy / len;
            const startGap = 56, endGap = 22;
            return (
              <line key={`spoke-pos-${n.name}`}
                x1={cx + ux * startGap} y1={cy + uy * startGap}
                x2={cx + ux * (len - endGap)} y2={cy + uy * (len - endGap)}
                stroke="#EC5B25" strokeOpacity="0.35" strokeWidth="1" />
            );
          })}

          {/* Pulse dots POS — outbound */}
          {posNodes.map((n, i) => (
            <circle key={`puls-pos-${n.name}`} r="3" fill="#EC5B25"
              style={{
                offsetPath: `path('M ${cx} ${cy} L ${n.x} ${n.y}')`,
                offsetDistance: '0%',
                animationDelay: `${(i * 0.18).toFixed(2)}s`,
              }} className="pulse-dot" />
          ))}

          {/* Spokes — CRM (dashed, slate). Routed past POS ring, originating from inner ring intersection */}
          {crmNodes.map((n) => {
            const dx = n.x - cx, dy = n.y - cy;
            const len = Math.hypot(dx, dy);
            const ux = dx / len, uy = dy / len;
            // Start at inner POS ring edge for "routes through Sticky core" feel
            const startGap = 56, endGap = 30;
            return (
              <line key={`spoke-crm-${n.name}`}
                x1={cx + ux * startGap} y1={cy + uy * startGap}
                x2={cx + ux * (len - endGap)} y2={cy + uy * (len - endGap)}
                stroke="#27272B" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="3 4" />
            );
          })}

          {/* Pulse dots CRM — inbound (data flowing back to Sticky) */}
          {crmNodes.map((n, i) => (
            <circle key={`puls-crm-${n.name}`} r="2.5" fill="#161518"
              style={{
                offsetPath: `path('M ${cx} ${cy} L ${n.x} ${n.y}')`,
                offsetDistance: '0%',
                animationDelay: `${(i * 0.34).toFixed(2)}s`,
                animationDuration: '3.2s',
              }} className="pulse-dot rev" />
          ))}

          {/* POS node chips */}
          {posNodes.map((n) => {
            const w = Math.max(64, n.name.length * 7 + 20);
            return (
              <g key={`chip-pos-${n.name}`} filter="url(#chip-shadow)">
                <rect x={n.x - w/2} y={n.y - 14} width={w} height={28} rx={14}
                  fill="white" stroke="rgba(236,91,37,0.35)" strokeWidth="1" />
                <circle cx={n.x - w/2 + 12} cy={n.y} r={3} fill="#EC5B25" />
                <text x={n.x + 4} y={n.y + 4} textAnchor="middle"
                  fontSize="11" fontFamily="Inter Tight, sans-serif" fontWeight="500" fill="#161518">
                  {n.name}
                </text>
              </g>
            );
          })}

          {/* CRM node chips */}
          {crmNodes.map((n) => {
            const w = Math.max(72, n.name.length * 7 + 24);
            return (
              <g key={`chip-crm-${n.name}`} filter="url(#chip-shadow)">
                <rect x={n.x - w/2} y={n.y - 15} width={w} height={30} rx={15}
                  fill="white" stroke="#E6E8EB" strokeWidth="1" />
                <text x={n.x} y={n.y + 4} textAnchor="middle"
                  fontSize="11" fontFamily="Inter Tight, sans-serif" fontWeight="500" fill="#27272B">
                  {n.name}
                </text>
              </g>
            );
          })}

          {/* Core hub */}
          <circle cx={cx} cy={cy} r={52} fill="#161518" filter="url(#hub-shadow)" />
          <circle cx={cx} cy={cy} r={52} fill="none" stroke="rgba(236,91,37,0.5)" strokeWidth="1" />
          <circle cx={cx} cy={cy} r={46} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <image href="../assets/sticky-mark.png" x={cx - 14} y={cy - 22} width={28} height={28} style={{filter:'brightness(0) invert(1)'}} />
          <text x={cx} y={cy + 22} textAnchor="middle"
            fontSize="18" fontFamily="Margot, cursive" fontStyle="italic" fill="#EC5B25">
            sticky
          </text>

          {/* Ring labels — placed at top, inside each ring */}
          <g>
            <rect x={cx - 64} y={cy - innerR - 11} width={128} height={22} rx={11}
              fill="white" stroke="rgba(236,91,37,0.4)" strokeWidth="1" />
            <text x={cx} y={cy - innerR + 4} textAnchor="middle"
              fontSize="10" fontFamily="Inter Tight, sans-serif" fontWeight="600" fill="#EC5B25"
              style={{letterSpacing:'0.08em', textTransform:'uppercase'}}>
              Cannabis POS
            </text>
          </g>
          <g>
            <rect x={cx - 86} y={cy - outerR - 11} width={172} height={22} rx={11}
              fill="white" stroke="#E6E8EB" strokeWidth="1" />
            <text x={cx} y={cy - outerR + 4} textAnchor="middle"
              fontSize="10" fontFamily="Inter Tight, sans-serif" fontWeight="600" fill="#27272B"
              style={{letterSpacing:'0.08em', textTransform:'uppercase'}}>
              CRM, marketing &amp; commerce
            </text>
          </g>

          {/* Bottom flow legend */}
          <g transform={`translate(${cx - 150} ${cy + outerR + 28})`}>
            <line x1="0" y1="6" x2="22" y2="6" stroke="#EC5B25" strokeOpacity="0.5" strokeWidth="1.5" />
            <circle cx="11" cy="6" r="3" fill="#EC5B25" />
            <text x="30" y="10" fontSize="11" fontFamily="Inter Tight, sans-serif" fill="#5F5F61">Live order &amp; loyalty sync</text>
          </g>
          <g transform={`translate(${cx + 8} ${cy + outerR + 28})`}>
            <line x1="0" y1="6" x2="22" y2="6" stroke="#27272B" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="11" cy="6" r="2.5" fill="#161518" />
            <text x="30" y="10" fontSize="11" fontFamily="Inter Tight, sans-serif" fill="#5F5F61">Customer &amp; campaign data</text>
          </g>
        </svg>
      </div>
    );
  };

  return (
    <section className="section-y bg-[#F4F4F6] overflow-hidden">
      <div className="container-page">
        <SectionHead center
          eyebrow="Integrations"
          title="Plugs into everything your store already runs on."
          subtitle="Real two-way sync with every major dispensary POS. Customers, orders, inventory — live, not nightly."
        />
        <div className="mt-10 md:mt-14">
          <HubDiagram />
        </div>
        {/* Mobile fallback: simple pill list */}
        <div className="mt-8 md:hidden flex flex-wrap justify-center gap-2">
          {[...pos, ...crm].map(n => (
            <span key={n} className="px-3 py-1.5 bg-white border border-[#E6E8EB] rounded-full text-[13px] text-[#27272B]">{n}</span>
          ))}
        </div>
        <p className="text-center text-[13px] text-[#898D94] mt-8">
          Don't see your POS? <a href="book-demo.html" className="text-[#27272B] underline underline-offset-2">Talk to us</a> — we add new integrations regularly.
        </p>
      </div>
    </section>
  );
};

const BigCTA = () => (
  <section className="section-y bg-white">
    <div className="container-page">
      <div className="relative overflow-hidden rounded-[24px] md:rounded-[32px] text-center" style={{
        padding:'clamp(40px, 8vw, 80px) clamp(20px, 5vw, 64px)',
        background: 'radial-gradient(800px 400px at 50% 20%, rgba(255,255,255,0.18), transparent 60%), linear-gradient(135deg, #EC5B25, #DA5B06)'
      }}>
        <img src="../assets/star-shape.png" className="absolute top-6 right-6 md:top-10 md:right-16 w-16 md:w-28 opacity-30 rotate-12 pointer-events-none" alt="" />
        <img src="../assets/star-shape.png" className="absolute bottom-6 left-6 md:bottom-10 md:left-16 w-12 md:w-20 opacity-20 -rotate-12 pointer-events-none" alt="" />
        <div className="relative">
          <h2 className="font-medium text-white max-w-[720px] mx-auto" style={{textWrap: 'balance', fontSize:'clamp(32px, 6vw, 56px)', lineHeight:'1.05', letterSpacing:'-0.03em'}}>
            Your customers deserve more than a punch card.
          </h2>
          <p className="text-white/85 mt-5 max-w-[540px] mx-auto" style={{textWrap: 'pretty', fontSize:'clamp(15px, 1.4vw, 18px)', lineHeight:'1.5'}}>
            Start free. We&apos;ll migrate your old platform for you, lists, templates, loyalty balances and all.
          </p>
          <div className="mt-7 md:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <MButton variant="on-dark" size="lg" iconRight="arrow-right" className="w-full sm:w-auto">Start free</MButton>
            <MButton variant="on-dark-ghost" size="lg" onClick={() => window.location.href='book-demo.html'} className="w-full sm:w-auto">Book a 20-min demo</MButton>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => {
  React.useEffect(() => window.lucide?.createIcons());
  const cols = [
    ['Platform', [
      ['Email', 'email.html'],
      ['SMS &amp; MMS', 'sms.html'],
      ['Push', 'push.html'],
      ['Wallet Loyalty', 'wallet.html'],
      ['Playbooks &middot; AI', 'playbooks.html'],
      ['Journey Builder', 'journey-builder.html'],
    ]],
    ['Solutions', [
      ['Single store', 'solutions/single-location.html'],
      ['Multi-location', 'solutions/multi-location.html'],
      ['Vertically-integrated', 'vertically-integrated.html'],
      ['Delivery', 'delivery.html'],
      ['Agencies', 'partner-program.html'],
    ]],
    ['Resources', [
      ['Playbooks', 'playbooks.html'],
      ['Benchmarks report', 'benchmarks-report.html'],
      ['Compliance guide', 'compliance-guide.html'],
      ['API docs', 'api-docs.html'],
      ['Changelog', 'changelog.html'],
    ]],
    ['Company', [
      ['About', 'about.html'],
      ['Customers', 'customers/canopy-crossroads.html'],
      ['Careers', 'careers.html'],
      ['Press', 'press.html'],
      ['Contact', 'contact-support.html'],
    ]],
  ];
  return (
    <footer className="bg-[#161518] text-white/80 pt-16 md:pt-20 pb-10">
      <div className="container-page">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] gap-8 md:gap-10 pb-10 md:pb-14 border-b border-white/10">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-1.5 mb-4">
              <img src="../assets/sticky-mark.png" className="h-7 w-auto" alt="" />
              <span style={{fontFamily: 'Margot, cursive', fontStyle: 'italic'}} className="text-[32px] text-[var(--sticky-orange)] leading-none pb-0.5">sticky</span>
            </div>
            <p className="text-[13px] leading-[1.5] text-white/60 max-w-[280px]">The retention platform built for cannabis retail. Email, SMS, push, and wallet-based loyalty, on one canvas.</p>
            <div className="mt-6 flex items-center gap-2">
              {[
                { key: 'twitter', label: 'X', icon: 'at-sign', href: 'https://x.com/sticky' },
                { key: 'linkedin', label: 'LinkedIn', icon: 'briefcase', href: 'https://linkedin.com/company/sticky' },
                { key: 'instagram', label: 'Instagram', icon: 'camera', href: 'https://instagram.com/sticky' },
                { key: 'youtube', label: 'YouTube', icon: 'play', href: 'https://youtube.com/@sticky' },
              ].map(i => (
                <a key={i.key} href={i.href} target="_blank" rel="noopener" title={i.label} className="w-8 h-8 rounded-md border border-white/15 hover:border-white/40 hover:bg-white/5 flex items-center justify-center transition-colors">
                  <i data-lucide={i.icon} className="w-3.5 h-3.5"></i>
                </a>
              ))}
            </div>
          </div>
          {cols.map(([t, items]) => (
            <div key={t}>
              <div className="text-[13px] font-medium text-white mb-4">{t}</div>
              <div className="flex flex-col gap-2.5">
                {items.map(([label, href]) => (
                  <a key={label} href={href} className="text-[13px] text-white/60 hover:text-white transition-colors" dangerouslySetInnerHTML={{__html: label}}></a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[12px] text-white/50">
          <div>© 2026 Sticky, Inc. Cannabis marketing, handled.</div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="privacy.html" className="hover:text-white transition-colors">Privacy</a>
            <a href="terms.html" className="hover:text-white transition-colors">Terms</a>
            <a href="security.html" className="hover:text-white transition-colors">Security</a>
            <a href="dpa.html" className="hover:text-white transition-colors">DPA</a>
            <span className="flex items-center gap-1.5"><i data-lucide="shield-check" className="w-3.5 h-3.5"></i>SOC 2 Type II</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

Object.assign(window, { Stats, Testimonial, Integrations, BigCTA, Footer });
