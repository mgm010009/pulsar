import { createContext, useContext, useEffect, useRef, useState, Fragment } from 'react';
import { Icono } from './iconos.jsx';
import { actualizar } from '../data/store.js';
import { hoy } from '../lib/util.js';
import { diaVacio } from '../data/diario.js';

// Texto con **negrita** (lo único que admite el contenido).
export function T({ children }) {
  const s = String(children ?? '');
  return s.split(/(\*\*[^*]+\*\*)/g).map((x, i) => (x.startsWith('**') && x.endsWith('**') ? <strong key={i}>{x.slice(2, -2)}</strong> : <Fragment key={i}>{x}</Fragment>));
}

// Navegación: una pila de pantallas encima de las cuatro pestañas.
export const Nav = createContext(null);
export const useNav = () => useContext(Nav);

export function Capa({ titulo, children, derecha, alVolver }) {
  const nav = useNav();
  return (
    <div className="capa">
      <div className="fondo" />
      <div className="capa-in">
        <div className="barra">
          <button className="icono-btn" onClick={alVolver || nav.atras} aria-label="Volver"><Icono n="atras" /></button>
          <h2>{titulo}</h2>
          {derecha}
        </div>
        {children}
      </div>
    </div>
  );
}

export function Hoja({ abierta, cerrar, titulo, children }) {
  if (!abierta) return null;
  return (
    <div className="velo" onClick={cerrar}>
      <div className="hoja" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={titulo}>
        <div className="asa" />
        {titulo && <h3>{titulo}</h3>}
        {children}
      </div>
    </div>
  );
}

export function Anillo({ valor, total, t = 64, grosor = 6, color = 'var(--acento)', children }) {
  const r = (t - grosor) / 2; const c = 2 * Math.PI * r; const f = total ? Math.min(1, valor / total) : 0;
  return (
    <div style={{ position: 'relative', width: t, height: t, flex: 'none' }}>
      <svg width={t} height={t} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={t / 2} cy={t / 2} r={r} fill="none" stroke="rgba(126,168,255,.13)" strokeWidth={grosor} />
        <circle cx={t / 2} cy={t / 2} r={r} fill="none" stroke={color} strokeWidth={grosor} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - f)} style={{ transition: 'stroke-dashoffset .9s cubic-bezier(.2,.8,.2,1)', filter: `drop-shadow(0 0 5px ${color})` }} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>{children}</div>
    </div>
  );
}

export const Barra = ({ v, color }) => <div className="barra-prog"><i style={{ width: `${Math.round(Math.min(1, Math.max(0, v)) * 100)}%`, ...(color && { background: color, boxShadow: `0 0 10px ${color}` }) }} /></div>;

export function Vacio({ icono = 'chispa', titulo, children, accion }) {
  return <div className="vacio"><Icono n={icono} t={34} /><h3>{titulo}</h3>{children && <p className="peq">{children}</p>}{accion && <div style={{ marginTop: 14 }}>{accion}</div>}</div>;
}

// Avisos breves
const Av = createContext(() => {});
export const useAviso = () => useContext(Av);
export function Avisos({ children }) {
  const [a, setA] = useState(null); const t = useRef();
  const avisar = (texto, tipo = 'ok') => { clearTimeout(t.current); setA({ texto, tipo, k: Date.now() }); t.current = setTimeout(() => setA(null), 2800); };
  return <Av.Provider value={avisar}>{children}{a && <div key={a.k} className={`toast ${a.tipo}`} role="status"><Icono n={a.tipo === 'mal' ? 'cerrar' : 'ok'} t={18} style={{ color: a.tipo === 'mal' ? 'var(--mal)' : 'var(--ok)' }} />{a.texto}</div>}</Av.Provider>;
}

// Suma el tiempo de actividad real (con la pantalla visible) al día de hoy.
export function useTiempo(tipo = 'seg') {
  useEffect(() => {
    let ult = Date.now();
    const sumar = () => {
      const ahora = Date.now(); const s = Math.min(60, Math.round((ahora - ult) / 1000)); ult = ahora;
      if (document.visibilityState !== 'visible' || s <= 0) return;
      actualizar((p) => { const d = (p.dias[hoy()] ||= diaVacio()); d.seg = (d.seg || 0) + s; if (tipo !== 'seg') d[tipo] = (d[tipo] || 0) + s; });
    };
    const id = setInterval(sumar, 15000);
    const vis = () => { if (document.visibilityState === 'visible') ult = Date.now(); else sumar(); };
    document.addEventListener('visibilitychange', vis);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', vis); sumar(); };
  }, [tipo]);
}
