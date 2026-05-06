/* Resource registry for gate.html
 *
 * Each entry defines what's shown when a black-box CTA links to:
 *   gate.html?r=<key>
 *
 * To add a new gated resource: just append an entry below.
 * Cover artwork is rendered inline as an SVG/HTML snippet so we don't
 * need to ship a PNG for every new asset.
 */

window.GATE_RESOURCES = {

  /* ── 2026 Dispensary Benchmarks (default) ───────────────────────── */
  'benchmarks-2026': {
    typeLabel: 'Free report',
    typeIcon: 'bar-chart-3',
    meta: 'April 2026 · 87 pages · PDF',
    title: '2026 Dispensary Marketing Benchmarks',
    desc: 'Median open rates, SMS CTR, wallet adoption, and LTV, across 1,400 dispensaries and 14M campaigns. The data your competitors don\'t publish.',
    submitText: 'Send me the report',
    knownDlLabel: 'Download the benchmarks PDF',
    fileName: 'Sticky-2026-Dispensary-Benchmarks.pdf',
    downloads: '4,200+',
    bullets: [
      '14 chapters covering email, SMS, wallet, loyalty & journeys',
      'Broken out by state, store size, and POS system',
      'Repurchase windows by product category, flower vs edibles vs concentrates',
      'State-by-state compliance scorecard',
    ],
    showDemoUpsell: true,
    cover: ({ accent }) => (
      <div className="relative h-full">
        <div className="text-[10px] mono uppercase tracking-[0.2em] text-white/45 mb-3">Sticky Research · 2026</div>
        <div className="text-[28px] font-medium leading-[1.1] mb-1">Dispensary<br/>Benchmarks</div>
        <div className="text-[12px] text-[var(--o)] mb-7">Volume III</div>
        <svg viewBox="0 0 280 100" className="w-full mb-5">
          <line x1="0" y1="85" x2="280" y2="85" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
          <polyline points="0,80 40,68 80,70 120,45 160,50 200,28 240,32 280,18"
            fill="none" stroke="#EC5B25" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="280" cy="18" r="3.5" fill="#EC5B25"/>
        </svg>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/5 rounded-lg p-3">
            <div className="text-[10.5px] text-white/45 mono uppercase tracking-wide mb-1">Median open rate</div>
            <div className="text-[22px] font-semibold text-[var(--o)]">38.4%</div>
          </div>
          <div className="bg-white/5 rounded-lg p-3">
            <div className="text-[10.5px] text-white/45 mono uppercase tracking-wide mb-1">Top-quartile ROAS</div>
            <div className="text-[22px] font-semibold text-[var(--o)]">4.8×</div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 flex items-center gap-1.5 text-[10.5px] text-white/30 mono">
          <i data-lucide="lock" className="w-3 h-3"></i> Gated content
        </div>
      </div>
    ),
  },

  /* ── State-by-state Compliance Guide ────────────────────────────── */
  'compliance-guide': {
    typeLabel: 'Compliance guide',
    typeIcon: 'shield-check',
    meta: '2026 edition · 42 pages · PDF',
    title: 'The Cannabis Compliance Playbook',
    desc: 'Every quiet-hour rule, opt-in language requirement, and content restriction, for every legal state. Update notes for 2026 included.',
    submitText: 'Send me the playbook',
    knownDlLabel: 'Download compliance playbook',
    fileName: 'Sticky-Compliance-Playbook-2026.pdf',
    downloads: '2,800+',
    bullets: [
      'State-by-state SMS quiet hours and frequency caps',
      'Approved opt-in language templates (TCPA + state DOH)',
      'Carrier filtering rules, what triggers a block',
      'I-502, AUMA, OMMA, MMRA, and 14 more state programs',
    ],
    showDemoUpsell: false,
    cover: () => (
      <div className="relative h-full flex flex-col">
        <div className="text-[10px] mono uppercase tracking-[0.2em] text-white/45 mb-3">Sticky Field Guide · 2026</div>
        <div className="text-[28px] font-medium leading-[1.1] mb-1">Compliance<br/>Playbook</div>
        <div className="text-[12px] text-[var(--o)] mb-6">For cannabis marketers</div>

        {/* Mini map of states */}
        <div className="flex-1 grid grid-cols-7 gap-1 mb-5 content-center">
          {['CA','OR','WA','NV','CO','NM','AZ','MT','OK','MO','MI','IL','OH','MA','NY','NJ','CT','RI','VT','ME','MD'].map((s, i) => (
            <div key={s} className="text-center py-1 rounded bg-white/8 text-[9.5px] mono text-white/70 border border-white/10">
              {s}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-white/5 rounded-lg py-2">
            <div className="text-[16px] font-semibold text-[var(--o)]">21</div>
            <div className="text-[9.5px] text-white/45 mono uppercase tracking-wide">States</div>
          </div>
          <div className="bg-white/5 rounded-lg py-2">
            <div className="text-[16px] font-semibold text-[var(--o)]">147</div>
            <div className="text-[9.5px] text-white/45 mono uppercase tracking-wide">Rules</div>
          </div>
          <div className="bg-white/5 rounded-lg py-2">
            <div className="text-[16px] font-semibold text-[var(--o)]">38</div>
            <div className="text-[9.5px] text-white/45 mono uppercase tracking-wide">Templates</div>
          </div>
        </div>
      </div>
    ),
  },

  /* ── Journey Builder Playbook ───────────────────────────────────── */
  'journey-playbook': {
    typeLabel: 'Playbook',
    typeIcon: 'workflow',
    meta: '24 pages · PDF + 8 importable journeys',
    title: 'The 8 Journeys Every Dispensary Should Run',
    desc: 'Welcome series, lapsed-buyer reactivation, post-visit thank-yous, birthday, VIP tier-ups, with the exact triggers, timing, and copy.',
    submitText: 'Send me the playbook',
    knownDlLabel: 'Download playbook + journeys',
    fileName: 'Sticky-Journey-Playbook.pdf',
    downloads: '1,900+',
    bullets: [
      '8 ready-to-import Journey Builder JSON files',
      'Trigger logic, branching, and delay timing for each',
      'Subject lines and SMS copy A/B winners across 200 stores',
      'Expected revenue lift for each journey type',
    ],
    showDemoUpsell: true,
    cover: () => (
      <div className="relative h-full">
        <div className="text-[10px] mono uppercase tracking-[0.2em] text-white/45 mb-3">Sticky Playbook · 2026</div>
        <div className="text-[28px] font-medium leading-[1.1] mb-1">Eight Journeys.<br/>One Click.</div>
        <div className="text-[12px] text-[var(--o)] mb-6">Importable templates included</div>

        {/* Mini journey diagram */}
        <svg viewBox="0 0 280 140" className="w-full mb-4">
          <defs>
            <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="rgba(236,91,37,0.7)"/>
            </marker>
          </defs>
          {/* trigger node */}
          <rect x="10" y="55" width="56" height="30" rx="6" fill="rgba(236,91,37,0.18)" stroke="#EC5B25" strokeWidth="1"/>
          <text x="38" y="74" fill="#EC5B25" fontSize="9" fontFamily="monospace" textAnchor="middle">Trigger</text>
          {/* branch lines */}
          <path d="M66 70 L110 40" stroke="rgba(236,91,37,0.5)" strokeWidth="1.2" fill="none" markerEnd="url(#ar)"/>
          <path d="M66 70 L110 70" stroke="rgba(236,91,37,0.5)" strokeWidth="1.2" fill="none" markerEnd="url(#ar)"/>
          <path d="M66 70 L110 100" stroke="rgba(236,91,37,0.5)" strokeWidth="1.2" fill="none" markerEnd="url(#ar)"/>
          {/* branch nodes */}
          <rect x="115" y="25" width="60" height="30" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)"/>
          <text x="145" y="44" fill="rgba(255,255,255,0.7)" fontSize="9" textAnchor="middle">Email</text>
          <rect x="115" y="55" width="60" height="30" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)"/>
          <text x="145" y="74" fill="rgba(255,255,255,0.7)" fontSize="9" textAnchor="middle">SMS</text>
          <rect x="115" y="85" width="60" height="30" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)"/>
          <text x="145" y="104" fill="rgba(255,255,255,0.7)" fontSize="9" textAnchor="middle">Push</text>
          {/* outcome */}
          <path d="M175 70 L210 70" stroke="rgba(236,91,37,0.5)" strokeWidth="1.2" fill="none" markerEnd="url(#ar)"/>
          <rect x="215" y="55" width="60" height="30" rx="6" fill="rgba(236,91,37,0.18)" stroke="#EC5B25"/>
          <text x="245" y="74" fill="#EC5B25" fontSize="9" fontFamily="monospace" textAnchor="middle">Revenue</text>
        </svg>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/5 rounded-lg p-3">
            <div className="text-[10.5px] text-white/45 mono uppercase tracking-wide mb-1">Avg lift</div>
            <div className="text-[22px] font-semibold text-[var(--o)]">2.4×</div>
          </div>
          <div className="bg-white/5 rounded-lg p-3">
            <div className="text-[10.5px] text-white/45 mono uppercase tracking-wide mb-1">Setup time</div>
            <div className="text-[22px] font-semibold text-[var(--o)]">~12 min</div>
          </div>
        </div>
      </div>
    ),
  },

  /* ── ROI Spreadsheet ────────────────────────────────────────────── */
  'roi-template': {
    typeLabel: 'Spreadsheet',
    typeIcon: 'calculator',
    meta: 'Google Sheets / XLSX',
    title: 'Cannabis Marketing ROI Calculator',
    desc: 'The exact spreadsheet our team uses to project ROAS, payback, and incrementality for new dispensary clients. Editable. Yours.',
    submitText: 'Send me the spreadsheet',
    knownDlLabel: 'Download the spreadsheet',
    fileName: 'Sticky-ROI-Calculator.xlsx',
    downloads: '3,100+',
    bullets: [
      'Plug in 6 numbers, get a 12-month projection',
      'Built-in benchmarks for spend, opens, CTR, AOV',
      'Incrementality model (control vs. treatment)',
      'Editable in Google Sheets, Excel, or Numbers',
    ],
    showDemoUpsell: false,
    cover: () => (
      <div className="relative h-full">
        <div className="text-[10px] mono uppercase tracking-[0.2em] text-white/45 mb-3">Sticky Tools · 2026</div>
        <div className="text-[28px] font-medium leading-[1.1] mb-1">ROI<br/>Calculator</div>
        <div className="text-[12px] text-[var(--o)] mb-6">.xlsx · Editable</div>

        {/* fake spreadsheet */}
        <div className="bg-white/5 rounded-lg overflow-hidden border border-white/10 font-mono text-[10px]">
          {[
            ['Inputs', '', ''],
            ['Customers', '12,400', ''],
            ['AOV', '$74.30', ''],
            ['Frequency', '1.8×', ''],
            ['', '', ''],
            ['Outputs', '', ''],
            ['Annual GMV', '$1.66M', '↑'],
            ['Email lift', '+18.4%', '↑'],
            ['Net ROAS', '4.2×', '↑'],
          ].map((row, i) => (
            <div key={i} className={`grid grid-cols-[1.4fr_1fr_28px] gap-2 px-2.5 py-1 ${i === 0 || i === 5 ? 'bg-white/8 text-white/80 font-semibold uppercase tracking-wider text-[9px]' : 'text-white/65 border-t border-white/5'}`}>
              <div>{row[0]}</div>
              <div className="text-right">{row[1]}</div>
              <div className="text-[var(--o)] text-right">{row[2]}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },

};
