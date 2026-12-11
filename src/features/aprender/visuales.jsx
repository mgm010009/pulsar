// Símbolos animados de portada: cada uno representa una idea (la emoción que sube y baja, la balanza del juicio…).
const S = {
  ola: (c) => <>
    <path className="v-ola v1" d="M-20 52 Q0 32 20 52 T60 52 T100 52 T140 52" stroke={c} />
    <path className="v-ola v2" d="M-20 60 Q0 46 20 60 T60 60 T100 60 T140 60" stroke={c} opacity=".55" />
    <path className="v-ola v3" d="M-20 68 Q0 62 20 68 T60 68 T100 68 T140 68" stroke={c} opacity=".3" />
  </>,
  chispa: (c) => <>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} className="v-rayo" x1="50" y1="22" x2="50" y2="12" stroke={c} transform={`rotate(${a} 50 50)`} style={{ animationDelay: `${a / 450}s` }} />)}
    <path className="v-late" d="M50 30 54 46 70 50 54 54 50 70 46 54 30 50 46 46Z" fill={c} stroke="none" />
  </>,
  balanza: (c) => <>
    <line x1="50" y1="24" x2="50" y2="80" stroke={c} opacity=".5" /><path d="M38 80h24" stroke={c} />
    <g className="v-balanza"><line x1="22" y1="34" x2="78" y2="34" stroke={c} /><path d="M22 34 14 52h16Z M78 34 70 52h16Z" stroke={c} fill={`${c}22`} /></g>
    <circle cx="50" cy="24" r="3.5" fill={c} stroke="none" />
  </>,
  red: (c) => { const n = [[50, 22], [22, 44], [78 , 40], [34, 76], [70, 74], [50, 50]]; const e = [[0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [0, 1], [0, 2], [3, 4], [1, 3], [2, 4]]; return <>
    {e.map(([a, b], i) => <line key={i} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke={c} opacity=".35" />)}
    {e.slice(0, 5).map(([a, b], i) => <circle key={`p${i}`} r="2.2" fill={c} stroke="none" className="v-pulso"><animateMotion dur="2.4s" begin={`${i * 0.45}s`} repeatCount="indefinite" path={`M${n[a][0]},${n[a][1]} L${n[b][0]},${n[b][1]}`} /></circle>)}
    {n.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 5 ? 7 : 4.5} fill={i === 5 ? c : '#0b1328'} stroke={c} className={i === 5 ? 'v-late' : ''} />)}
  </>; },
  mirada: (c) => <>
    <path d="M12 50 Q50 18 88 50 Q50 82 12 50Z" stroke={c} fill={`${c}12`} />
    <g className="v-iris"><circle cx="50" cy="50" r="13" stroke={c} /><circle cx="50" cy="50" r="5" fill={c} stroke="none" /></g>
    <path className="v-scan" d="M50 14v72" stroke={c} opacity=".35" />
  </>,
  mente: (c) => <>
    <path d="M50 18c-17 0-29 12-29 27 0 9 4 15 9 20v15h22v-8h8c5 0 8-4 8-8v-7l6-2-5-9c0-16-9-28-19-28Z" stroke={c} fill={`${c}10`} />
    {[[40, 38], [52, 32], [58, 46], [44, 52], [36, 62]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.2" fill={c} stroke="none" className="v-chis" style={{ animationDelay: `${i * 0.35}s` }} />)}
    <path d="M40 38 52 32 58 46 44 52 36 62M40 38 44 52" stroke={c} opacity=".4" />
  </>,
  escalera: (c) => <>
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} className="v-sube" x={14 + i * 15} y={78 - (i + 1) * 11} width="11" height={(i + 1) * 11} rx="2.5" fill={`${c}${['33', '4d', '73', 'a6', 'ff'][i]}`} stroke="none" style={{ animationDelay: `${i * 0.18}s` }} />)}
    <path d="M10 82h80" stroke={c} opacity=".4" />
  </>,
  escudo: (c) => <>
    <circle className="v-onda" cx="50" cy="50" r="30" stroke={c} />
    <circle className="v-onda" cx="50" cy="50" r="30" stroke={c} style={{ animationDelay: '1.2s' }} />
    <path d="M50 18 74 27v19c0 16-10 27-24 34-14-7-24-18-24-34V27Z" stroke={c} fill={`${c}1f`} />
    <path d="m39 49 8 8 15-16" stroke={c} strokeWidth="3.5" />
  </>,
  voz: (c) => <>
    <rect x="42" y="26" width="16" height="30" rx="8" fill={`${c}33`} stroke={c} /><path d="M34 50a16 16 0 0 0 32 0M50 66v10M42 78h16" stroke={c} />
    {[1, 2, 3].map((i) => <path key={i} className="v-arco" d={`M${70 + i * 6} ${40 - i * 4}a${14 + i * 6} ${14 + i * 6} 0 0 1 0 ${20 + i * 8}`} stroke={c} style={{ animationDelay: `${i * 0.25}s` }} />)}
  </>,
  brujula: (c) => <>
    <circle cx="50" cy="50" r="32" stroke={c} opacity=".5" /><circle cx="50" cy="50" r="26" stroke={c} strokeDasharray="2 6" opacity=".6" />
    <g className="v-aguja"><path d="M50 26 57 50 50 74 43 50Z" fill={`${c}33`} stroke={c} /><path d="M50 26 57 50H43Z" fill={c} stroke="none" /></g>
    <circle cx="50" cy="50" r="3" fill="#fff" stroke="none" />
  </>,
  engranajes: (c) => { const g = (r, d) => { const pts = []; for (let i = 0; i < d * 2; i++) { const a = (i * Math.PI) / d; const rr = i % 2 ? r : r + 5; pts.push(`${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`); } return `M${pts.join('L')}Z`; }; return <>
    <g transform="translate(40 44)"><g className="v-gira"><path d={g(16, 8)} stroke={c} fill={`${c}22`} /><circle r="5" stroke={c} /></g></g>
    <g transform="translate(67 68)"><g className="v-gira-inv"><path d={g(11, 6)} stroke={c} fill={`${c}14`} /><circle r="3.5" stroke={c} /></g></g>
  </>; },
  espejo: (c) => <>
    <line x1="50" y1="14" x2="50" y2="86" stroke={c} strokeDasharray="3 4" opacity=".6" />
    <g className="v-refleja"><circle cx="32" cy="36" r="8" stroke={c} /><path d="M18 74c0-10 6-18 14-18s14 8 14 18" stroke={c} /></g>
    <g className="v-refleja inv" opacity=".5"><circle cx="68" cy="36" r="8" stroke={c} /><path d="M54 74c0-10 6-18 14-18s14 8 14 18" stroke={c} /></g>
  </>,
};

export function Simbolo({ n, color = '#69b8ff', peq }) {
  const t = peq ? 44 : 96;
  return (
    <svg className="simbolo" viewBox="0 0 100 100" width={t} height={t} fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ filter: `drop-shadow(0 0 ${peq ? 6 : 12}px ${color}66)`, overflow: 'hidden' }}>
      {(S[n] || S.brujula)(color)}
    </svg>
  );
}
