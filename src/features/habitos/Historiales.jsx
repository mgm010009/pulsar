import { useMemo, useState } from 'react';
import { actualizar, useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { historialVocab } from '../../data/diario.js';
import { AREAS_PREGUNTA, TIPOS_VOCAB } from '../../content/areas.js';
import { clave, fechaCorta, fechaLarga } from '../../lib/util.js';
import { Capa, T, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';

export function HistorialVocab() {
  const { p } = useDatos(); const cat = useCat();
  const [solo, setSolo] = useState('todas'); const [q, setQ] = useState('');
  const hist = useMemo(() => historialVocab(p), [p.dias]);
  const f = clave(q);
  const filtra = (w) => { const v = cat.vocabPor.get(w); if (!v) return false; if (solo === 'favoritas' && !p.favoritos.vocab.includes(w)) return false; return !f || clave(v.p).includes(f) || clave(v.d).includes(f); };
  const total = hist.reduce((a, d) => a + d.palabras.length, 0);
  return (
    <Capa titulo="Tus palabras">
      <p className="peq mut" style={{ marginBottom: 12 }}>{total} palabras y expresiones en {hist.length} días. Las que cambiaste no aparecen y no volverán a salir.</p>
      <input className="campo" placeholder="Buscar palabra o significado" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="chips" style={{ margin: '10px -18px 14px' }}>
        {['todas', 'favoritas'].map((k) => <button key={k} className={`chip ${solo === k ? 'on' : ''}`} onClick={() => setSolo(k)}>{k === 'todas' ? 'Todas' : `Favoritas · ${p.favoritos.vocab.length}`}</button>)}
      </div>
      {hist.map((d) => { const ws = d.palabras.filter(filtra); if (!ws.length) return null; return (
        <section key={d.fecha} style={{ marginBottom: 16 }}>
          <h4 className="mini mut2" style={{ textTransform: 'uppercase', letterSpacing: '.1em', margin: '0 2px 6px' }}>{fechaLarga(d.fecha)}</h4>
          <div className="pila">{ws.map((w) => <FilaPalabra key={w} v={cat.vocabPor.get(w)} fav={p.favoritos.vocab.includes(w)} />)}</div>
        </section>
      ); })}
      {!total && <Vacio icono="palabra" titulo="Aún no hay historial" />}
    </Capa>
  );
}
function FilaPalabra({ v, fav }) {
  const [abierta, setAbierta] = useState(false);
  return (
    <div className="ficha" onClick={() => setAbierta(!abierta)} role="button" tabIndex={0}>
      <div className="entre"><strong style={{ fontFamily: 'var(--f-tit)' }}>{v.p}</strong><span className="fila" style={{ gap: 6 }}><span className="mini mut2">{TIPOS_VOCAB[v.t]}</span>
        <button className={`icono-btn ${fav ? 'on' : ''}`} style={{ width: 32, height: 32, borderRadius: 10 }} aria-label="Favorita" onClick={(e) => { e.stopPropagation(); actualizar((q) => { const l = q.favoritos.vocab; const i = l.indexOf(v.p); i >= 0 ? l.splice(i, 1) : l.push(v.p); }); }}><Icono n="estrella" t={16} /></button></span></div>
      <p className="peq mut" style={{ marginTop: 4 }}><T>{v.d}</T></p>
      {abierta && <p className="peq" style={{ marginTop: 6, fontStyle: 'italic', color: 'var(--hielo)' }}>«{v.e}»</p>}
    </div>
  );
}

export function HistorialIngles() {
  const { p } = useDatos(); const cat = useCat();
  const dias = Object.entries(p.dias).filter(([, d]) => d.en).sort((a, b) => b[0].localeCompare(a[0]));
  return (
    <Capa titulo="Inglés: historial">
      {!dias.length && <Vacio icono="globo" titulo="Aún no hay historial" />}
      <div className="pila">
        {dias.map(([f, d]) => { const w = cat.enPor.get(d.en.p), fr = cat.enPor.get(d.en.f); return (
          <div key={f} className="ficha">
            <p className="mini mut2">{fechaCorta(f)}</p>
            {w && <p style={{ marginTop: 4 }}><strong lang="en">{w.en}</strong> <span className="mut">— {w.es}</span></p>}
            {fr && <p className="peq" style={{ marginTop: 4 }}><span lang="en" style={{ color: 'var(--hielo)' }}>{fr.en}</span> <span className="mut">— {fr.es}</span></p>}
          </div>
        ); })}
      </div>
    </Capa>
  );
}

export function HistorialPreguntas() {
  const { p } = useDatos(); const cat = useCat();
  const [solo, setSolo] = useState('todas'); const [abierta, setAbierta] = useState(null);
  const dias = Object.entries(p.dias).filter(([, d]) => d.q).sort((a, b) => b[0].localeCompare(a[0]));
  const lista = dias.map(([f, d]) => ({ f, q: cat.preguntaPor.get(d.q), revelada: d.revelada })).filter((x) => x.q && (solo === 'todas' || p.favoritos.q.includes(x.q.id)));
  return (
    <Capa titulo="Preguntas">
      <div className="chips" style={{ margin: '0 -18px 14px' }}>
        {['todas', 'guardadas'].map((k) => <button key={k} className={`chip ${solo === k ? 'on' : ''}`} onClick={() => setSolo(k)}>{k === 'todas' ? 'Todas' : `Guardadas · ${p.favoritos.q.length}`}</button>)}
      </div>
      {!lista.length && <Vacio icono="pregunta" titulo={solo === 'todas' ? 'Aún no hay preguntas' : 'No has guardado ninguna'} />}
      <div className="pila">
        {lista.map(({ f, q }) => (
          <div key={f + q.id} className="ficha" onClick={() => setAbierta(abierta === q.id ? null : q.id)} role="button" tabIndex={0}>
            <div className="entre"><span className="mini mut2">{fechaCorta(f)} · {AREAS_PREGUNTA[q.a]}</span>{p.favoritos.q.includes(q.id) && <Icono n="estrella" t={14} style={{ color: 'var(--ambar)' }} />}</div>
            <p style={{ marginTop: 4, fontFamily: 'var(--f-tit)', fontWeight: 600 }}>{q.q}</p>
            {abierta === q.id && <div className="peq mut" style={{ marginTop: 8, display: 'grid', gap: 8 }}>{q.r.map((x, i) => <p key={i}><T>{x}</T></p>)}<p style={{ color: 'var(--hielo)' }}><T>{q.idea}</T></p></div>}
          </div>
        ))}
      </div>
    </Capa>
  );
}
