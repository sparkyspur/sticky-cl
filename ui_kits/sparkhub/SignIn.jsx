const SignIn = ({ onSignIn }) => {
  React.useEffect(() => { window.lucide?.createIcons(); });
  const [email, setEmail] = React.useState('dana@greenleaf.co');
  const [pwd, setPwd] = React.useState('••••••••••');
  return (
    <div className="min-h-svh grid grid-cols-2 bg-[var(--bg-1)]">
      <div className="flex items-center justify-center p-12">
        <div className="w-full max-w-[360px] flex flex-col gap-6">
          <img src="../../assets/sticky-logo.png" alt="Sticky" className="h-8 w-auto self-start" />
          <div>
            <h1 className="text-[28px] font-semibold tracking-tight">Welcome back</h1>
            <p className="text-[14px] text-[var(--fg-3)] mt-1">Sign in to keep customers sticky.</p>
          </div>
          <div className="flex flex-col gap-3">
            <Field label="Email">
              <Input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" />
            </Field>
            <Field label="Password">
              <Input type="password" value={pwd} onChange={e => setPwd(e.target.value)} placeholder="••••••••" />
            </Field>
            <div className="flex items-center justify-between text-[12px]">
              <label className="flex items-center gap-2 text-[var(--fg-2)]">
                <input type="checkbox" defaultChecked /> Remember me
              </label>
              <a className="text-[var(--sticky-orange)]">Forgot password?</a>
            </div>
          </div>
          <Button onClick={onSignIn}>Sign in</Button>
          <div className="flex items-center gap-2 text-[12px] text-[var(--fg-3)]">
            <div className="flex-1 h-px bg-[var(--border-1)]"></div>
            or
            <div className="flex-1 h-px bg-[var(--border-1)]"></div>
          </div>
          <Button variant="outline" icon="globe">Continue with Google</Button>
          <div className="text-center text-[13px] text-[var(--fg-3)]">
            New to Sticky? <a className="text-[var(--sticky-orange)] font-medium">Create an account</a>
          </div>
        </div>
      </div>
      <div className="relative overflow-hidden">
        <img src="../../assets/hero-dispensary.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(236,91,37,0.45)] to-[rgba(25,25,25,0.55)]"></div>
        <div className="relative h-full flex items-end p-12">
          <div className="text-white max-w-[440px]">
            <div className="text-[13px] uppercase tracking-[0.08em] opacity-90 mb-2">Customer loyalty, simplified</div>
            <div className="text-[30px] leading-tight font-semibold">Turn every visit into the next one.</div>
            <div className="text-[14px] mt-3 opacity-90">Digital loyalty cards, SMS + email blasts, and a live chat widget — the whole retention stack in one hub.</div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { SignIn });
