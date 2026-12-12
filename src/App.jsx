import { useEffect, useMemo, useState } from 'react';
import { Cat } from './data/contexto.js';
import { actualizar, onFallo, useDatos } from './data/store.js';
import { useCatalogo } from './data/catalogo.js';
import { FIJADAS, N_VOCAB, prepararDia } from './data/diario.js';
import { hoy } from './lib/util.js';
import { Nav, useAviso } from './ui/base.jsx';
import { Icono } from './ui/iconos.jsx';
import { Inicio } from './features/inicio/Inicio.jsx';
import { Habitos } from './features/habitos/Habitos.jsx';
import { SesionCalculo } from './features/habitos/Calculo.jsx';
import { HistorialVocab, HistorialIngles, HistorialPreguntas } from './features/habitos/Historiales.jsx';
import { Aprender, AreaVista, ProgramaVista } from './features/aprender/Aprender.jsx';
import { Leccion } from './features/aprender/Leccion.jsx';
import { Practica, Simulacion } from './features/aprender/Practica.jsx';
import { CrearPrograma } from './features/aprender/Crear.jsx';
import { Biblioteca } from './features/biblioteca/Biblioteca.jsx';
import { Repaso } from './features/biblioteca/Repaso.jsx';
import { Evolucion, Informe } from './features/evolucion/Evolucion.jsx';
import { Ajustes } from './features/ajustes/Ajustes.jsx';


const TABS = [
  { id: 'inicio', n: 'Inicio', i: 'inicio', c: '#5f9bff' },
  { id: 'habitos', n: 'Hábitos', i: 'habitos', c: '#3fd9f0' },
  { id: 'aprender', n: 'Aprendizaje', i: 'aprender', c: '#9b8cff' },
  { id: 'evolucion', n: 'Evolución', i: 'evolucion', c: '#3fe0b0' },
];
const PANTALLAS = { calculo: SesionCalculo, historialVocab: HistorialVocab, historialIngles: HistorialIngles, historialPreguntas: HistorialPreguntas, area: AreaVista, programa: ProgramaVista, leccion: Leccion, practica: Practica, sim: Simulacion, crear: CrearPrograma, biblioteca: Biblioteca, repaso: Repaso, informe: Informe, ajustes: Ajustes };

export function App() {
  const s = useDatos();
  const cat = useCatalogo(s.gen);
  const avisar = useAviso();
  const [tab, setTab] = useState('inicio');
  const [habito, setHabito] = useState('vocab');
  const [pila, setPila] = useState([]);
  const [fecha, setFecha] = useState(hoy());

  useEffect(() => { onFallo(() => avisar('No se ha podido guardar. Revisa el espacio del móvil.', 'mal')); }, [avisar]);
  // Cambio de día con la app abierta.
  useEffect(() => { const id = setInterval(() => setFecha(hoy()), 30000); const v = () => setFecha(hoy()); document.addEventListener('visibilitychange', v); return () => { clearInterval(id); document.removeEventListener('visibilitychange', v); }; }, []);
  useEffect(() => {
    if (!s.listo || s.error) return;
    const rep = { vocab: cat.vocab, palabras: cat.palabras, frases: cat.frases, preguntas: cat.preguntas };
    const d = s.p.dias[fecha];
    if (!d?.vocab || !d?.en || !d?.q || d.vocab.length > N_VOCAB || (FIJADAS[fecha] && !d.fijado)) actualizar((p) => { prepararDia(p, fecha, rep); });
  }, [s.listo, fecha, cat]);
  useEffect(() => { document.body.dataset.tab = tab; }, [tab]);
  // El botón atrás del sistema cierra la pantalla de encima.
  useEffect(() => { const f = () => setPila((l) => l.slice(0, -1)); addEventListener('popstate', f); return () => removeEventListener('popstate', f); }, []);

  const nav = useMemo(() => ({
    abrir: (pant, params = {}) => { history.pushState({ p: pant }, ''); setPila((l) => [...l, { pant, params, k: Date.now() }]); },
    atras: () => history.back(),
    tab: (t, h) => { setPila([]); setTab(t); if (h) setHabito(h); scrollTo(0, 0); },
    habito, setHabito,
  }), [habito]);

  if (!s.listo) return <div className="fondo" />;
  if (s.error) return <div className="app"><div className="fondo" /><div className="vista"><div className="panel"><h3>No se pueden abrir los datos</h3><p className="mut peq" style={{ marginTop: 8 }}>El navegador no permite guardar datos (¿modo privado?). Ábrela en una ventana normal de Safari.</p></div></div></div>;

  const arriba = pila.at(-1);
  const Pant = arriba && PANTALLAS[arriba.pant];
  return (
    <Cat.Provider value={cat}>
      <Nav.Provider value={nav}>
        <div className="fondo" />
        <div className="app" aria-hidden={Boolean(Pant)} style={Pant ? { height: '100dvh', overflow: 'hidden' } : undefined}>
          {tab === 'inicio' && <Inicio fecha={fecha} />}
          {tab === 'habitos' && <Habitos fecha={fecha} />}
          {tab === 'aprender' && <Aprender />}
          {tab === 'evolucion' && <Evolucion fecha={fecha} />}
        </div>
        {!Pant && (
          <nav className="menu" aria-label="Apartados">
            {TABS.map((t) => (
              <button key={t.id} className={tab === t.id ? 'on' : ''} style={{ '--c': t.c }} onClick={() => nav.tab(t.id)} aria-current={tab === t.id ? 'page' : undefined}>
                <Icono n={t.i} t={23} />{t.n}
              </button>
            ))}
          </nav>
        )}
        {Pant && <Pant key={arriba.k} {...arriba.params} fecha={fecha} />}
      </Nav.Provider>
    </Cat.Provider>
  );
}
