// Journey Builder deep-dive, visual canvas mock
const JourneyBuilder = () => {
  React.useEffect(() => window.lucide?.createIcons());
  return (
    <section className="section-y bg-[#F4F4F6]">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-24">
            <SectionHead
              eyebrow="Journey Builder"
              title="One canvas. Every message your customer will ever get."
              subtitle="Welcome series. Abandoned cart. Post-purchase review. VIP winback. Birthday drops. It&apos;s all just a journey, drag nodes, connect them, go live."
            />
            <div className="mt-8 flex flex-col gap-3">
              {[
                ['zap', 'Triggers from POS', 'First visit, nth purchase, cart abandon, review left, tier-up.'],
                ['split', 'Split by anything', 'Last strain category, LTV, days-since, geo-fence entry.'],
                ['sparkles', 'AI copy, on-brand', 'Generate subject lines + SMS variants that respect state compliance.'],
                ['timer', 'Wait, throttle, dedupe', 'Never message the same customer twice in the same hour. Guaranteed.'],
              ].map(([i,t,b]) => (
                <div key={t} className="flex gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#E6E8EB] flex items-center justify-center shrink-0">
                    <i data-lucide={i} className="w-4 h-4 text-[var(--sticky-orange)]"></i>
                  </div>
                  <div>
                    <div className="text-[14px] font-medium text-[#161518]">{t}</div>
                    <div className="text-[13px] text-[#5F5F61]">{b}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-3">
              <MButton variant="primary" iconRight="arrow-right">Explore Journey Builder</MButton>
              <MButton variant="outline">See 12 prebuilt journeys</MButton>
            </div>
          </div>

          <JourneyCanvas />
        </div>
      </div>
    </section>
  );
};

const JourneyCanvas = () => {
  React.useEffect(() => window.lucide?.createIcons());
  const Node = ({ x, y, w = 200, children, tone = 'default' }) => {
    const tones = {
      default: 'bg-white border-[#E6E8EB]',
      trigger: 'bg-[#FEF0E9] border-[var(--sticky-orange)]',
      split: 'bg-white border-[#A5B4FC] border-dashed',
      email: 'bg-white border-[#E6E8EB]',
    };
    return (
      <div className={`absolute rounded-xl border ${tones[tone]} shadow-[0_4px_12px_rgba(17,24,28,0.06)] p-3`} style={{left: x, top: y, width: w}}>
        {children}
      </div>
    );
  };

  return (
    <div className="relative bg-white rounded-2xl border border-[#E6E8EB] shadow-[0_20px_50px_-20px_rgba(17,24,28,0.18)] overflow-hidden">
      <div className="h-10 border-b border-[#EDEFF2] bg-[#FAFAFB] px-3 flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]"></span>
        <div className="mx-auto text-[11px] text-[#898D94]">Cart abandoned · Live</div>
        <span className="inline-flex items-center gap-1 text-[10px] text-[#065F46] bg-[#ECFDF5] border border-[#6EE7B7] rounded-md px-1.5 py-0.5"><span className="w-1 h-1 rounded-full bg-[#059669]"></span>LIVE</span>
      </div>
      <div className="relative h-[580px]" style={{
        backgroundImage: 'radial-gradient(circle, #E6E8EB 1px, transparent 1px)',
        backgroundSize: '16px 16px'
      }}>
        {/* connectors SVG layer */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 500 580" preserveAspectRatio="none">
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L8,5 L0,10 z" fill="#C6CED6"/>
            </marker>
          </defs>
          <g fill="none" stroke="#C6CED6" strokeWidth="1.5" markerEnd="url(#arr)">
            <path d="M250,78 L250,120"/>
            <path d="M250,172 L140,214"/>
            <path d="M250,172 L360,214"/>
            <path d="M140,278 L140,320"/>
            <path d="M360,278 L360,320"/>
            <path d="M140,380 L140,420"/>
            <path d="M360,380 L250,460"/>
            <path d="M140,488 L250,460"/>
          </g>
        </svg>

        <Node x={150} y={28} w={200} tone="trigger">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-[var(--sticky-orange)] text-white flex items-center justify-center">
              <i data-lucide="zap" className="w-3.5 h-3.5"></i>
            </div>
            <div>
              <div className="text-[11px] text-[#898D94]">Trigger</div>
              <div className="text-[13px] font-medium">Cart abandoned · 30 min</div>
            </div>
          </div>
        </Node>

        <Node x={150} y={120} w={200} tone="split">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-[#EEF2FF] text-[#3730A3] flex items-center justify-center">
              <i data-lucide="split" className="w-3.5 h-3.5"></i>
            </div>
            <div>
              <div className="text-[11px] text-[#898D94]">Split</div>
              <div className="text-[13px] font-medium">Has SMS consent?</div>
            </div>
          </div>
        </Node>

        <Node x={40} y={214} w={200}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-md bg-[#FFF3EB] text-[#D97706] flex items-center justify-center">
              <i data-lucide="message-square" className="w-3.5 h-3.5"></i>
            </div>
            <div>
              <div className="text-[11px] text-[#898D94]">SMS</div>
              <div className="text-[13px] font-medium">Hey {'{name}'}, still thinking?</div>
            </div>
          </div>
          <div className="text-[10px] text-[#656971] bg-[#F4F4F6] rounded px-2 py-1 truncate">Your Blue Dream is almost out, here&apos;s 10% off.</div>
        </Node>

        <Node x={260} y={214} w={200}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-md bg-[#FEF0E9] text-[var(--sticky-orange)] flex items-center justify-center">
              <i data-lucide="mail" className="w-3.5 h-3.5"></i>
            </div>
            <div>
              <div className="text-[11px] text-[#898D94]">Email</div>
              <div className="text-[13px] font-medium">You left these behind</div>
            </div>
          </div>
          <div className="text-[10px] text-[#656971] bg-[#F4F4F6] rounded px-2 py-1 truncate">Product block · dynamic cart items</div>
        </Node>

        <Node x={40} y={320} w={200}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-[#F4F4F6] text-[#27272B] flex items-center justify-center">
              <i data-lucide="timer" className="w-3.5 h-3.5"></i>
            </div>
            <div>
              <div className="text-[11px] text-[#898D94]">Wait</div>
              <div className="text-[13px] font-medium">24 hours</div>
            </div>
          </div>
        </Node>

        <Node x={260} y={320} w={200}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-[#F4F4F6] text-[#27272B] flex items-center justify-center">
              <i data-lucide="timer" className="w-3.5 h-3.5"></i>
            </div>
            <div>
              <div className="text-[11px] text-[#898D94]">Wait</div>
              <div className="text-[13px] font-medium">48 hours</div>
            </div>
          </div>
        </Node>

        <Node x={40} y={420} w={200}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-md bg-[#F5F3FF] text-[#7C3AED] flex items-center justify-center">
              <i data-lucide="bell" className="w-3.5 h-3.5"></i>
            </div>
            <div>
              <div className="text-[11px] text-[#898D94]">Push</div>
              <div className="text-[13px] font-medium">Wallet reminder</div>
            </div>
          </div>
          <div className="text-[10px] text-[#656971] bg-[#F4F4F6] rounded px-2 py-1 truncate">Your 10% off expires at midnight.</div>
        </Node>

        <Node x={190} y={470} w={200}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-[#ECFDF5] text-[#065F46] flex items-center justify-center">
              <i data-lucide="flag" className="w-3.5 h-3.5"></i>
            </div>
            <div>
              <div className="text-[11px] text-[#898D94]">Goal</div>
              <div className="text-[13px] font-medium">Purchase complete</div>
            </div>
          </div>
        </Node>

        {/* stat chip */}
        <div className="absolute right-3 bottom-3 bg-white border border-[#E6E8EB] rounded-lg px-3 py-2 shadow-sm text-[11px] flex items-center gap-3">
          <div><div className="text-[#898D94]">Recovered</div><div className="font-medium tabular-nums text-[13px]">$18,240</div></div>
          <div className="w-px h-6 bg-[#EDEFF2]"></div>
          <div><div className="text-[#898D94]">Conv rate</div><div className="font-medium tabular-nums text-[13px]">12.4%</div></div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { JourneyBuilder, JourneyCanvas });
