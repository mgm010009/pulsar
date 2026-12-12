import { actualizar, borrarContenido, useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { esCompleta, estadoPrograma, leccionesDe, minutosLeccion, pantallas } from '../../data/catalogo.js';
import { programasActivos, siguienteLeccion, simsRecomendadas } from '../../data/recomendar.js';
import { pendientes } from '../../data/repaso.js';
import { AREAS, ORDEN_AREAS, area } from '../../content/areas.js';
import { hoy } from '../../lib/util.js';
import { Barra, Capa, useAviso, useNav, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';
import { Simbolo } from './visuales.jsx';
import { hayIA } from '../../ia/cliente.js';

export function TarjetaContinuar({ sig, compacta }) {
  const nav = useNav(); const { p } = useDatos();
  if (!sig) return null;
  const a = area(sig.programa.area); const est = estadoPrograma(sig.programa, p); const enCurso = p.lecciones[sig.leccion.id];
  const total = sig.leccion.bloques ? pantallas(sig.leccion).length : 1;
  const etiqueta = { continuar: 'Continuar lección', siguiente: 'Siguiente lección', generar: 'Siguiente lección (con IA)', empezar: 'Empieza por aquí' }[sig.motivo];
  return (
    <button className="hero continuar" style={{ '--acento': a.color, '--acento2': a.color }} onClick={() => nav.abrir('leccion', { id: sig.leccion.id })}>
      <div className="continuar-vis"><Simbolo n={sig.leccion.visual || a.simbolo} color={a.color} /></div>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <p className="mini" style={{ color: a.color, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase' }}>{etiqueta}</p>
        <h3 style={{ fontSize: compacta ? 19 : 22, marginTop: 6, lineHeight: 1.2, maxWidth: '78%' }}>{sig.leccion.titulo}</h3>
        <p className="peq mut" style={{ marginTop: 6 }}>{sig.programa.titulo} · {sig.leccion.bloques ? `≈${minutosLeccion(sig.leccion)} min` : 'por generar'}</p>
        <div style={{ marginTop: 14, maxWidth: 220 }}><Barra v={enCurso && !enCurso.fin ? enCurso.paso / total : est.hechas / Math.max(1, est.total)} color={a.color} /></div>
        <p className="mini mut2" style={{ marginTop: 6 }}>{enCurso && !enCurso.fin ? `Vas por la pantalla ${enCurso.paso + 1} de ${total}` : `${est.hechas} de ${est.total} lecciones del programa`}</p>
      </div>
      <span className="continuar-flecha"><Icono n="flecha" t={20} /></span>
    </button>
  );
}

export function Aprender() {
  const { p } = useDatos(); const cat = useCat(); const nav = useNav();
  const sig = siguienteLeccion(p, cat);
  const activos = programasActivos(p, cat);
  const pend = pendientes(p, hoy()).length;
  const sims = simsRecomendadas(p, cat);
  const propios = cat.programas.filter((x) => !AREAS[x.area]);
  return (
    <div className="vista">
      <header className="cab">
        <div><div className="sup">Programas y práctica</div><h1>Aprendizaje</h1></div>
        <div className="cab-acc">
          <button className="icono-btn" aria-label="Biblioteca" onClick={() => nav.abrir('biblioteca')}><Icono n="libro" t={20} /></button>
          <button className="icono-btn" aria-label="Crear programa" onClick={() => nav.abrir('crear')}><Icono n="mas" t={20} /></button>
        </div>
      </header>
      <div className="entrada pila">
        <TarjetaContinuar sig={sig} />
        <div className="duo">
          <button className="practica-banner" onClick={() => nav.abrir('practica')}>
            <div className="escena-mini" aria-hidden="true"><span className="burbuja a" /><span className="burbuja b" /><span className="burbuja c" /></div>
            <p className="mini" style={{ color: '#7ff0ff', fontWeight: 700, letterSpacing: '.12em' }}>PONER EN PRÁCTICA</p>
            <p style={{ fontFamily: 'var(--f-tit)', fontWeight: 650, marginTop: 4, lineHeight: 1.25 }}>{sims.filter((s) => !s.hecha).length} situaciones por jugar</p>
          </button>
          <button className="repaso-banner" onClick={() => nav.abrir('repaso')}>
            <Icono n="repaso" t={24} />
            <p className="num" style={{ fontSize: 28, fontWeight: 700, lineHeight: 1, marginTop: 8 }}>{pend}</p>
            <p className="peq mut">{pend === 1 ? 'repaso pendiente' : 'repasos pendientes'}</p>
          </button>
        </div>
      </div>

      {activos.length > 0 && <>
        <div className="titulo-sec"><h2>Mis programas</h2></div>
        <div className="carrusel">
          {activos.map((prog) => { const e = estadoPrograma(prog, p); const a = area(prog.area); return (
            <button key={prog.id} className="prog-mini" style={{ '--c': a.color }} onClick={() => nav.abrir('programa', { id: prog.id })}>
              <span className="mini" style={{ color: a.color, fontWeight: 700 }}>{a.corto}</span>
              <strong>{prog.titulo}</strong>
              <span style={{ marginTop: 'auto' }}><Barra v={e.hechas / Math.max(1, e.total)} color={a.color} /><span className="mini mut2" style={{ display: 'block', marginTop: 5 }}>{e.terminado ? 'Completado' : `${e.hechas}/${e.total} lecciones`}</span></span>
            </button>
          ); })}
        </div>
      </>}

      <div className="titulo-sec"><h2>Áreas</h2></div>
      <div className="areas">
        {ORDEN_AREAS.map((k) => { const a = AREAS[k]; const progs = cat.programas.filter((x) => x.area === k); const hechas = progs.flatMap(leccionesDe).filter((l) => p.lecciones[l.id]?.fin).length; return (
          <button key={k} className="area-tile" style={{ '--c': a.color }} onClick={() => nav.abrir('area', { id: k })}>
            <Simbolo n={a.simbolo} color={a.color} peq />
            <strong>{a.nombre}</strong>
            <span className="mini mut2">{progs.length} programas{hechas ? ` · ${hechas} hechas` : ''}</span>
          </button>
        ); })}
      </div>

      <div className="titulo-sec"><h2>Temas propios</h2><button onClick={() => nav.abrir('crear')}>Añadir</button></div>
      {propios.length ? <div className="pila">{propios.map((x) => <FilaPrograma key={x.id} prog={x} />)}</div> : (
        <button className="panel crear-tema" onClick={() => nav.abrir('crear')}>
          <Icono n="ia" t={26} style={{ color: 'var(--acento2)' }} />
          <span style={{ textAlign: 'left' }}><strong style={{ display: 'block' }}>Aprende lo que quieras</strong><span className="peq mut">Escribe un tema («quiero aprender a detectar manipulaciones») y la IA te propone un programa que puedes editar.</span></span>
        </button>
      )}
    </div>
  );
}

export function FilaPrograma({ prog }) {
  const nav = useNav(); const { p } = useDatos(); const e = estadoPrograma(prog, p); const a = area(prog.area);
  const completas = leccionesDe(prog).filter(esCompleta).length;
  return (
    <button className="fila-prog" style={{ '--c': a.color }} onClick={() => nav.abrir('programa', { id: prog.id })}>
      <span className="fila-prog-barra" />
      <span className="crece" style={{ textAlign: 'left' }}>
        <span className="mini" style={{ color: a.color, fontWeight: 700 }}>{['', 'Inicial', 'Intermedio', 'Avanzado'][prog.nivel]} · {e.total} lecciones{completas < e.total ? ` · ${completas ? `${completas} listas, ` : ''}${e.total - completas} por generar` : ''}</span>
        <strong style={{ display: 'block', fontFamily: 'var(--f-tit)', margin: '3px 0' }}>{prog.titulo}</strong>
        <span className="peq mut" style={{ display: 'block' }}>{prog.descripcion}</span>
        {e.empezado && <span style={{ display: 'block', marginTop: 10 }}><Barra v={e.hechas / e.total} color={a.color} /></span>}
      </span>
      <Icono n="derecha" t={18} style={{ color: 'var(--texto3)', flex: 'none' }} />
    </button>
  );
}

export function AreaVista({ id }) {
  const cat = useCat(); const a = area(id);
  const progs = cat.programas.filter((x) => x.area === id).sort((x, y) => x.nivel - y.nivel || (esCompleta(leccionesDe(y)[0]) ? 1 : 0) - (esCompleta(leccionesDe(x)[0]) ? 1 : 0));
  return (
    <Capa titulo={a.nombre}>
      <div className="area-cab" style={{ '--c': a.color }}>
        <Simbolo n={a.simbolo} color={a.color} />
        <div><h2 style={{ fontSize: 22 }}>{a.largo}</h2><p className="peq mut" style={{ marginTop: 6 }}>{progs.length} programas. Los marcados «por generar» se escriben con IA cuando los abres.</p></div>
      </div>
      <div className="pila entrada" style={{ marginTop: 16 }}>{progs.map((x) => <FilaPrograma key={x.id} prog={x} />)}</div>
    </Capa>
  );
}

export function ProgramaVista({ id }) {
  const { p } = useDatos(); const cat = useCat(); const nav = useNav(); const avisar = useAviso();
  const prog = cat.programaPor.get(id);
  if (!prog) return <Capa titulo="Programa"><Vacio titulo="Este programa ya no existe" /></Capa>;
  const a = area(prog.area); const e = estadoPrograma(prog, p); const activo = p.programas.includes(prog.id);
  const ia = hayIA();
  let n = 0;
  return (
    <Capa titulo={a.corto} derecha={<button className={`icono-btn ${activo ? 'on' : ''}`} aria-label={activo ? 'Quitar de mis programas' : 'Añadir a mis programas'} onClick={() => { actualizar((q) => { q.programas = activo ? q.programas.filter((x) => x !== prog.id) : [...q.programas, prog.id]; }); avisar(activo ? 'Quitado de tus programas' : 'Añadido a tus programas'); }}><Icono n="marcador" t={19} /></button>}>
      <div className="prog-cab" style={{ '--c': a.color }}>
        <span className="chip" style={{ color: a.color, borderColor: `${a.color}55` }}>{a.nombre} · {['', 'Inicial', 'Intermedio', 'Avanzado'][prog.nivel]}{prog.ia ? ' · creado con IA' : ''}</span>
        <h1 style={{ fontSize: 26, marginTop: 10, lineHeight: 1.15 }}>{prog.titulo}</h1>
        <p className="mut" style={{ marginTop: 8 }}>{prog.descripcion}</p>
        <div className="fila" style={{ marginTop: 14 }}><div className="crece"><Barra v={e.hechas / Math.max(1, e.total)} color={a.color} /></div><span className="peq num">{e.hechas}/{e.total}</span></div>
      </div>
      {prog.modulos.map((m, mi) => (
        <section key={mi} style={{ marginTop: 22 }}>
          <p className="mini mut2" style={{ textTransform: 'uppercase', letterSpacing: '.12em', marginBottom: 8 }}>Módulo {mi + 1}</p>
          <h3 style={{ fontSize: 17, marginBottom: 10 }}>{m.titulo}</h3>
          <div className="ruta">
            {m.lecciones.map((l) => { n++; const st = p.lecciones[l.id]; const lista = esCompleta(l); return (
              <button key={l.id} className={`ruta-paso ${st?.fin ? 'hecha' : st ? 'curso' : ''} ${lista ? '' : 'esbozo'}`} style={{ '--c': a.color }} onClick={() => nav.abrir('leccion', { id: l.id })}>
                <span className="ruta-n num">{st?.fin ? <Icono n="ok" t={16} grosor={2.6} /> : n}</span>
                <span className="crece" style={{ textAlign: 'left' }}>
                  <strong style={{ display: 'block', fontWeight: 600 }}>{l.titulo}</strong>
                  <span className="mini mut2">{lista ? `≈${minutosLeccion(l)} min${st && !st.fin ? ' · en curso' : ''}${st?.fin && st.consolida === false ? ' · conviene repasar' : ''}` : ia ? 'Por generar con IA · toca para crearla' : 'Por generar · necesita la IA activada'}</span>
                </span>
                {!lista && <Icono n="ia" t={18} style={{ color: 'var(--texto3)' }} />}
              </button>
            ); })}
          </div>
        </section>
      ))}
      {prog.ia && <BorrarPrograma prog={prog} />}
    </Capa>
  );
}

function BorrarPrograma({ prog }) {
  const nav = useNav(); const avisar = useAviso();
  const borrar = async () => {
    if (!confirm(`¿Borrar el programa «${prog.titulo}»? Las lecciones que hayas completado seguirán contando en tu evolución.`)) return;
    
    await borrarContenido({ id: prog.id, clase: 'programa' });
    actualizar((q) => { q.programas = q.programas.filter((x) => x !== prog.id); });
    avisar('Programa borrado'); nav.atras();
  };
  return <button className="btn-sec" style={{ marginTop: 28, width: '100%', color: 'var(--mal)', borderColor: 'rgba(255,107,125,.3)' }} onClick={borrar}><Icono n="borrar" t={18} />Borrar este programa</button>;
}
