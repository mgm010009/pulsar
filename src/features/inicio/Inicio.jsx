import { useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { diaActivo, diaVacio, HABITOS, habitosHechos } from '../../data/diario.js';
import { siguienteLeccion } from '../../data/recomendar.js';
import { pendientes } from '../../data/repaso.js';
import { generales } from '../../data/estadisticas.js';
import { AREAS_PREGUNTA } from '../../content/areas.js';
import { fechaLarga, inicialDia, ultimosDias } from '../../lib/util.js';
import { Anillo, useNav } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';
import { INFO_HABITOS } from '../habitos/Habitos.jsx';
import { TarjetaContinuar } from '../aprender/Aprender.jsx';

const saludo = () => { const h = new Date().getHours(); return h < 6 ? 'Buenas noches' : h < 13 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches'; };

export function Inicio({ fecha }) {
  const { p } = useDatos(); const cat = useCat(); const nav = useNav();
  const d = p.dias[fecha] || diaVacio();
  const hechos = habitosHechos(d);
  const sig = siguienteLeccion(p, cat);
  const pend = pendientes(p, fecha).length;
  const g = generales(p, cat);
  const q = cat.preguntaPor.get(d.q);
  const semana = ultimosDias(7, fecha);
  const nombre = p.ajustes.nombre?.trim();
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
        {sig && <TarjetaContinuar sig={sig} />}

        <section className="habitos-hoy">
          <div className="entre" style={{ marginBottom: 12 }}>
            <div className="fila"><Anillo valor={hechos} total={4} t={46} grosor={4.5}><span className="num" style={{ fontSize: 13, fontWeight: 700 }}>{hechos}/4</span></Anillo>
              <div><strong style={{ fontFamily: 'var(--f-tit)' }}>Hábitos de hoy</strong><p className="mini mut">{hechos === 4 ? 'Todo hecho. Bien.' : hechos ? `Te quedan ${4 - hechos}` : 'Unos 10 minutos en total'}</p></div></div>
            <button className="enlace" onClick={() => nav.tab('habitos')}>Abrir</button>
          </div>
          <div className="habitos-grid">
            {HABITOS.map((k) => { const h = INFO_HABITOS[k]; const ok = d.hecho?.[k]; return (
              <button key={k} className={`habito-pill ${ok ? 'ok' : ''}`} style={{ '--c': h.c }} onClick={() => nav.tab('habitos', k)}>
                <span className="habito-ic">{ok ? <Icono n="ok" t={17} grosor={2.6} /> : <Icono n={h.i} t={17} />}</span>{h.n}
              </button>
            ); })}
          </div>
        </section>

        {q && (
          <button className="pregunta-mini" onClick={() => nav.tab('habitos', 'pregunta')}>
            <span className="mini" style={{ color: 'var(--ambar)', fontWeight: 700, letterSpacing: '.12em' }}>PREGUNTA INESPERADA · {AREAS_PREGUNTA[q.a].toUpperCase()}</span>
            <span className="pregunta-mini-q">{q.q}</span>
            <span className="mini mut2">{d.revelada ? 'Ya has leído la explicación' : 'Piénsala y descubre la explicación'}</span>
          </button>
        )}

        <div className="duo">
          <button className="ficha mini-tarjeta" onClick={() => nav.abrir('repaso')}>
            <span className="fila"><Icono n="repaso" t={18} style={{ color: '#7cc4ff' }} /><span className="peq mut">Repaso</span></span>
            <span className="num" style={{ fontSize: 26, fontWeight: 700 }}>{pend}</span>
            <span className="mini mut2">{pend ? 'pendientes hoy' : 'al día'}</span>
          </button>
          <button className="ficha mini-tarjeta" onClick={() => nav.tab('evolucion')}>
            <span className="fila"><Icono n="fuego" t={18} style={{ color: '#ffb547' }} /><span className="peq mut">Constancia</span></span>
            <span className="semana">{semana.map((f) => <span key={f} className={`semana-d ${diaActivo(p.dias[f]) ? 'on' : ''} ${f === fecha ? 'hoy' : ''}`}><i />{inicialDia(f)}</span>)}</span>
            <span className="mini mut2">{g.racha ? `${g.racha} ${g.racha === 1 ? 'día seguido' : 'días seguidos'}` : 'Hoy es buen día para empezar'}</span>
          </button>
        </div>

        <button className="panel evol-mini" onClick={() => nav.tab('evolucion')}>
          <span className="entre" style={{ width: '100%' }}><strong style={{ fontFamily: 'var(--f-tit)' }}>Tu evolución</strong><Icono n="derecha" t={16} style={{ color: 'var(--texto3)' }} /></span>
          <span className="evol-cifras">
            <span><b className="num">{g.lecciones}</b><small>lecciones</small></span>
            <span><b className="num">{g.palabras}</b><small>palabras</small></span>
            <span><b className="num">{g.sims}</b><small>simulaciones</small></span>
            <span><b className="num">{g.activos}</b><small>días activos</small></span>
          </span>
        </button>
      </div>
    </div>
  );
}
