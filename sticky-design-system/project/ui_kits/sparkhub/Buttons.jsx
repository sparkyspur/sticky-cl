// Shared small pieces — buttons, badges
const Button = ({ variant = 'primary', size = 'md', icon, children, className = '', ...rest }) => {
  const base = 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sticky-orange)] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';
  const sizes = { sm: 'h-9 px-3 text-[13px]', md: 'h-10 px-4 text-[14px]', lg: 'h-11 px-8 text-[14px]', icon: 'h-9 w-9 p-0' };
  const variants = {
    primary: 'bg-[var(--sticky-orange)] text-white hover:bg-[var(--sticky-orange-hover)]',
    outline: 'bg-white text-[var(--fg-1)] border border-[var(--border-1)] hover:bg-[var(--gray-50)]',
    'outline-solid': 'bg-white text-[var(--sticky-orange)] border border-[var(--border-1)] hover:bg-[var(--gray-50)]',
    ghost: 'text-[var(--fg-1)] hover:bg-[var(--gray-100)]',
    destructive: 'bg-[var(--color-danger)] text-white hover:opacity-90',
    link: 'text-[var(--sticky-orange)] underline underline-offset-4 hover:opacity-80 h-auto p-0',
  };
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      {icon && <i data-lucide={icon} className="w-4 h-4"></i>}
      {children}
    </button>
  );
};

const Badge = ({ tone = 'default', dot = false, children }) => {
  const tones = {
    default: 'bg-[var(--sticky-orange)] text-white border-transparent',
    sent: 'bg-[#ECFDF5] text-[#065F46] border-[#6EE7B7]',
    scheduled: 'bg-[#FFF7ED] text-[#9A3412] border-[#FDBA74]',
    draft: 'bg-[#EEF2FF] text-[#3730A3] border-[#A5B4FC]',
    queued: 'bg-[#F5F3FF] text-[#5B21B6] border-[#C4B5FD]',
    archived: 'bg-[#F1F5F9] text-[#334155] border-[#CBD5E1]',
    danger: 'bg-[#FEF2F2] text-[#991B1B] border-[#FCA5A5]',
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current"></span>}
      {children}
    </span>
  );
};

Object.assign(window, { Button, Badge });
