// Marketing homepage shared UI primitives
const MButton = ({ variant = 'primary', size = 'md', icon, iconRight, children, className = '', ...rest }) => {
  const base = 'inline-flex items-center justify-center gap-1.5 whitespace-nowrap font-medium transition-all cursor-pointer select-none';
  const sizes = {
    sm: 'h-9 px-3.5 text-[13px] rounded-md',
    md: 'h-11 px-5 text-[14px] rounded-lg',
    lg: 'h-[52px] px-6 text-[15px] rounded-lg',
  };
  const variants = {
    primary: 'bg-[#161518] text-white hover:bg-black',
    orange: 'bg-[#EC5B25] text-white hover:bg-[#DA5B06] shadow-[0_1px_0_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.2)]',
    outline: 'bg-white text-[#161518] border border-[#E6E8EB] hover:bg-[#F8F9FA]',
    ghost: 'text-[#27272B] hover:bg-[#F4F4F6]',
    'on-dark': 'bg-white text-[#161518] hover:bg-[#F4F4F6]',
    'on-dark-ghost': 'text-white border border-white/25 hover:bg-white/10',
  };
  return (
    <button type="button" className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      {icon && <i data-lucide={icon} className="w-4 h-4"></i>}
      {children}
      {iconRight && <i data-lucide={iconRight} className="w-4 h-4"></i>}
    </button>
  );
};

const Eyebrow = ({ children, tone = 'orange' }) => (
  <div className={`inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.04em] uppercase ${tone === 'orange' ? 'text-[var(--sticky-orange)]' : 'text-white/70'}`}>
    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
    {children}
  </div>
);

const SectionHead = ({ eyebrow, title, subtitle, center = false, dark = false }) => (
  <div className={`reveal flex flex-col gap-3 md:gap-4 ${center ? 'items-center text-center' : ''} max-w-[720px] ${center ? 'mx-auto' : ''}`}>
    {eyebrow && <Eyebrow tone={dark ? 'light' : 'orange'}>{eyebrow}</Eyebrow>}
    <h2 className={`t-display-md font-medium ${dark ? 'text-white' : 'text-[#161518]'}`} style={{textWrap: 'balance'}}>{title}</h2>
    {subtitle && <p className={`t-lead ${dark ? 'text-white/70' : 'text-[#656971]'}`} style={{textWrap: 'pretty'}}>{subtitle}</p>}
  </div>
);

Object.assign(window, { MButton, Eyebrow, SectionHead });
