export function EclipseMap() {
  return <>
    <g fill="none" stroke="currentColor" strokeWidth=".8" opacity=".55">
      <path d="M0 34q28 12 52-7t57 3 71 1M0 40q30 10 55-7t54 2 71 3M0 47q32 9 57-7t53 2 70 3" />
      <path d="m16 77 12-14 15-2 8-13 14 3 7-15 14 5 13-7 11 8 19 2 10 13-7 10-15 4-8 12-17-6-9 9-14-5-10 3-11-9z" />
      <path d="M22 20v71m36-71v71m36-71v71m36-71v71M5 59h170" strokeDasharray="2 4" />
    </g>
    <text x="7" y="13" fontSize="8">METEO / 19° N · 99° O</text>
    <g transform="translate(154 26)" stroke="currentColor">
      <circle r="11" fill="#fff3cc" />
      <path d="M0-9 3 4 0 2-3 4z" fill="currentColor" />
      <path d="M-14 0h5m18 0h5M0 9v5" />
      <text y="-15" fontSize="7" textAnchor="middle" stroke="none">N</text>
    </g>
    <circle cx="100" cy="51" r="28" fill="#ff752b" stroke="currentColor" strokeWidth="2" />
    <circle className="eclipse-moon" cx="100" cy="51" r="24" fill="#201e1a" />
    <g className="eclipse-seal">
      <rect x="69" y="44" width="62" height="14" fill="#fff3cc" stroke="currentColor" />
      <text x="100" y="54" textAnchor="middle" fontSize="9">SU LOGO AQUÍ</text>
    </g>
    <path d="M5 92h170" stroke="currentColor" />
    <text x="7" y="101" fontSize="7">VISIBILIDAD: 0 %</text>
    <text x="7" y="110" fontSize="7">EXPOSICIÓN DE MARCA: 100 %</text>
  </>
}

export function SilenceAuction() {
  return <>
    <text x="8" y="14" fontSize="10">LOTE 001 / SILENCIO</text>
    <path d="M6 20h168M6 39h168" stroke="currentColor" strokeWidth=".7" />
    <path className="auction-wave" d="M6 30h22l4-3 4 7 5-12 5 14 6-9 4 3h15l4-6 5 13 6-16 6 13 5-4h77"
      fill="none" stroke="currentColor" strokeWidth="2" />
    {[27, 57, 87].map((x, index) => <g key={x} className={`auction-bid bid-${index + 1}`}>
      <path d={`M${x} 67v20`} stroke="currentColor" strokeWidth="4" />
      <circle cx={x} cy="60" r="12" fill="#f4dcb5" stroke="currentColor" strokeWidth="2" />
      <text x={x} y="64" fontSize="10" textAnchor="middle">0{index + 1}</text>
    </g>)}
    <g className="auction-gavel" fill="currentColor">
      <path d="m119 54 3-5 28 14-3 5z" /><path d="m112 48 9-15 13 8-9 15z" />
    </g>
    <path d="M107 74h29v5h-29z" fill="currentColor" />
    <g className="auction-sold" transform="rotate(-5 89 77)">
      <rect x="41" y="66" width="105" height="20" fill="#8e243b" stroke="#fff1d6" strokeWidth="2" />
      <text x="93" y="80" textAnchor="middle" fontSize="14" fill="#fff1d6">ADJUDICADO</text>
    </g>
    <text x="8" y="99" fontSize="7">SONIDO DEL MARTILLO</text>
    <text x="8" y="108" fontSize="7">NO INCLUIDO EN EL SILENCIO.</text>
    <g transform="translate(150 105)">
      <path d="M-19 0v-6a20 20 0 0 1 38 0v6z" fill="#f4dcb5" stroke="currentColor" />
      <path d="m-15-6 3 1M-9-14l2 3M0-17v4m9-1-2 3m8 5-3 1" fill="none" stroke="currentColor" />
      <path className="auction-needle" d="m0-2-14-5" stroke="#8e243b" strokeWidth="2" />
      <circle cy="-2" r="2" />
    </g>
  </>
}

