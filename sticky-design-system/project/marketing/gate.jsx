/* Gate page logic, reads ?r=<key> from URL, fills the page from
 * window.GATE_RESOURCES, handles form submit + localStorage skip. */

(() => {
  const STORAGE_KEY = 'sticky.gate.profile';
  const params = new URLSearchParams(window.location.search);
  const key = params.get('r') || params.get('resource') || 'benchmarks-2026';
  const RES = window.GATE_RESOURCES || {};
  const r = RES[key] || RES['benchmarks-2026'];

  /* ── populate static text ───────────────────────────────────────── */
  document.title = `${r.title} · Sticky`;
  document.getElementById('typeLabel').textContent = r.typeLabel;
  document.getElementById('metaLine').textContent = r.meta;
  document.getElementById('resTitle').textContent = r.title;
  document.getElementById('resDesc').textContent = r.desc;
  document.getElementById('downloadCount').textContent = r.downloads;
  document.getElementById('submitText').textContent = r.submitText;
  document.getElementById('knownDlLabel').textContent = r.knownDlLabel;
  document.getElementById('formTitle').textContent = `Get the ${r.typeLabel.toLowerCase()}`;

  // type badge icon
  const badge = document.getElementById('typeBadge');
  const ic = badge.querySelector('i[data-lucide]');
  if (ic) ic.setAttribute('data-lucide', r.typeIcon);

  // bullets
  const ul = document.getElementById('resBullets');
  ul.innerHTML = r.bullets.map(b => `
    <li class="flex items-start gap-2.5 text-[14px] text-[#27272B] leading-[1.5]">
      <i data-lucide="check" class="w-4 h-4 mt-0.5 shrink-0 text-[#0E8157]"></i>
      <span>${b}</span>
    </li>
  `).join('');

  /* ── render the cover (React mini-mount) ─────────────────────────── */
  if (r.cover) {
    const Cover = r.cover;
    const root = ReactDOM.createRoot(document.getElementById('resCover'));
    root.render(<Cover accent="#EC5B25" />);
  }

  /* ── "More resources" rail ───────────────────────────────────────── */
  const others = Object.entries(RES).filter(([k]) => k !== key).slice(0, 3);
  document.getElementById('otherResources').innerHTML = others.map(([k, o]) => `
    <a href="gate.html?r=${k}" class="bg-white rounded-xl border border-[#E6E8EB] p-5 hover:border-[#161518] transition-colors group block">
      <div class="w-9 h-9 rounded-lg bg-[#161518] flex items-center justify-center mb-4">
        <i data-lucide="${o.typeIcon}" class="w-4 h-4 text-white"></i>
      </div>
      <div class="text-[11px] mono uppercase tracking-[0.12em] font-semibold text-[#898D94] mb-1.5">${o.typeLabel}</div>
      <div class="text-[15px] font-medium mb-1 group-hover:text-[var(--o)] transition-colors leading-snug" style="text-wrap:balance">${o.title}</div>
      <p class="text-[13px] text-[#656971] leading-snug" style="text-wrap:pretty">${o.desc.split('. ')[0]}.</p>
    </a>
  `).join('');

  /* ── known-user short-circuit ────────────────────────────────────── */
  let profile = null;
  try { profile = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch (e) {}

  const formPanel = document.getElementById('formPanel');
  const knownPanel = document.getElementById('knownPanel');
  const successPanel = document.getElementById('successPanel');

  // Allow override with ?reset=1
  if (params.get('reset') === '1') profile = null;

  if (profile && profile.email) {
    document.getElementById('knownName').textContent = profile.fname || 'there';
    document.getElementById('knownEmail').textContent = profile.email;
    formPanel.classList.add('hidden');
    knownPanel.classList.remove('hidden');
  }

  document.getElementById('useDifferent').addEventListener('click', () => {
    knownPanel.classList.add('hidden');
    formPanel.classList.remove('hidden');
    document.getElementById('gf-fname').focus();
  });

  /* ── known-user direct download ──────────────────────────────────── */
  const triggerDownload = () => {
    // Generate a tiny placeholder PDF/XLSX so the download link works locally.
    // In production, replace with a real signed URL.
    const isSheet = r.fileName.endsWith('.xlsx');
    const blob = new Blob(
      [isSheet
        ? 'Sticky placeholder spreadsheet, replace with real .xlsx in production.'
        : `%PDF-1.4\n% Sticky placeholder for ${r.title}\n% Replace with real PDF in production.\n%%EOF`],
      { type: isSheet ? 'application/vnd.ms-excel' : 'application/pdf' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = r.fileName;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 500);
    return url;
  };

  document.getElementById('knownDl').addEventListener('click', (e) => {
    e.preventDefault();
    triggerDownload();
  });

  /* ── form submit ─────────────────────────────────────────────────── */
  const form = document.getElementById('gateForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
      fname: form.elements['gf-fname'].value.trim(),
      lname: form.elements['gf-lname'].value.trim(),
      email: form.elements['gf-email'].value.trim(),
      company: form.elements['gf-company'].value.trim(),
      role: form.elements['gf-role'].value,
      stores: form.elements['gf-stores'].value,
      wantsDemo: form.elements['gf-demo'].checked,
      ts: Date.now(),
    };
    // simple validation
    let ok = true;
    ['gf-fname', 'gf-lname', 'gf-email', 'gf-company'].forEach(id => {
      const el = document.getElementById(id);
      const wrap = el.closest('.field');
      if (!el.value.trim()) { wrap.classList.add('error'); ok = false; }
      else wrap.classList.remove('error');
    });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      document.getElementById('gf-email').closest('.field').classList.add('error');
      ok = false;
    }
    if (!ok) return;

    // loading state
    document.getElementById('submitLabel').classList.add('hidden');
    document.getElementById('submitLoading').classList.remove('hidden');
    document.getElementById('submitLoading').classList.add('inline-flex');
    document.getElementById('gateSubmit').disabled = true;

    setTimeout(() => {
      // persist
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}

      // show success
      formPanel.classList.add('hidden');
      successPanel.classList.remove('hidden');
      document.getElementById('successEmail').textContent = data.email;
      if (data.wantsDemo && r.showDemoUpsell) {
        document.getElementById('demoCTA').classList.remove('hidden');
      }
      const dl = document.getElementById('dlBtn');
      dl.setAttribute('download', r.fileName);
      dl.addEventListener('click', (ev) => { ev.preventDefault(); triggerDownload(); });

      // auto-trigger first download
      triggerDownload();

      // refresh icons
      window.lucide?.createIcons();
    }, 700);
  });

  // initial icon refresh
  setTimeout(() => window.lucide?.createIcons(), 100);
  setInterval(() => window.lucide?.createIcons(), 800);
})();
