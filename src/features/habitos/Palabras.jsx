// Vocabulario e inglés: descubrir (una tarjeta cada vez), practicar y aplicarlo fuera de la app.
import { useMemo, useState } from 'react';
import { actualizar, useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { cambiarIngles, cambiarPalabra, quedanPalabras, renovarPalabras } from '../../data/diario.js';
import { anadir } from '../../data/repaso.js';
import { TIPOS_VOCAB } from '../../content/areas.js';
import { azar, barajar, clave } from '../../lib/util.js';
import { hablar, hayVoz } from '../../lib/voz.js';
import { T, useAviso, useNav, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';

// Busca la palabra (o una forma suya: conjugada, en plural, en femenino) dentro de la frase de ejemplo.
export function hueco(frase, palabra) {
  const sin = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const f = sin(frase); const w = sin(palabra).replace(/se$/, '');
  if (palabra.includes(' ')) { const i = f.indexOf(w); return i >= 0 ? [i, i + w.length] : null; }
  const raiz = w.length > 6 ? w.slice(0, w.length - 3) : w.length > 4 ? w.slice(0, w.length - 2) : w;
  const re = new RegExp(`(^|[^a-zñ])(${raiz.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[a-zñ]*)`, 'g');
  const m = re.exec(f);
  return m ? [m.index + m[1].length, m.index + m[1].length + m[2].length] : null;
}
const Resaltada = ({ frase, palabra }) => { const h = hueco(frase, palabra); if (!h) return <>{frase}</>; return <>{frase.slice(0, h[0])}<mark>{frase.slice(h[0], h[1])}</mark>{frase.slice(h[1])}</>; };
const Pasos = ({ paso, set, hecho }) => (
  <div className="pasos-hab">
    {['Descubre', 'Practica', 'Úsala'].map((t, i) => <button key={t} className={`${paso === i ? 'on' : ''} ${i < paso || (hecho && i < 2) ? 'hecho' : ''}`} onClick={() => set(i)}><span className="num">{i + 1}</span>{t}</button>)}
  </div>
);

// ——— Vocabulario español ———
export function Vocabulario({ fecha, d }) {
  const { p } = useDatos(); const cat = useCat(); const nav = useNav(); const avisar = useAviso();
  const [paso, setPaso] = useState(d.hecho?.vocab ? 2 : 0);
  const [i, setI] = useState(0); const [gira, setGira] = useState(false);
  if (!d.vocab?.length) return <Vacio icono="palabra" titulo="Preparando tus palabras…" />;
  const ws = d.vocab.map((w) => cat.vocabPor.get(w)).filter(Boolean);
  const quedan = quedanPalabras(cat.vocab, p);
  const cambiar = (f) => { setGira(true); setTimeout(() => { actualizar((q) => { if (!f(q)) avisar('No quedan palabras nuevas de ese tipo. Amplía el repertorio en Ajustes.', 'mal'); }); setGira(false); }, 200); };
  const v = ws[Math.min(i, ws.length - 1)]; const uso = cat.usoVocab[v.p]; const fav = p.favoritos.vocab.includes(v.p);
  return (
    <>
      <div style={{ marginBottom: 12 }}><Pasos paso={paso} set={setPaso} hecho={d.hecho?.vocab} /></div>

      {paso === 0 && <>
        <article className={`palabra2 ${gira ? 'gira' : ''}`} key={v.p}>
          <div className="entre">
            <span className="palabra-tipo">{TIPOS_VOCAB[v.t]} · {i + 1} de {ws.length}</span>
            <div className="fila" style={{ gap: 6 }}>
              {hayVoz() && <button className="icono-btn" aria-label="Escuchar" onClick={() => hablar(v.p, 'es-ES', 0.95)}><Icono n="voz" t={18} /></button>}
              <button className={`icono-btn ${fav ? 'on' : ''}`} aria-label={fav ? 'Quitar de favoritas' : 'Guardar en favoritas'} onClick={() => actualizar((q) => { const l = q.favoritos.vocab; const k = l.indexOf(v.p); k >= 0 ? l.splice(k, 1) : l.push(v.p); })}><Icono n="estrella" t={18} /></button>
              <button className="icono-btn" aria-label="Cambiar esta palabra" onClick={() => cambiar((q) => cambiarPalabra(q, fecha, d.vocab.indexOf(v.p), cat.vocab))}><Icono n="cambiar" t={18} /></button>
            </div>
          </div>
          <h3 className="palabra-p grande">{v.p}</h3>
          <p className="palabra-d"><T>{v.d}</T></p>
          {uso && <div className="envez"><span className="envez-a">En vez de <s>{uso.envez}</s></span><span className="envez-b">di <b>{v.p}</b></span></div>}
          <p className="palabra-e">«<Resaltada frase={v.e.replace(/^«|»$/g, '')} palabra={v.p} />»</p>
          {uso && <p className="mini mut" style={{ marginTop: 8 }}><Icono n="diana" t={13} style={{ verticalAlign: '-2px' }} /> {uso.donde}</p>}
        </article>
        <div className="carrusel-nav">
          <button className="icono-btn" aria-label="Anterior" disabled={i === 0} onClick={() => setI(i - 1)}><Icono n="atras" t={18} /></button>
          <div className="puntos">{ws.map((x, k) => <button key={x.p} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={x.p} />)}</div>
          {i < ws.length - 1 ? <button className="icono-btn" aria-label="Siguiente" onClick={() => setI(i + 1)}><Icono n="derecha" t={18} /></button>
            : <button className="btn" style={{ minHeight: 40, padding: '0 14px' }} onClick={() => setPaso(1)}>Practicar<Icono n="flecha" t={16} /></button>}
        </div>
        <div className="fila" style={{ justifyContent: 'center', gap: 18, marginTop: 14 }}>
          <button className="enlace" onClick={() => nav.abrir('historialVocab')}><Icono n="libro" t={15} style={{ verticalAlign: '-3px' }} /> Historial</button>
          <button className="enlace" onClick={() => { cambiar((q) => renovarPalabras(q, fecha, cat.vocab)); setI(0); setPaso(0); }}><Icono n="cambiar" t={15} style={{ verticalAlign: '-3px' }} /> Cambiar las cinco</button>
        </div>
        {quedan < 60 && <p className="mini mut2 centro" style={{ marginTop: 10 }}>Quedan {quedan} palabras nuevas en el repertorio{quedan < 30 ? '. Amplíalo con IA en Ajustes.' : '.'}</p>}
      </>}

      {paso === 1 && <PracticaVocab key={d.vocab.join()} ws={ws} fecha={fecha} hecho={d.hecho?.vocab} alAcabar={() => setPaso(2)} />}
      {paso === 2 && <UsalaHoy ws={ws} fecha={fecha} d={d} />}
    </>
  );
}

// Cinco preguntas rápidas: frase con hueco o definición → elegir la palabra.
function PracticaVocab({ ws, fecha, hecho, alAcabar }) {
  const preguntas = useMemo(() => { const r = azar(fecha + ws.map((w) => w.p).join()); return barajar(ws, r).map((v, k) => {
    const h = hueco(v.e, v.p); const conHueco = h && k % 2 === 0;
    return { v, texto: conHueco ? `${v.e.slice(0, h[0])}_____${v.e.slice(h[1])}` : v.d, tipo: conHueco ? 'Completa la frase' : '¿Qué palabra significa esto?', ops: barajar(ws.map((x) => x.p), r) };
  }); }, [ws, fecha]);
  const [k, setK] = useState(0); const [elegida, setElegida] = useState(null); const [aciertos, setAciertos] = useState(0); const [fin, setFin] = useState(false);
  const q = preguntas[k];
  const elegir = (w) => { if (elegida) return; setElegida(w); if (w === q.v.p) setAciertos((a) => a + 1); };
  const seguir = () => {
    if (k < preguntas.length - 1) { setK(k + 1); setElegida(null); return; }
    setFin(true);
    actualizar((x) => { const dd = x.dias[fecha]; dd.hecho.vocab = true; dd.vocabPract = Math.max(dd.vocabPract || 0, aciertos); ws.forEach((w) => anadir(x, 'vocab', w.p, fecha)); });
  };
  if (fin) return (
    <div className="panel centro entrada" style={{ padding: 22 }}>
      <p className="num" style={{ fontSize: 40, fontWeight: 700 }}>{aciertos}/{preguntas.length}</p>
      <p className="mut">{aciertos === preguntas.length ? 'Perfecto. Ya las reconoces en contexto.' : 'Las que fallaste volverán antes en el repaso.'}</p>
      <button className="btn ancho" style={{ marginTop: 16 }} onClick={alAcabar}>Elegir una para usar hoy<Icono n="flecha" t={17} /></button>
    </div>
  );
  return (
    <div className="practica-vocab" key={k}>
      <div className="entre"><span className="b-etq" style={{ margin: 0 }}>{q.tipo}</span><span className="mini mut2 num">{k + 1}/{preguntas.length}</span></div>
      <p className="pv-texto"><T>{q.texto}</T></p>
      <div className="pv-ops">{q.ops.map((w) => { const ok = w === q.v.p; const ver = elegida !== null; return (
        <button key={w} className={`pv-op ${ver && ok ? 'ok' : ''} ${ver && elegida === w && !ok ? 'mal' : ''}`} onClick={() => elegir(w)} disabled={ver && !ok && elegida !== w}>{w}</button>
      ); })}</div>
      {elegida && <button className="btn ancho" style={{ marginTop: 14 }} onClick={seguir}>{k < preguntas.length - 1 ? 'Siguiente' : 'Terminar'}<Icono n="flecha" t={17} /></button>}
      {hecho && !elegida && <p className="mini mut2 centro" style={{ marginTop: 10 }}>Ya practicaste hoy; puedes repetir.</p>}
    </div>
  );
}

// Reto para fuera de la app: usar una palabra hoy en una conversación o un mensaje.
function UsalaHoy({ ws, fecha, d }) {
  const elegida = d.usar && ws.find((w) => w.p === d.usar);
  const elegir = (w) => actualizar((x) => { x.dias[fecha].usar = w; x.dias[fecha].usada = false; });
  const usada = () => actualizar((x) => { x.dias[fecha].usada = true; });
  return (
    <div className="usala">
      {!elegida ? <>
        <p className="b-etq">Reto de hoy</p>
        <h3 style={{ fontSize: 19, lineHeight: 1.3 }}>Elige una palabra y úsala hoy en una conversación o un mensaje.</h3>
        <p className="peq mut" style={{ marginTop: 6 }}>Usarla una vez de verdad la fija mucho más que leerla diez veces.</p>
        <div className="pv-ops" style={{ marginTop: 14 }}>{ws.map((w) => <button key={w.p} className="pv-op" onClick={() => elegir(w.p)}>{w.p}</button>)}</div>
      </> : <>
        <p className="b-etq">Tu palabra para hoy</p>
        <h3 className="palabra-p grande" style={{ marginTop: 2 }}>{elegida.p}</h3>
        <p className="peq mut" style={{ marginTop: 6 }}><T>{elegida.d}</T></p>
        <div className="hueco" style={{ marginTop: 12 }}><p className="mini mut2">Por ejemplo:</p><p className="peq" style={{ color: 'var(--hielo)', fontStyle: 'italic', marginTop: 2 }}>«{elegida.e}»</p></div>
        <button className={`hecho-btn ${d.usada ? 'on' : ''}`} onClick={usada} disabled={d.usada}><span className="hecho-circ"><Icono n="ok" t={18} grosor={2.4} /></span>{d.usada ? 'Usada hoy · cuenta en tu evolución' : 'La he usado'}</button>
        {!d.usada && <button className="enlace" style={{ display: 'block', margin: '10px auto 0' }} onClick={() => actualizar((x) => { delete x.dias[fecha].usar; })}>Elegir otra</button>}
      </>}
    </div>
  );
}

// ——— Inglés diario ———
export function Ingles({ fecha, d }) {
  const cat = useCat(); const nav = useNav(); const avisar = useAviso();
  if (!d.en) return <Vacio icono="globo" titulo="Preparando el inglés de hoy…" />;
  const w = cat.enPor.get(d.en.p), f = cat.enPor.get(d.en.f);
  if (!w || !f) return null;
  const resp = d.enResp || {};
  const responder = (k, ok) => actualizar((q) => { const dd = q.dias[fecha]; dd.enResp = { ...(dd.enResp || {}), [k]: ok }; dd.enVer = { ...(dd.enVer || {}), [k]: true };
    if (dd.enResp.p !== undefined && dd.enResp.f !== undefined && !dd.hecho.ingles) { dd.hecho.ingles = true; anadir(q, 'en', d.en.p, fecha, dd.enResp.p ? 2 : 1); anadir(q, 'fr', d.en.f, fecha, dd.enResp.f ? 2 : 1); } });
  const cambiar = (k) => actualizar((q) => { if (cambiarIngles(q, fecha, k, cat)) { const dd = q.dias[fecha]; dd.enVer = { ...(dd.enVer || {}), [k]: false }; dd.enResp = { ...(dd.enResp || {}) }; delete dd.enResp[k]; } else avisar('No quedan más de ese nivel.', 'mal'); });
  return (
    <>
      <div className="entre" style={{ marginBottom: 12 }}>
        <p className="peq mut">Escúchala, adivina el significado y dila en voz alta.</p>
        <button className="icono-btn" aria-label="Historial" onClick={() => nav.abrir('historialIngles')}><Icono n="libro" t={19} /></button>
      </div>
      <div className="pila">
        <TarjetaEn k="p" x={w} etq="Palabra" pool={cat.palabras} r={resp.p} responder={responder} cambiar={cambiar} grande fecha={fecha} />
        <TarjetaEn k="f" x={f} etq="Frase" pool={cat.frases} r={resp.f} responder={responder} cambiar={cambiar} fecha={fecha} />
      </div>
      {d.hecho?.ingles && <div className="b-coment" style={{ marginTop: 12 }}><Icono n="diana" t={17} /><p className="peq"><b>Úsala hoy: </b>dila en voz alta tres veces y piensa en un momento real de tu día en el que encaje «{f.en}».</p></div>}
    </>
  );
}
function TarjetaEn({ k, x, etq, pool, r, responder, cambiar, grande, fecha }) {
  const ops = useMemo(() => { const rnd = azar(fecha + x.en); const otras = barajar(pool.filter((y) => y.en !== x.en && Math.abs(y.n - x.n) <= 1), rnd).slice(0, 2).map((y) => y.es); return barajar([x.es, ...otras], rnd); }, [x, pool, fecha]);
  const [elegida, setElegida] = useState(null);
  const ver = r !== undefined;
  return (
    <article className={`ingles ${grande ? 'grande' : ''}`}>
      <div className="entre"><span className="palabra-tipo">{etq} · nivel {x.n}</span>
        <div className="fila" style={{ gap: 6 }}>
          {hayVoz() && <button className="icono-btn" aria-label={`Escuchar ${etq}`} onClick={() => hablar(x.en)}><Icono n="voz" t={18} /></button>}
          <button className="icono-btn" aria-label={`Cambiar ${etq}`} onClick={() => { setElegida(null); cambiar(k); }}><Icono n="cambiar" t={18} /></button>
        </div></div>
      <p className="ingles-en" lang="en">{x.en}</p>
      {!ver ? <>
        <p className="mini mut2" style={{ marginBottom: 8 }}>¿Qué significa?</p>
        <div className="pila" style={{ gap: 6 }}>{ops.map((o) => <button key={o} className="pv-op izq" onClick={() => { setElegida(o); responder(k, o === x.es); }}>{o}</button>)}</div>
      </> : <div className={`ingles-es visto ${r ? '' : 'fallo'}`}>{!r && elegida && <span className="mini mal-txt" style={{ display: 'block' }}>No era «{elegida}»</span>}{x.es}</div>}
    </article>
  );
}