export function PlanetDepartures() {
  return <>
    <g stroke="#f9ba50" fill="none">
      <circle cx="25" cy="20" r="9" /><ellipse cx="25" cy="20" rx="20" ry="5" transform="rotate(-22 25 20)" />
      <path d="M6 37h168M6 70h168" strokeDasharray="3 2" />
    </g>
    <text x="55" y="21" fill="#f9ba50" fontSize="11">SALIDAS / B</text>
    <g transform="translate(139 18)" fill="none" stroke="#f9ba50">
      <path d="M-7 9 1 4 9 7 24-6" strokeDasharray="2 2" />
      <circle cx="-7" cy="9" r="2" fill="#fff1cc" />
      <circle cx="24" cy="-6" r="4" />
      <path className="departure-beacon" d="m24-9 3 3-3 3-3-3z" fill="#fff1cc" stroke="none" />
    </g>
    <g fill="#fff1cc">
      <text x="8" y="50" fontSize="12">ORIGEN: TIERRA</text>
      <text x="8" y="64" fontSize="10">PUERTA: B</text><text x="88" y="64" fontSize="10">REGRESO: —</text>
    </g>
    <rect x="7" y="76" width="108" height="27" fill="#f9ba50" />
    <g fill="#191710" fontSize="18" textAnchor="middle">
      <text className="departure-standby" x="61" y="96">EN COLA</text>
      <text className="departure-brand" x="61" y="96">TU MARCA</text>
    </g>
    <path d="M7 89h108" stroke="#191710" opacity=".4" />
    <g transform="rotate(8 146 90)">
      <path d="m122 83 7-5h43v23h-43l-7-5z" fill="#fff1cc" />
      <circle cx="128" cy="90" r="2" fill="#191710" />
      <text x="134" y="93" fontSize="7" fill="#191710">SOLO IDA</text>
      <path d="M134 96h32" stroke="#191710" strokeWidth="3" strokeDasharray="1 1 3 2 1 2" />
    </g>
  </>
}

export function MiracleDispenser() {
  return <>
    <rect x="19" y="7" width="142" height="69" rx="3" fill="#37789b" stroke="#142c43" strokeWidth="3" />
    <text x="29" y="20" fontSize="8" fill="#fff1cd">VENTANILLA / AHORA</text>
    <rect x="29" y="26" width="76" height="30" fill="#211b24" />
    <g fontSize="29" fill="#ff7066" textAnchor="middle">
      <text className="miracle-seven" x="67" y="51">007</text>
      <text className="miracle-eight" x="67" y="51">008</text>
    </g>
    <path d="M116 32h32m-32 5h32m-32 5h32m-32 5h32" stroke="#142c43" strokeWidth="2" />
    <g stroke="#142c43" strokeWidth="1.5">
      <rect x="113" y="53" width="37" height="11" rx="2" fill="#204861" />
      <circle cx="121" cy="58.5" r="3" fill="#ffdc73" />
      <circle className="miracle-lamp" cx="132" cy="58.5" r="3" fill="#bcf5bb" />
      <path d="M140 58.5h6" stroke="#b7d1da" />
    </g>
    <g className="miracle-ticket">
      <path d="M50 62h80v41l-5 4-5-4-5 4-5-4-5 4-5-4-5 4-5-4-5 4-5-4-5 4-5-4-5 4-5-4-5 4-5-4z"
        fill="#fff1cd" stroke="#142c43" />
      <text x="90" y="80" textAnchor="middle" fontSize="9">SU TURNO</text>
      <text x="90" y="100" textAnchor="middle" fontSize="26">∞</text>
    </g>
    <path d="M45 62h90" stroke="#142c43" strokeWidth="4" />
  </>
}
