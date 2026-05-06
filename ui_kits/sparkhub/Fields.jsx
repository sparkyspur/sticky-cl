// Form fields
const Field = ({ label, children, hint }) => (
  <label className="flex flex-col gap-1.5 text-[13px]">
    {label && <span className="font-medium text-[var(--fg-2)]">{label}</span>}
    {children}
    {hint && <span className="text-[12px] text-[var(--fg-3)]">{hint}</span>}
  </label>
);

const Input = ({ className = '', ...rest }) => (
  <input className={`h-10 rounded-md border border-[var(--border-1)] bg-white px-3 text-[14px] text-[var(--fg-1)] placeholder:text-[var(--fg-4)] focus:outline-none focus:border-[var(--sticky-orange)] focus:shadow-[0_0_0_3px_rgba(236,91,37,0.18)] disabled:bg-[var(--gray-50)] disabled:text-[var(--fg-4)] ${className}`} {...rest} />
);

const Textarea = ({ className = '', rows = 4, ...rest }) => (
  <textarea rows={rows} className={`rounded-md border border-[var(--border-1)] bg-white px-3 py-2 text-[14px] text-[var(--fg-1)] placeholder:text-[var(--fg-4)] focus:outline-none focus:border-[var(--sticky-orange)] focus:shadow-[0_0_0_3px_rgba(236,91,37,0.18)] resize-none ${className}`} {...rest} />
);

Object.assign(window, { Field, Input, Textarea });
