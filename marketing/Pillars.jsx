// Product pillars, the five channels + Journey Builder
const Pillars = () => {
  React.useEffect(() => window.lucide?.createIcons());
  const pillars = [
    { icon: 'mail', name: 'Email', color: '#EC5B25', blurb: 'Drag-and-drop builder, deliverability baked in, strain-aware product blocks.', href: 'email.html' },
    { icon: 'message-square', name: 'SMS & MMS', color: '#F59E0B', blurb: 'Two-way texting, A2P-compliant short codes, auto-segment by purchase history.', href: 'sms.html' },
    { icon: 'bell', name: 'Push', color: '#7C3AED', blurb: 'Native wallet push + browser push. Fire from the same journey, no new SDK.' },
    { icon: 'credit-card', name: 'Wallet Loyalty', color: '#0E8157', blurb: 'The original. True Apple &amp; Google Wallet cards, not a link-to-a-web-page.', href: 'wallet.html' },
    { icon: 'sparkles', name: 'Playbooks · AI', color: '#EC5B25', blurb: 'Sticky AI scans your POS, finds the moments, drafts the multi-channel journey. You approve.', href: 'playbooks.html', badge: 'Soon' },
    { icon: 'git-branch', name: 'Journey Builder', color: '#1068EF', blurb: 'Abandoned cart, welcome, winback, review requests, all in one canvas.', href: 'journey-builder.html' },
  ];
  return (
    <section className="section-y bg-white border-t border-[#EDEFF2]">
      <div className="container-page">
        <SectionHead
          eyebrow="One platform, every channel"
          title="The whole retention stack. No duct tape."
          subtitle="We built every channel natively, not as acquired bolt-ons. Send a journey that hops from SMS to push to wallet without touching a Zapier."
        />
        <div className="mt-10 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4">
          {pillars.map(p => (
            <a key={p.name} href={p.href || '#'} className="group relative block bg-[#FAFAFB] rounded-2xl border border-[#EDEFF2] p-6 hover:bg-white hover:border-[#E6E8EB] hover:shadow-[0_8px_24px_-8px_rgba(17,24,28,0.08)] transition-all cursor-pointer">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-5" style={{background: `${p.color}15`, color: p.color}}>
                <i data-lucide={p.icon} className="w-5 h-5"></i>
              </div>
              <div className="flex items-center gap-2 mb-1.5">
                <div className="text-[18px] font-medium tracking-tight text-[#161518]">{p.name}</div>
                {p.badge && (
                  <span className="text-[10px] font-medium tracking-[0.06em] uppercase px-1.5 py-0.5 rounded bg-[var(--sticky-orange)]/10 text-[var(--sticky-orange)]">{p.badge}</span>
                )}
              </div>
              <p className="text-[14px] leading-[1.5] text-[#5F5F61]" dangerouslySetInnerHTML={{__html: p.blurb}}></p>
              <div className="mt-5 flex items-center gap-1 text-[13px] font-medium text-[var(--sticky-orange)] opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <i data-lucide="arrow-right" className="w-3.5 h-3.5"></i>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { Pillars });
