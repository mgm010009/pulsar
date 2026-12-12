import { useMemo } from 'react';
import { useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { diaVacio, HABITOS } from '../../data/diario.js';
import { siguienteLeccion } from '../../data/recomendar.js';
import { pendientes } from '../../data/repaso.js';
import { nivelDe, puntosPorDim, racha } from '../../data/estadisticas.js';
import { AREAS_PREGUNTA } from '../../content/areas.js';
import { fechaLarga } from '../../lib/util.js';
import { useNav } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';
import { INFO_HABITOS } from '../habitos/Habitos.jsx';
import { TarjetaContinuar } from '../aprender/Aprender.jsx';

const saludo = () => { const h = new Date().getHours(); return h < 6 ? 'Buenas noches' : h < 13 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches'; };

// Anillo partido en cinco tramos: los cuatro hábitos y la lección del día.
function AnilloDia({ tramos }) {
  const r = 50, c = 2 * Math.PI * r, hueco = 7, largo = c / tramos.length - hueco;
  return (
    <svg viewBox="0 0 120 120" className="anillo-dia" aria-hidden="true">
      {tramos.map((t, i) => (
        <circle key={i} cx="60" cy="60" r={r} fill="none" stroke={t.ok ? t.c : 'rgba(126,168,255,.13)'} strokeWidth="9" strokeLinecap="round"
          strokeDasharray={`${largo} ${c - largo}`} strokeDashoffset={-i * (largo + hueco) + c / 4} style={{ filter: t.ok ? `drop-shadow(0 0 5px ${t.c})` : 'none', transition: 'stroke .6s' }} />
      ))}
    </svg>
  );
}

export function Inicio({ fecha }) {
  const { p } = useDatos(); const cat = useCat(); const nav = useNav();
  const d = p.dias[fecha] || diaVacio();
  const sig = siguienteLeccion(p, cat);
  const leccHoy = (d.lecc || 0) > 0;
  const tramos = [...HABITOS.map((k) => ({ k, ok: Boolean(d.hecho?.[k]), c: INFO_HABITOS[k].c })), { k: 'leccion', ok: leccHoy, c: '#9b8cff' }];
  const hechos = tramos.filter((t) => t.ok).length;
  const pendiente = tramos.find((t) => !t.ok);
  const pend = pendientes(p, fecha).length;
  const q = cat.preguntaPor.get(d.q);
  const nivel = useMemo(() => nivelDe(Object.values(puntosPorDim(p, cat)).reduce((a, b) => a + b, 0), 4), [p, cat]);
  const r = racha(p, fecha);
  const nombre = p.ajustes.nombre?.trim();
  const irA = (k) => (k === 'leccion' ? (sig ? nav.abrir('leccion', { id: sig.leccion.id }) : nav.tab('aprender')) : nav.tab('habitos', k));
  const textoSig = !pendiente ? 'Día completo' : pendiente.k === 'leccion' ? 'Tu lección de hoy' : INFO_HABITOS[pendiente.k].largo || INFO_HABITOS[pendiente.k].n;
  return (
    <div className="vista">
      <header className="inicio-cab">
        <div>
          <p className="peq mut">{fechaLarga(fecha).replace(/^./, (c) => c.toUpperCase())}</p>
          <h1>{saludo()}{nombre ? `, ${nombre}` : ''}</h1>
        </div>
        <button className="icono-btn" aria-label="Ajustes" onClick={() => nav.abrir('ajustes')}><Icono n="ajustes" t={20} /></button>
      </header>

      <div className="entrada pila">
        <section className="hero dia">
          <div className="dia-anillo">
            <AnilloDia tramos={tramos} />
            <div className="dia-centro"><span className="num">{hechos}<small>/5</small></span><span className="mini mut">hoy</span></div>
          </div>
          <div className="crece">
            <p className="mini" style={{ color: 'var(--acento2)', fontWeight: 700, letterSpacing: '.12em' }}>{hechos === 5 ? 'HECHO' : 'SIGUIENTE PASO'}</p>
            <h2 className="dia-sig">{textoSig}</h2>
            <p className="mini mut" style={{ marginBottom: 12 }}>{hechos === 5 ? 'Todo listo. Lo que hagas ahora suma igual.' : `Unos ${Math.max(2, (5 - hechos) * 3)} minutos para completar el día`}</p>
            {pendiente && <button className="btn" style={{ minHeight: 40 }} onClick={() => irA(pendiente.k)}>Empezar<Icono n="flecha" t={16} /></button>}
          </div>
        </section>

        <div className="habitos-fila">
          {tramos.map((t) => { const info = t.k === 'leccion' ? { n: 'Lección', i: 'aprender' } : INFO_HABITOS[t.k]; return (
            <button key={t.k} className={`hab-c ${t.ok ? 'ok' : ''}`} style={{ '--c': t.c }} onClick={() => irA(t.k)}>
              <span className="hab-c-ic">{t.ok ? <Icono n="ok" t={18} grosor={2.6} /> : <Icono n={info.i} t={19} />}</span>{info.n}
            </button>
          ); })}
        </div>

        {sig && <TarjetaContinuar sig={sig} compacta />}

        {q && (
          <button className="pregunta-mini" onClick={() => nav.tab('habitos', 'pregunta')}>
            <span className="mini" style={{ color: 'var(--ambar)', fontWeight: 700, letterSpacing: '.12em' }}>PREGUNTA DEL DÍA · {AREAS_PREGUNTA[q.a].toUpperCase()}</span>
            <span className="pregunta-mini-q">{q.q}</span>
          </button>
        )}

        <div className="duo">
          <button className="ficha mini-tarjeta" onClick={() => nav.abrir('repaso')}>
            <span className="fila"><Icono n="repaso" t={18} style={{ color: '#7cc4ff' }} /><span className="peq mut">Repaso</span></span>
            <span className="num" style={{ fontSize: 26, fontWeight: 700 }}>{pend}</span>
            <span className="mini mut2">{pend ? 'pendientes hoy' : 'al día'}</span>
          </button>
          <button className="ficha mini-tarjeta" onClick={() => nav.tab('evolucion')}>
            <span className="fila"><Icono n="evolucion" t={18} style={{ color: '#3fe0b0' }} /><span className="peq mut">Nivel {nivel.nivel}</span></span>
            <span className="atributo-barra" style={{ '--c': '#3fe0b0', margin: '10px 0 8px' }}><i style={{ width: `${Math.max(4, nivel.frac * 100)}%` }} /></span>
            <span className="mini mut2"><Icono n="fuego" t={12} style={{ color: 'var(--ambar)', verticalAlign: '-1px' }} /> {r ? `${r} ${r === 1 ? 'día seguido' : 'días seguidos'}` : 'Empieza tu racha hoy'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
