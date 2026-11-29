const imprints = {
  can: {
    label: 'LOTE',
    art: <>
      <path d="M7 10h20v49H7z" fill="var(--ad-accent)" stroke="currentColor" strokeWidth="2" />
      <path className="can-fill-level" d="M10 14h8v41h-8z" fill="currentColor" />
      <path d="M27 17h-6m6 8h-4m4 8h-6m6 8h-4m4 8h-6" stroke="currentColor" strokeWidth="2" />
      <text x="17" y="69">mL</text>
    </>,
  },
  ticket: {
    label: 'SERIE',
    art: <>
      <path d="M4 7h26v20a4 4 0 0 0 0 8v29H4V35a4 4 0 0 0 0-8z"
        fill="var(--ad-accent)" stroke="currentColor" strokeWidth="2" />
      <text x="17" y="22">1×</text>
      <path d="M7 31h20" stroke="currentColor" strokeDasharray="2 2" />
      <path d="M8 39h17M8 43h17M8 51h17M8 58h17" stroke="currentColor" strokeWidth="2" />
      <path d="M8 47h17M8 55h17" stroke="currentColor" />
    </>,
  },
  record: {
    label: 'CARA A',
    art: <>
      <circle cx="23" cy="12" r="8" fill="var(--ad-accent)" stroke="currentColor" strokeWidth="2" />
      <g className="record-tonearm">
        <path d="m23 12-5 29-8 9" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d="m9 45 7 6-8 10-7-6z" fill="var(--ad-accent)" stroke="currentColor" strokeWidth="2" />
      </g>
      <circle cx="23" cy="12" r="2.5" fill="currentColor" />
    </>,
  },
  bolt: {
    label: 'CIRCUITO',
    art: <>
      <path d="M17 8v9m0 40v8" stroke="currentColor" strokeWidth="2" />
      <rect x="7" y="17" width="20" height="40" fill="var(--ad-accent)" stroke="currentColor" strokeWidth="2" />
      <path d="M18 21 11 36h6l-2 15 9-19h-7z" fill="currentColor" />
      <circle cx="17" cy="6" r="3" fill="var(--ad-bg)" stroke="currentColor" strokeWidth="2" />
      <circle cx="17" cy="66" r="3" fill="var(--ad-bg)" stroke="currentColor" strokeWidth="2" />
    </>,
  },
}

export function ProductImprint({ model, edition }) {
  const imprint = imprints[model]
  if (!imprint) return null
  return <div className="product-imprint" aria-hidden="true">
    <span className="product-serial">{imprint.label} / {String(edition).padStart(2, '0')}</span>
    <svg viewBox="0 0 34 72" width="34" height="72" focusable="false">{imprint.art}</svg>
  </div>
}
