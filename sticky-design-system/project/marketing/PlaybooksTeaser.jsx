// Playbooks teaser, homepage section. Dark, cinematic, hints at the AI scan.
const PlaybooksTeaser = () => {
  React.useEffect(() => window.lucide?.createIcons());
  const examples = [
    { name: 'Wake & Bake', count: '342 customers', trigger: 'Buys flower Mon–Fri 7–9am · 3+ visits', icon: 'sunrise', tint: '#F59E0B' },
    { name: 'Weekend Warriors', count: '218 customers', trigger: 'Visits Fri/Sat only · cart > $80', icon: 'flame', tint: '#EC5B25' },
    { name: 'Chill Nights', count: '184 customers', trigger: 'Buys indica/CBD after 7pm', icon: 'moon', tint: '#7C3AED' },
    { name: 'Birthday Week', count: '67 customers', trigger: 'Birthday in next 7 days', icon: 'gift', tint: '#0E8157' },
  ];

  return (
    <section className="relative py-32 bg-[#0B0B0E] overflow-hidden">
      {/* subtle ember field */}
      <div className="absolute inset-0 opacity-[0.35] pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle at 18% 30%, rgba(236,91,37,0.18) 0%, transparent 35%), radial-gradient(circle at 82% 70%, rgba(245,158,11,0.10) 0%, transparent 40%)'
      }}></div>
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
        maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)'
      }}></div>

      <div className="relative container-page">
        <div className="grid grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="col-span-12 lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#EC5B25]/30 bg-[#EC5B25]/10 text-[11px] font-medium tracking-[0.08em] uppercase text-[#FFB388] mb-6">
              <i data-lucide="sparkles" className="w-3 h-3"></i>
              Shipping soon · Sticky AI
            </div>
            <h2 className="serif text-white font-light mb-6" style={{textWrap: 'balance', fontSize:'clamp(36px, 6vw, 56px)', lineHeight:'1', letterSpacing:'-0.025em'}}>
              Stop staring at a&nbsp;blank canvas.
              <br/>
              <span className="italic" style={{color:'#FFB388'}}>Playbooks</span> writes them for you.
            </h2>
            <p className="text-[17px] leading-[1.55] text-[#A8AAB0] mb-8" style={{textWrap: 'pretty'}}>
              Sticky AI reads your POS, finds the patterns hiding in your customer data, the wake-and-bakers, the Friday warriors, the birthday-week regulars, and drafts the multi-channel journey, copy and all. You approve, it runs.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a href="playbooks.html" className="inline-flex items-center gap-2 bg-white text-[#0B0B0E] px-5 py-3 rounded-full text-[14px] font-medium hover:bg-[#FFB388] transition-colors">
                See how it works <i data-lucide="arrow-right" className="w-4 h-4"></i>
              </a>
              <a href="gate.html?r=playbooks-preview" className="inline-flex items-center gap-2 text-white/80 hover:text-white px-5 py-3 rounded-full text-[14px] font-medium border border-white/15 hover:border-white/30 transition-colors">
                Get early access
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-[12px] text-[#6F7178]">
              <div className="flex items-center gap-2"><i data-lucide="lock" className="w-3.5 h-3.5"></i> Quiet hours respected</div>
              <div className="flex items-center gap-2"><i data-lucide="check-circle-2" className="w-3.5 h-3.5"></i> Human approval required</div>
            </div>
          </div>

          {/* Right: AI scan card */}
          <div className="col-span-12 lg:col-span-7">
            <div className="relative rounded-2xl border border-white/10 bg-[#131318]/80 backdrop-blur-xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] overflow-hidden">
              <div className="h-10 border-b border-white/10 px-3 flex items-center gap-2 bg-black/30">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]"></span>
                <div className="mx-auto text-[11px] mono text-[#A8AAB0]">sticky.ai · scanning 18,420 customers</div>
                <span className="inline-flex items-center gap-1 text-[10px] text-[#FFB388] bg-[#EC5B25]/15 border border-[#EC5B25]/30 rounded-md px-1.5 py-0.5">
                  <span className="w-1 h-1 rounded-full bg-[#EC5B25] animate-pulse"></span>LIVE
                </span>
              </div>

              <div className="p-5">
                <div className="text-[11px] mono uppercase tracking-[0.12em] text-[#6F7178] mb-3">4 patterns detected · 1,287 matched customers</div>
                <div className="grid grid-cols-2 gap-3">
                  {examples.map((e, i) => (
                    <div key={e.name} className="group relative rounded-xl border border-white/8 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/15 p-4 transition-all">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{background: `${e.tint}22`, color: e.tint}}>
                          <i data-lucide={e.icon} className="w-4 h-4"></i>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-0.5">
                            <div className="text-[14px] font-medium text-white truncate">{e.name}</div>
                          </div>
                          <div className="text-[11px] mono text-[#6F7178] mb-1.5">{e.count}</div>
                          <div className="text-[12px] text-[#A8AAB0] leading-snug">{e.trigger}</div>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[11px]">
                        <span className="inline-flex items-center gap-1 text-[#6F7178]">
                          <i data-lucide="git-branch" className="w-3 h-3"></i> 4-step journey drafted
                        </span>
                        <span className="text-[#FFB388] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">Review <i data-lucide="arrow-right" className="w-3 h-3"></i></span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom: thinking strip */}
                <div className="mt-4 rounded-xl border border-white/8 bg-black/30 p-3 flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFB388] animate-pulse"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFB388] animate-pulse" style={{animationDelay:'150ms'}}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFB388] animate-pulse" style={{animationDelay:'300ms'}}></span>
                  </div>
                  <div className="text-[12px] mono text-[#A8AAB0]">Drafting copy variants &middot; testing for compliance &middot; checking quiet hours&hellip;</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { PlaybooksTeaser });
