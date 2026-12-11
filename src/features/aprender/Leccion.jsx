import { useEffect, useRef, useState } from 'react';
import { actualizar, guardarContenido, useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { esCompleta, leccionesDe } from '../../data/catalogo.js';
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
  const paso = st?.fin ? l.bloques.length - 1 : Math.min(st?.paso ?? 0, l.bloques.length - 1);
  const resp = st?.resp || {};
  const refs = useRef([]);
  const [fin, setFin] = useState(false);
  const fav = p.favoritos.lecciones.includes(l.id);

  // Marca la lección como empezada y el programa como activo.
  useEffect(() => {
    actualizar((q) => {
      q.ultimaLeccion = l.id;
      if (!q.programas.includes(programa.id)) q.programas.push(programa.id);
      const s = (q.lecciones[l.id] ||= { inicio: hoy(), paso: 0, resp: {} }); s.t = Date.now();
    });
  }, [l.id]);
  const subir = (i) => setTimeout(() => refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  const responder = (i) => (r) => actualizar((q) => { q.lecciones[l.id].resp = { ...q.lecciones[l.id].resp, [i]: r }; });
  const seguir = () => { actualizar((q) => { q.lecciones[l.id].paso = paso + 1; }); subir(paso + 1); };
  const terminar = () => {
    const notas = l.bloques.map((b, i) => puntuar(b, resp[i])).filter((x) => x !== null);
    const ci = l.bloques.length - 1; const cons = resp[ci] === l.bloques[ci].ok;
    actualizar((q) => {
      const s = q.lecciones[l.id]; const primera = !s.fin;
      s.fin = s.fin || hoy(); s.consolida = cons; s.nota = notas.length ? notas.reduce((x, y) => x + y, 0) / notas.length : null; s.paso = l.bloques.length - 1;
      if (q.ultimaLeccion === l.id) q.ultimaLeccion = null;
      if (primera) {
        const d = (q.dias[hoy()] ||= diaVacio()); d.lecc = (d.lecc || 0) + 1;
        l.bloques.forEach((b, bi) => { if (b.t === 'conceptos') b.items.forEach((_, j) => anadir(q, 'concepto', `${l.id}#${bi}#${j}`, hoy())); });
        anadir(q, 'pregunta', l.id, hoy(), cons ? 3 : 1);
      }
    });
    setFin(true);
  };
  const reiniciar = () => { actualizar((q) => { q.lecciones[l.id] = { ...q.lecciones[l.id], paso: 0, resp: {}, t: Date.now() }; }); setFin(false); document.querySelector('.capa')?.scrollTo(0, 0); };

  const bloqueActual = l.bloques[paso];
  const puedeSeguir = respondido(bloqueActual, resp[paso]);
  const ultimo = paso === l.bloques.length - 1;
  const todas = leccionesDe(programa); const siguiente = todas[todas.findIndex((x) => x.id === l.id) + 1];
  const favConcepto = (k) => actualizar((q) => { const key = `${l.id}#${k}`; const f = q.favoritos.conceptos; const i = f.indexOf(key); i >= 0 ? f.splice(i, 1) : f.push(key); });

  if (fin) return <Fin l={l} programa={programa} siguiente={siguiente} resp={resp} reiniciar={reiniciar} />;
  return (
    <Capa titulo={programa.titulo} derecha={<button className={`icono-btn ${fav ? 'on' : ''}`} aria-label="Guardar lección" onClick={() => actualizar((q) => { const f = q.favoritos.lecciones; const i = f.indexOf(l.id); i >= 0 ? f.splice(i, 1) : f.push(l.id); })}><Icono n="marcador" t={19} /></button>}>
      <div className="lec-prog"><Barra v={(paso + (puedeSeguir ? 1 : 0)) / l.bloques.length} color={a.color} /></div>
      <div className="portada" style={{ '--c': a.color }}>
        <Simbolo n={l.visual} color={a.color} />
        <p className="mini" style={{ color: a.color, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', marginTop: 10 }}>{a.nombre} · {l.minutos} min</p>
        <h1>{l.titulo}</h1>
      </div>
      <div className="lector" style={{ '--c': a.color }}>
        {l.bloques.slice(0, paso + 1).map((b, i) => (
          <div key={i} ref={(el) => (refs.current[i] = el)} className="lector-b">
            <Bloque b={b} idx={i} resp={resp[i]} responder={responder(i)} color={a.color} favConcepto={favConcepto} esFavConcepto={(k) => p.favoritos.conceptos.includes(`${l.id}#${k}`)} />
          </div>
        ))}
      </div>
      <div className="lector-pie">
        {!puedeSeguir ? <p className="peq mut2 centro">Responde para continuar</p>
          : ultimo ? <button className="btn ancho" onClick={terminar}><Icono n="ok" t={18} grosor={2.4} />{st?.fin ? 'Volver a terminar' : 'Terminar lección'}</button>
          : <button className="btn ancho" onClick={seguir}>Seguir<Icono n="flecha" t={18} /></button>}
        <p className="mini mut2 centro" style={{ marginTop: 8 }}>{paso + 1} de {l.bloques.length} · tu avance se guarda solo</p>
      </div>
    </Capa>
  );
}

function Fin({ l, programa, siguiente, resp, reiniciar }) {
  const nav = useNav(); const a = area(programa.area);
  const ci = l.bloques.length - 1; const cons = resp[ci] === l.bloques[ci].ok;
  const conceptos = l.bloques.filter((b) => b.t === 'conceptos').flatMap((b) => b.items);
  const resumen = l.bloques.find((b) => b.t === 'resumen');
  const reto = l.bloques.find((b) => b.t === 'reto');
  return (
    <Capa titulo="Lección completada" alVolver={nav.atras}>
      <div className="fin-lec entrada" style={{ '--c': a.color }}>
        <div className="fin-anillo"><Icono n="ok" t={40} grosor={2.6} /></div>
        <h1 style={{ fontSize: 24, textAlign: 'center' }}>{l.titulo}</h1>
        <p className="centro mut peq">{cons ? 'Has acertado la pregunta final.' : 'La pregunta final se te resistió: volverá en el repaso de mañana.'}</p>
        {resumen && <div className="panel"><p className="b-etq">Lo que te llevas</p><ul className="lista-ok">{resumen.puntos.map((x, i) => <li key={i}><Icono n="ok" t={15} grosor={2.4} /><span><T>{x}</T></span></li>)}</ul></div>}
        {conceptos.length > 0 && <p className="peq mut centro">{conceptos.length} {conceptos.length === 1 ? 'concepto guardado' : 'conceptos guardados'} en tu biblioteca y en el repaso.</p>}
        {reto && <div className="panel" style={{ borderLeft: '3px solid var(--ambar)' }}><p className="b-etq" style={{ color: 'var(--ambar)' }}>Tu reto</p><strong>{reto.titulo}</strong><p className="peq mut" style={{ marginTop: 4 }}><T>{reto.texto}</T></p></div>}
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
