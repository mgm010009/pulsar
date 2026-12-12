// Vocabulario e inglés: descubrir (una tarjeta cada vez), practicar y aplicarlo fuera de la app.
import { useMemo, useState } from 'react';
import { actualizar, useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { cambiarIngles, cambiarPalabra, quedanPalabras, renovarPalabras } from '../../data/diario.js';
import { anadir } from '../../data/repaso.js';
import { TIPOS_VOCAB } from '../../content/areas.js';
import { azar, barajar, fechaCorta } from '../../lib/util.js';
import { hablar, hayVoz } from '../../lib/voz.js';
import { T, useAviso, useNav, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';

// Busca la palabra (o una forma suya: conjugada, en plural, en femenino) dentro de una frase.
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
// Pinta «___» como un hueco visible, o lo rellena con la palabra.
const ConHueco = ({ frase, relleno, ok }) => { const [a, b] = frase.split('___'); return <>{a}{relleno ? <mark className={ok === false ? 'mal' : ''}>{relleno}</mark> : <span className="hueco-linea" />}{b}</>; };
const Pasos = ({ paso, set, hecho }) => (
  <div className="pasos-hab">
    {['Descubre', 'Practica', 'Úsala'].map((t, i) => <button key={t} className={`${paso === i ? 'on' : ''} ${i < paso || (hecho && i < 2) ? 'hecho' : ''}`} onClick={() => set(i)}><span className="num">{i + 1}</span>{t}</button>)}
  </div>
);

// ——— Vocabulario español ———
export function Vocabulario({ fecha, d }) {
  const { p } = useDatos(); const cat = useCat(); const nav = useNav(); const avisar = useAviso();
  const [paso, setPaso] = useState(d.hecho?.vocab ? 2 : 0);
  const [i, setI] = useState(0); const [gira, setGira] = useState(false); const [larga, setLarga] = useState(false);
  if (!d.vocab?.length) return <Vacio icono="palabra" titulo="Preparando tus palabras…" />;
  const ws = d.vocab.map((w) => cat.vocabPor.get(w)).filter(Boolean);
  const quedan = quedanPalabras(cat.vocab, p);
  const cambiar = (f) => { setGira(true); setTimeout(() => { actualizar((q) => { if (!f(q)) avisar('No quedan palabras nuevas de ese tipo. Amplía el repertorio en Ajustes.', 'mal'); }); setGira(false); }, 200); };
  const v = ws[Math.min(i, ws.length - 1)]; const uso = cat.usoVocab[v.p]; const pr = cat.practVocab[v.p]; const fav = p.favoritos.vocab.includes(v.p);
  const ir = (k) => { setI(k); setLarga(false); };
  return (
    <>
      <div style={{ marginBottom: 12 }}><Pasos paso={paso} set={setPaso} hecho={d.hecho?.vocab} /></div>

      {paso === 0 && <>
        <article className={`palabra2 ${gira ? 'gira' : ''}`} key={v.p}>
          <div className="entre">
            <span className="palabra-tipo">{TIPOS_VOCAB[v.t]} · {i + 1} de {ws.length}</span>
            <div className="fila" style={{ gap: 6 }}>
              <button className={`icono-btn ${fav ? 'on' : ''}`} aria-label={fav ? 'Quitar de favoritas' : 'Guardar en favoritas'} onClick={() => actualizar((q) => { const l = q.favoritos.vocab; const k = l.indexOf(v.p); k >= 0 ? l.splice(k, 1) : l.push(v.p); })}><Icono n="estrella" t={18} /></button>
              <button className="icono-btn" aria-label="Cambiar esta palabra" onClick={() => cambiar((q) => cambiarPalabra(q, fecha, d.vocab.indexOf(v.p), cat.vocab))}><Icono n="cambiar" t={18} /></button>
            </div>
          </div>
          <h3 className="palabra-p grande">{v.p}</h3>
          <p className="palabra-corta">{larga || !pr ? <T>{v.d}</T> : pr.corta}</p>
          {pr && <button className="enlace mini" onClick={() => setLarga(!larga)}>{larga ? 'Ver breve' : 'Ver definición completa'}</button>}
          {uso && (
            <div className="ficha-uso">
              <div><span className="ficha-uso-et">Sustituye a</span><span className="ficha-uso-tx">«{uso.envez}»</span></div>
              <div><span className="ficha-uso-et">Cuándo usarla</span><span className="ficha-uso-tx">{uso.donde}</span></div>
            </div>
          )}
          <p className="palabra-e">«<Resaltada frase={v.e.replace(/^«|»$/g, '')} palabra={v.p} />»</p>
        </article>
        <div className="carrusel-nav">
          <button className="icono-btn" aria-label="Anterior" disabled={i === 0} onClick={() => ir(i - 1)}><Icono n="atras" t={18} /></button>
          <div className="puntos">{ws.map((x, k) => <button key={x.p} className={k === i ? 'on' : ''} onClick={() => ir(k)} aria-label={x.p} />)}</div>
          {i < ws.length - 1 ? <button className="icono-btn" aria-label="Siguiente" onClick={() => ir(i + 1)}><Icono n="derecha" t={18} /></button>
            : <button className="btn" style={{ minHeight: 40, padding: '0 14px' }} onClick={() => setPaso(1)}>Practicar<Icono n="flecha" t={16} /></button>}
        </div>
        <div className="fila" style={{ justifyContent: 'center', gap: 18, marginTop: 14 }}>
          <button className="enlace" onClick={() => nav.abrir('historialVocab')}><Icono n="libro" t={15} style={{ verticalAlign: '-3px' }} /> Historial</button>
          <button className="enlace" onClick={() => { cambiar((q) => renovarPalabras(q, fecha, cat.vocab)); setI(0); setPaso(0); }}><Icono n="cambiar" t={15} style={{ verticalAlign: '-3px' }} /> Cambiar las tres</button>
        </div>
        {quedan < 60 && <p className="mini mut2 centro" style={{ marginTop: 10 }}>Quedan {quedan} palabras nuevas en el repertorio{quedan < 30 ? '. Amplíalo con IA en Ajustes.' : '.'}</p>}
      </>}

      {paso === 1 && <PracticaVocab key={d.vocab.join()} ws={ws} fecha={fecha} hecho={d.hecho?.vocab} alAcabar={() => setPaso(2)} />}
      {paso === 2 && <UsalaHoy ws={ws} fecha={fecha} />}
    </>
  );
}

// Frases con hueco: hay que elegir la palabra bien conjugada o concordada.
function PracticaVocab({ ws, fecha, hecho, alAcabar }) {
  const cat = useCat();
  const preguntas = useMemo(() => { const r = azar(fecha + ws.map((w) => w.p).join()); return barajar(ws, r).map((v) => {
    const pr = cat.practVocab[v.p];
    if (pr) return { v, frase: pr.hueco, correcta: pr.forma, ops: barajar([pr.forma, ...pr.distractores], r), tipo: 'Completa la frase' };
    return { v, definicion: v.d, correcta: v.p, ops: barajar(ws.map((x) => x.p), r), tipo: '¿Qué palabra significa esto?' };
  }); }, [ws, fecha, cat]);
  const [k, setK] = useState(0); const [elegida, setElegida] = useState(null); const [fallos, setFallos] = useState([]); const [fin, setFin] = useState(false);
  const q = preguntas[k];
  const elegir = (w) => { if (elegida) return; setElegida(w); if (w !== q.correcta) setFallos((f) => [...f, q.v.p]); };
  const seguir = () => {
    if (k < preguntas.length - 1) { setK(k + 1); setElegida(null); return; }
    setFin(true);
    actualizar((x) => { const dd = x.dias[fecha]; dd.hecho.vocab = true; dd.vocabPract = preguntas.length - fallos.length; ws.forEach((w) => anadir(x, 'vocab', w.p, fecha, fallos.includes(w.p) ? 1 : 2)); });
  };
  if (fin) { const ok = preguntas.length - fallos.length; return (
    <div className="panel centro entrada" style={{ padding: 22 }}>
      <p className="num" style={{ fontSize: 40, fontWeight: 700 }}>{ok}/{preguntas.length}</p>
      <p className="mut">{!fallos.length ? 'Perfecto: ya las usas bien en contexto.' : `Repasarás antes: ${fallos.join(', ')}.`}</p>
      <button className="btn ancho" style={{ marginTop: 16 }} onClick={alAcabar}>Ver cuándo usarlas<Icono n="flecha" t={17} /></button>
    </div>
  ); }
  const ver = elegida !== null; const bien = elegida === q.correcta;
  return (
    <div className="practica-vocab" key={k}>
      <div className="entre"><span className="b-etq" style={{ margin: 0 }}>{q.tipo}</span><span className="mini mut2 num">{k + 1}/{preguntas.length}</span></div>
      <p className="pv-texto">{q.frase ? <ConHueco frase={q.frase} relleno={ver ? q.correcta : null} /> : <T>{q.definicion}</T>}</p>
      <div className="pv-ops">{q.ops.map((w) => { const ok = w === q.correcta; return (
        <button key={w} className={`pv-op ${ver && ok ? 'ok' : ''} ${ver && elegida === w && !ok ? 'mal' : ''}`} onClick={() => elegir(w)} disabled={ver && !ok && elegida !== w}>{w}</button>
      ); })}</div>
      {ver && <div className={`pv-fb ${bien ? 'ok' : ''}`}><Icono n={bien ? 'ok' : 'chispa'} t={16} grosor={2.4} /><span><b>{bien ? 'Correcto.' : `Era «${q.correcta}».`}</b> {q.frase && q.correcta.toLowerCase() !== q.v.p && <>Forma de <i>{q.v.p}</i>: </>}{cat.practVocab[q.v.p]?.corta || ''}</span></div>}
      {ver && <button className="btn ancho" style={{ marginTop: 12 }} onClick={seguir}>{k < preguntas.length - 1 ? 'Siguiente' : 'Terminar'}<Icono n="flecha" t={17} /></button>}
      {hecho && !ver && k === 0 && <p className="mini mut2 centro" style={{ marginTop: 10 }}>Ya practicaste hoy; puedes repetir.</p>}
    </div>
  );
}

// «Úsala»: cuándo y cómo usar cada palabra, con un juego para unir palabra y situación. Nada obligatorio.
function UsalaHoy({ ws, fecha }) {
  const { p } = useDatos(); const cat = useCat(); const avisar = useAviso();
  const situaciones = useMemo(() => barajar(ws.filter((w) => cat.usoVocab[w.p]).map((w) => ({ w: w.p, donde: cat.usoVocab[w.p].donde })), azar(`s${fecha}${ws.map((w) => w.p).join()}`)), [ws, fecha, cat]);
  const [resp, setResp] = useState({});
  const [abierta, setAbierta] = useState(ws[0]?.p);
  const hechas = Object.keys(resp).length; const aciertos = situaciones.filter((s) => resp[s.w] === s.w).length;
  const usadas = new Set(p.usadas.filter((u) => u.fecha === fecha).map((u) => u.p));
  const marcarUsada = (w) => { if (usadas.has(w)) return; actualizar((x) => { x.usadas.push({ p: w, fecha }); x.dias[fecha].usada = true; anadir(x, 'vocab', w, fecha, 4); }); avisar(`Anotado: has usado «${w}»`); };
  return (
    <>
      {situaciones.length > 1 && (
        <div className="usala">
          <p className="b-etq">¿Dónde encaja cada una?</p>
          <p className="peq mut" style={{ marginBottom: 12 }}>Toca la palabra que usarías en cada situación.</p>
          <div className="pila" style={{ gap: 10 }}>
            {situaciones.map((s) => { const r = resp[s.w]; const ok = r === s.w; return (
              <div key={s.w} className={`situacion ${r ? (ok ? 'ok' : 'mal') : ''}`}>
                <p className="peq">{s.donde}</p>
                <div className="fila" style={{ flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                  {ws.map((w) => <button key={w.p} className={`chip ${r === w.p ? 'on' : ''} ${r && w.p === s.w ? 'correcta' : ''}`} disabled={Boolean(r)} onClick={() => setResp((x) => ({ ...x, [s.w]: w.p }))}>{w.p}</button>)}
                </div>
                {r && !ok && <p className="mini ambar-txt" style={{ marginTop: 6 }}>Aquí encaja mejor «{s.w}».</p>}
              </div>
            ); })}
          </div>
          {hechas === situaciones.length && <p className={`peq ${aciertos === hechas ? 'ok-txt' : 'mut'}`} style={{ marginTop: 12, fontWeight: 600 }}>{aciertos === hechas ? 'Perfecto: ya sabes cuándo usar cada una.' : `${aciertos} de ${hechas}. Mira abajo cuándo encaja cada una.`}</p>}
        </div>
      )}

      <p className="b-etq" style={{ margin: '18px 2px 8px' }}>Cómo usarlas</p>
      <div className="pila" style={{ gap: 8 }}>
        {ws.map((w) => { const uso = cat.usoVocab[w.p]; const pr = cat.practVocab[w.p]; const ab = abierta === w.p; return (
          <div key={w.p} className={`uso-tarjeta ${ab ? 'ab' : ''}`}>
            <button className="uso-cab" onClick={() => setAbierta(ab ? null : w.p)} aria-expanded={ab}>
              <span style={{ textAlign: 'left' }}><strong>{w.p}</strong><span className="mini mut" style={{ display: 'block' }}>{pr?.corta || TIPOS_VOCAB[w.t]}</span></span>
              {usadas.has(w.p) ? <span className="chip on" style={{ height: 22 }}>Usada</span> : <Icono n="derecha" t={16} style={{ transform: ab ? 'rotate(90deg)' : 'none', transition: 'transform .2s', color: 'var(--texto3)' }} />}
            </button>
            {ab && (
              <div className="uso-cuerpo">
                {uso && <div className="uso-fila"><Icono n="reloj" t={16} /><div><span className="ficha-uso-et">Cuándo</span><p className="peq">{uso.donde}</p></div></div>}
                {uso && <div className="uso-fila"><Icono n="cambiar" t={16} /><div><span className="ficha-uso-et">En vez de decir</span><p className="peq">«{uso.envez}» → <b>{w.p}</b></p></div></div>}
                {pr?.plantilla && <div className="uso-fila"><Icono n="chispa" t={16} /><div><span className="ficha-uso-et">Una forma de empezar</span><p className="peq">«<ConHueco frase={pr.plantilla} />»</p></div></div>}
                <div className="uso-fila"><Icono n="nota" t={16} /><div><span className="ficha-uso-et">Ejemplo</span><p className="peq" style={{ fontStyle: 'italic', color: 'var(--hielo)' }}>«<Resaltada frase={w.e.replace(/^«|»$/g, '')} palabra={w.p} />»</p></div></div>
                {!usadas.has(w.p) && <button className="enlace" style={{ marginTop: 4 }} onClick={() => marcarUsada(w.p)}>¿La has usado hoy? Anótalo</button>}
              </div>
            )}
          </div>
        ); })}
      </div>
      {p.usadas.length > 0 && <p className="mini mut2 centro" style={{ marginTop: 12 }}>Has usado {p.usadas.length} {p.usadas.length === 1 ? 'palabra' : 'palabras'} en tu día a día.</p>}
    </>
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
