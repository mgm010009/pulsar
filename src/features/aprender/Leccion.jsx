import { useEffect, useMemo, useState } from 'react';
import { actualizar, guardarContenido, useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { esCompleta, leccionesDe, minutosLeccion, pantallas } from '../../data/catalogo.js';
import { diaVacio } from '../../data/diario.js';
import { anadir } from '../../data/repaso.js';
import { area } from '../../content/areas.js';
import { hoy } from '../../lib/util.js';
import { hayIA } from '../../ia/cliente.js';
import { generarLeccion } from '../../ia/tareas.js';
import { Barra, Capa, T, useAviso, useNav, useTiempo, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';
import { Bloque, respondido } from './bloques.jsx';
import { Simbolo } from './visuales.jsx';

// Puntuación de 0 a 1 de cada interacción (para «resultados de evaluaciones» en Evolución).
export function puntuar(b, r) {
  if (r === undefined) return null;
  if (b.t === 'elige') return { buena: 1, aceptable: 0.5, mala: 0 }[b.opciones[r]?.valor] ?? 0;
  if (b.t === 'consolida') return r === b.ok ? 1 : 0;
  if (b.t === 'clasifica') return b.items.filter((x, i) => r[i] === x.grupo).length / b.items.length;
  if (b.t === 'verdad') return b.items.filter((x, i) => r[i] === x.ok).length / b.items.length;
  if (b.t === 'ordena') return b.items.filter((x, i) => r[i] === x).length / b.items.length;
  return null;
}

export function Leccion({ id }) {
  const { p } = useDatos(); const cat = useCat(); const nav = useNav();
  const info = cat.lecciones.get(id);
  if (!info) return <Capa titulo="Lección"><Vacio titulo="Esta lección ya no existe" /></Capa>;
  if (!esCompleta(info.leccion)) return <Generar info={info} />;
  return <Lector info={info} st={p.lecciones[id]} />;
}

function Generar({ info }) {
  const { p } = useDatos(); const avisar = useAviso(); const nav = useNav();
  const [estado, setEstado] = useState('listo'); const [error, setError] = useState('');
  const a = area(info.programa.area); const ia = hayIA();
  const crear = async () => {
    setEstado('cargando'); setError('');
    try {
      const l = await generarLeccion(info, p);
      await guardarContenido([{ ...l, clase: 'leccion', programaId: info.programa.id }]);
      avisar('Lección creada y guardada');
    } catch (e) { setError(e.message); setEstado('error'); }
  };
  return (
    <Capa titulo={info.programa.titulo}>
      <div className="portada" style={{ '--c': a.color }}>
        <Simbolo n={a.simbolo} color={a.color} />
        <p className="mini" style={{ color: a.color, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', marginTop: 10 }}>Lección por generar</p>
        <h1>{info.leccion.titulo}</h1>
        {info.leccion.objetivo && <p className="mut" style={{ marginTop: 8 }}>{info.leccion.objetivo}</p>}
      </div>
      <div className="panel" style={{ marginTop: 18 }}>
        {estado === 'cargando' ? (
          <div className="centro" style={{ padding: '18px 0' }}>
            <span className="cargando" style={{ width: 28, height: 28, color: a.color }} />
            <p style={{ marginTop: 12, fontWeight: 600 }}>Escribiendo la lección…</p>
            <p className="peq mut" style={{ marginTop: 4 }}>Tarda alrededor de un minuto. Se comprueba el formato y se guarda: no se volverá a generar.</p>
          </div>
        ) : ia ? (
          <>
            <p className="peq mut">Esta lección forma parte del índice del programa, pero aún no está escrita. La IA la redactará teniendo en cuenta las lecciones anteriores y las que vienen después, con el mismo formato que las demás.</p>
            {error && <p className="peq mal-txt" style={{ marginTop: 10 }}>{error}</p>}
            <button className="btn ancho" style={{ marginTop: 14 }} onClick={crear}><Icono n="ia" t={18} />{error ? 'Reintentar' : 'Generar la lección'}</button>
          </>
        ) : (
          <>
            <p className="peq mut">Esta lección se escribe con IA y la IA no está activada. Para activarla necesitas una clave de la API de Anthropic (de pago por uso): se añade en Ajustes y solo se guarda en este móvil.</p>
            <button className="btn-sec ancho" style={{ marginTop: 14, width: '100%' }} onClick={() => nav.abrir('ajustes')}><Icono n="ajustes" t={18} />Ir a Ajustes</button>
          </>
        )}
      </div>
    </Capa>
  );
}

function Lector({ info, st }) {
  const { leccion: l, programa } = info; const nav = useNav(); const { p } = useDatos(); const cat = useCat();
  useTiempo('segApr');
  const a = area(programa.area);
  const pants = useMemo(() => pantallas(l), [l]);
  const total = pants.length;
  const [i, setI] = useState(() => (st?.fin ? 0 : Math.min(st?.paso ?? 0, total - 1)));
  const resp = st?.resp || {};
  const [fin, setFin] = useState(false);
  const fav = p.favoritos.lecciones.includes(l.id);
  const aplica = cat.aplicar[l.id];
  const min = minutosLeccion(l);

  useEffect(() => {
    actualizar((q) => {
      q.ultimaLeccion = l.id;
      if (!q.programas.includes(programa.id)) q.programas.push(programa.id);
      const s = (q.lecciones[l.id] ||= { inicio: hoy(), paso: 0, resp: {} }); s.t = Date.now();
    });
  }, [l.id]);
  const ir = (n) => { setI(n); actualizar((q) => { if (!q.lecciones[l.id].fin) q.lecciones[l.id].paso = n; }); document.querySelector('.capa')?.scrollTo({ top: 0 }); };
  const responder = (bi) => (r) => actualizar((q) => { q.lecciones[l.id].resp = { ...q.lecciones[l.id].resp, [bi]: r }; });
  const terminar = () => {
    const notas = l.bloques.map((b, bi) => puntuar(b, resp[bi])).filter((x) => x !== null);
    const ci = l.bloques.findIndex((b) => b.t === 'consolida'); const cons = resp[ci] === l.bloques[ci]?.ok;
    actualizar((q) => {
      const s = q.lecciones[l.id]; const primera = !s.fin;
      s.fin = s.fin || hoy(); s.consolida = cons; s.nota = notas.length ? notas.reduce((x, y) => x + y, 0) / notas.length : null; s.paso = 0;
      if (q.ultimaLeccion === l.id) q.ultimaLeccion = null;
      if (primera) {
        const d = (q.dias[hoy()] ||= diaVacio()); d.lecc = (d.lecc || 0) + 1;
        l.bloques.forEach((b, bi) => { if (b.t === 'conceptos') b.items.forEach((_, j) => anadir(q, 'concepto', `${l.id}#${bi}#${j}`, hoy())); });
        anadir(q, 'pregunta', l.id, hoy(), cons ? 3 : 1);
      }
    });
    setFin(true);
  };
  const reiniciar = () => { actualizar((q) => { q.lecciones[l.id] = { ...q.lecciones[l.id], paso: 0, resp: {}, t: Date.now() }; }); setFin(false); setI(0); };
  const favConcepto = (k) => actualizar((q) => { const key = `${l.id}#${k}`; const f = q.favoritos.conceptos; const x = f.indexOf(key); x >= 0 ? f.splice(x, 1) : f.push(key); });
  const todas = leccionesDe(programa); const siguiente = todas[todas.findIndex((x) => x.id === l.id) + 1];

  if (fin) return <Fin l={l} programa={programa} siguiente={siguiente} resp={resp} reiniciar={reiniciar} aplica={aplica} />;
  const pt = pants[i]; const b = l.bloques[pt.bi];
  const puede = respondido(b, resp[pt.bi]);
  const ultimo = i === total - 1;
  return (
    <Capa titulo={programa.titulo} derecha={<button className={`icono-btn ${fav ? 'on' : ''}`} aria-label="Guardar lección" onClick={() => actualizar((q) => { const f = q.favoritos.lecciones; const x = f.indexOf(l.id); x >= 0 ? f.splice(x, 1) : f.push(l.id); })}><Icono n="marcador" t={19} /></button>}>
      <div className="historia" style={{ '--c': a.color }} aria-label={`Pantalla ${i + 1} de ${total}`}>{pants.map((_, k) => <i key={k} className={k < i ? 'hecho' : k === i ? 'actual' : ''} />)}</div>
      {i === 0 && (
        <div className="portada compacta" style={{ '--c': a.color }}>
          <Simbolo n={l.visual} color={a.color} />
          <div><p className="mini" style={{ color: a.color, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase' }}>{a.nombre} · ≈{min} min</p><h1>{l.titulo}</h1></div>
        </div>
      )}
      <div className="lector una" style={{ '--c': a.color }} key={i}>
        {pt.tipo === 'aplica' ? <Aplica b={b} aplica={aplica} color={a.color} /> : (
          <div className="lector-b"><Bloque b={pt.hasta ? { ...b, titulo: pt.desde ? null : b.titulo, p: b.p.slice(pt.desde, pt.hasta) } : b} idx={pt.bi} resp={resp[pt.bi]} responder={responder(pt.bi)} color={a.color} favConcepto={favConcepto} esFavConcepto={(k) => p.favoritos.conceptos.includes(`${l.id}#${k}`)} /></div>
        )}
      </div>
      <div className="lector-nav">
        <button className="icono-btn" aria-label="Pantalla anterior" disabled={i === 0} onClick={() => ir(i - 1)}><Icono n="atras" t={20} /></button>
        {!puede ? <p className="peq mut2 crece centro">Responde para continuar</p>
          : ultimo ? <button className="btn crece" onClick={terminar}><Icono n="ok" t={18} grosor={2.4} />Terminar lección</button>
          : <button className="btn crece" onClick={() => ir(i + 1)}>Seguir<Icono n="flecha" t={18} /></button>}
      </div>
      <p className="mini mut2 centro" style={{ marginTop: 8 }}>{i + 1} de {total} · se guarda solo</p>
    </Capa>
  );
}

// Último paso: el reto y cuándo aplicarlo en la vida real.
function Aplica({ b, aplica, color }) {
  return (
    <div className="aplica" style={{ '--c': color }}>
      <p className="b-etq" style={{ color: 'var(--ambar)' }}>Llévalo a tu vida</p>
      {aplica && <div className="aplica-cuando">
        <div className="aplica-fila"><span className="aplica-ic"><Icono n="reloj" t={18} /></span><div><p className="mini mut2">Cuándo</p><p><T>{aplica.cuando}</T></p></div></div>
        <div className="aplica-fila"><span className="aplica-ic"><Icono n="ojo" t={18} /></span><div><p className="mini mut2">La señal</p><p><T>{aplica.senal}</T></p></div></div>
        <div className="aplica-fila"><span className="aplica-ic"><Icono n="diana" t={18} /></span><div><p className="mini mut2">Qué hacer</p><p><T>{aplica.como}</T></p></div></div>
      </div>}
      <div className="b-reto" style={{ marginTop: 12, padding: 16, borderRadius: 18 }}>
        <div className="fila"><span className="reto-ic"><Icono n="chispa" t={20} /></span><div><p className="b-etq" style={{ color: 'var(--ambar)', margin: 0 }}>Reto práctico</p><h3 style={{ fontSize: 17 }}>{b.titulo}</h3></div></div>
        <p className="peq" style={{ marginTop: 8 }}><T>{b.texto}</T></p>
      </div>
    </div>
  );
}

function Fin({ l, programa, siguiente, resp, reiniciar, aplica }) {
  const nav = useNav(); const a = area(programa.area);
  const ci = l.bloques.findIndex((b) => b.t === 'consolida'); const cons = resp[ci] === l.bloques[ci]?.ok;
  const conceptos = l.bloques.filter((b) => b.t === 'conceptos').flatMap((b) => b.items);
  const reto = l.bloques.find((b) => b.t === 'reto');
  return (
    <Capa titulo="Lección completada" alVolver={nav.atras}>
      <div className="fin-lec entrada" style={{ '--c': a.color }}>
        <div className="fin-anillo"><Icono n="ok" t={40} grosor={2.6} /></div>
        <h1 style={{ fontSize: 23, textAlign: 'center' }}>{l.titulo}</h1>
        <p className="centro mut peq">{cons ? 'Has acertado la comprobación.' : 'La comprobación se te resistió: volverá en el repaso de mañana.'}{conceptos.length ? ` ${conceptos.length} ${conceptos.length === 1 ? 'concepto guardado' : 'conceptos guardados'} en tu biblioteca.` : ''}</p>
        <div className="panel" style={{ borderLeft: '3px solid var(--ambar)' }}>
          <p className="b-etq" style={{ color: 'var(--ambar)' }}>Para hoy</p>
          {aplica && <p className="peq"><b>{aplica.cuando.replace(/\.$/, '')}:</b> {aplica.como}</p>}
          {reto && <p className="peq mut" style={{ marginTop: 6 }}>Reto: {reto.titulo}</p>}
        </div>
        {siguiente ? <button className="btn ancho" onClick={() => { nav.atras(); setTimeout(() => nav.abrir('leccion', { id: siguiente.id }), 50); }}>Siguiente: {siguiente.titulo.length > 34 ? `${siguiente.titulo.slice(0, 32)}…` : siguiente.titulo}</button>
          : <p className="centro ok-txt" style={{ fontWeight: 600 }}>Has terminado el programa «{programa.titulo}».</p>}
        <div className="fila" style={{ justifyContent: 'center' }}>
          <button className="btn-sec" onClick={() => { nav.atras(); setTimeout(() => nav.abrir('practica'), 50); }}><Icono n="practica" t={17} />Practicar</button>
          <button className="btn-sec" onClick={reiniciar}><Icono n="cambiar" t={17} />Repetir</button>
        </div>
      </div>
    </Capa>
  );
}
