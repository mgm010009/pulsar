import { useRef, useState } from 'react';
import { actualizar, exportar, guardarContenido, importar, useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { quedanPalabras } from '../../data/diario.js';
import { MODELOS_IA } from '../../ia/cliente.js';
import { ampliarVocabulario } from '../../ia/tareas.js';
import { hoy, uid } from '../../lib/util.js';
import { Capa, useAviso } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';

export function Ajustes() {
  const { p, gen } = useDatos(); const cat = useCat(); const avisar = useAviso();
  const [clave, setClave] = useState(''); const [ampliando, setAmpliando] = useState(false);
  const archivo = useRef();
  const a = p.ajustes;
  const quedan = quedanPalabras(cat.vocab, p);
  const ampliar = async () => {
    setAmpliando(true);
    try { const l = await ampliarVocabulario(cat, 40); if (!l.length) throw new Error('La IA no ha propuesto palabras nuevas válidas. Vuelve a intentarlo.'); await guardarContenido([{ id: `vocab-${uid()}`, clase: 'vocab', fecha: hoy(), items: l }]); avisar(`${l.length} palabras nuevas añadidas al repertorio`); }
    catch (e) { avisar(e.message, 'mal'); } finally { setAmpliando(false); }
  };
  const descargar = () => {
    const b = new Blob([exportar()], { type: 'application/json' }); const u = URL.createObjectURL(b);
    const el = document.createElement('a'); el.href = u; el.download = `pulsar-copia-${hoy()}.json`; el.click(); setTimeout(() => URL.revokeObjectURL(u), 2000);
    actualizar((q) => { q.ajustes.ultimaCopia = hoy(); });
  };
  const cargar = async (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    if (!confirm('Esto sustituye tu progreso actual por el de la copia. ¿Seguir?')) return;
    try { await importar(await f.text()); avisar('Copia restaurada'); } catch (err) { avisar(err.message || 'No se ha podido leer la copia', 'mal'); }
    e.target.value = '';
  };
  return (
    <Capa titulo="Ajustes">
      <section className="panel">
        <label className="etq" htmlFor="nom" style={{ marginTop: 0 }}>Cómo quieres que te salude</label>
        <input id="nom" className="campo" value={a.nombre} placeholder="Tu nombre (opcional)" onChange={(e) => actualizar((q) => { q.ajustes.nombre = e.target.value.slice(0, 30); })} />
      </section>

      <div className="titulo-sec"><h2>Inteligencia artificial</h2></div>
      <section className="panel">
        <div className="fila"><Icono n="ia" t={22} style={{ color: a.iaClave ? 'var(--ok)' : 'var(--texto3)' }} /><strong>{a.iaClave ? 'IA activada' : 'IA desactivada'}</strong></div>
        <p className="peq mut" style={{ marginTop: 8 }}>Sirve para escribir las lecciones «por generar», crear programas sobre cualquier tema, nuevas simulaciones, ampliar el vocabulario y relacionar conceptos. Lo que genera se guarda y no se vuelve a pedir. Usa tu propia clave de la API de Anthropic (pago por uso, en console.anthropic.com). La clave solo se guarda en este dispositivo y no entra en las copias de seguridad.</p>
        {a.iaClave ? (
          <>
            <label className="etq">Modelo</label>
            <div className="pila">{Object.entries(MODELOS_IA).map(([k, m]) => <button key={k} className={`ficha entre ${a.iaModelo === k ? 'sel' : ''}`} onClick={() => actualizar((q) => { q.ajustes.iaModelo = k; })}><span style={{ textAlign: 'left' }}><strong className="peq">{m.nombre}</strong><span className="mini mut" style={{ display: 'block' }}>{m.nota}</span></span>{a.iaModelo === k && <Icono n="ok" t={18} style={{ color: 'var(--ok)' }} />}</button>)}</div>
            <button className="btn-sec" style={{ marginTop: 12, color: 'var(--mal)' }} onClick={() => actualizar((q) => { q.ajustes.iaClave = ''; })}>Quitar la clave</button>
          </>
        ) : (
          <>
            <label className="etq" htmlFor="cl">Clave de la API</label>
            <input id="cl" className="campo" type="password" autoComplete="off" value={clave} onChange={(e) => setClave(e.target.value.trim())} placeholder="sk-ant-…" />
            <button className="btn ancho" style={{ marginTop: 10 }} disabled={clave.length < 20} onClick={() => { actualizar((q) => { q.ajustes.iaClave = clave; }); setClave(''); avisar('IA activada'); }}>Guardar clave</button>
          </>
        )}
      </section>

      <div className="titulo-sec"><h2>Repertorio</h2></div>
      <section className="panel">
        <div className="entre peq"><span className="mut">Palabras y expresiones</span><b className="num">{cat.vocab.length}{cat.vocabIA ? ` (${cat.vocabIA} con IA)` : ''}</b></div>
        <div className="entre peq" style={{ marginTop: 6 }}><span className="mut">Nuevas que quedan por salir</span><b className="num">{quedan} · {Math.floor(quedan / 5)} días</b></div>
        <div className="entre peq" style={{ marginTop: 6 }}><span className="mut">Inglés (palabras / frases)</span><b className="num">{cat.palabras.length} / {cat.frases.length}</b></div>
        <div className="entre peq" style={{ marginTop: 6 }}><span className="mut">Preguntas del día</span><b className="num">{cat.preguntas.length}</b></div>
        <div className="entre peq" style={{ marginTop: 6 }}><span className="mut">Lecciones escritas</span><b className="num">{[...cat.lecciones.values()].filter((x) => x.leccion.bloques).length} de {cat.lecciones.size}</b></div>
        {a.iaClave && <button className="btn-sec" style={{ marginTop: 12, width: '100%' }} onClick={ampliar} disabled={ampliando}>{ampliando ? <><span className="cargando" />Ampliando…</> : <><Icono n="ia" t={17} />Añadir 40 palabras nuevas con IA</>}</button>}
      </section>

      <div className="titulo-sec"><h2>Tus datos</h2></div>
      <section className="panel">
        <p className="peq mut">Todo se guarda en este dispositivo, sin cuentas ni servidores. Para pasarlo a otro móvil o protegerlo, descarga una copia y restáurala allí. {a.ultimaCopia ? `Última copia: ${a.ultimaCopia}.` : 'Aún no has hecho ninguna copia.'}</p>
        <div className="fila" style={{ marginTop: 12 }}>
          <button className="btn-sec crece" onClick={descargar}><Icono n="bajar" t={17} />Descargar copia</button>
          <button className="btn-sec crece" onClick={() => archivo.current.click()}><Icono n="subir" t={17} />Restaurar</button>
          <input ref={archivo} type="file" accept="application/json,.json" hidden onChange={cargar} />
        </div>
        <p className="mini mut2" style={{ marginTop: 10 }}>La sincronización automática entre dispositivos necesitaría un servidor con cuentas (por ejemplo, Supabase) y no está activada.</p>
      </section>
      <p className="mini mut2 centro" style={{ marginTop: 20 }}>Púlsar {__VERSION__}</p>
    </Capa>
  );
}
