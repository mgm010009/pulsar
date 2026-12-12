// Iconos propios: trazo 1.7, esquinas redondeadas, misma familia en toda la app.
const P = {
  inicio: <><path d="M12 3.5 20 10v9.5a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1V10Z" /><circle cx="12" cy="10.5" r="1.3" fill="currentColor" stroke="none" /></>,
  habitos: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.2 2" /><path d="M12 1.8v1.5M22.2 12h-1.5" /></>,
  aprender: <><path d="M3 7.5 12 3l9 4.5-9 4.5Z" /><path d="M7 9.6V15c1.4 1.6 3 2.4 5 2.4s3.6-.8 5-2.4V9.6" /><path d="M21 7.5V13" /></>,
  evolucion: <><path d="M3.5 20.5h17" /><path d="M5 16.5 9.5 11l3.5 3 6-7.5" /><path d="M15.5 6.5H19v3.5" /></>,
  atras: <path d="M15 5 8 12l7 7" />,
  cerrar: <path d="M6 6l12 12M18 6 6 18" />,
  mas: <path d="M12 5v14M5 12h14" />,
  ok: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  flecha: <path d="M5 12h14m-5-5 5 5-5 5" />,
  derecha: <path d="m9 5 7 7-7 7" />,
  cambiar: <><path d="M4 9a8 8 0 0 1 14-3.5L20 8" /><path d="M20 3.5V8h-4.5" /><path d="M20 15a8 8 0 0 1-14 3.5L4 16" /><path d="M4 20.5V16h4.5" /></>,
  estrella: <path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.8Z" />,
  marcador: <path d="M6.5 3.5h11v17L12 16.5l-5.5 4Z" />,
  libro: <><path d="M4 5.5A2 2 0 0 1 6 3.5h13v15H6a2 2 0 0 0-2 2Z" /><path d="M4 20.5a2 2 0 0 1 2-2h13v2" /><path d="M9 8h6" /></>,
  repaso: <><path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5" /><path d="M4 4v4h4" /><path d="M12 8.5V12l2.5 1.5" /></>,
  buscar: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.3-4.3" /></>,
  ajustes: <><circle cx="12" cy="12" r="3" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" /></>,
  chispa: <path d="M12 2.5 14 9l6.5 2-6.5 2-2 6.5-2-6.5L3.5 11 10 9Z" />,
  ia: <><path d="M12 3.5 13.6 8 18 9.6 13.6 11.2 12 15.7l-1.6-4.5L6 9.6 10.4 8Z" /><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z" /></>,
  palabra: <><path d="M4 19 9 5h1l5 14" /><path d="M6 14h7" /><path d="M16.5 10.5c.6-.6 1.4-1 2.3-1 1.5 0 2.2.9 2.2 2.3V19" /><path d="M21 15c-3 0-4.5.6-4.5 2.1 0 1 .8 1.9 2 1.9 1.4 0 2.5-1 2.5-2.6" /></>,
  globo: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5Z" /></>,
  calculo: <><rect x="4.5" y="3" width="15" height="18" rx="3" /><path d="M8 7.5h8" /><path d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" strokeWidth="2.4" /></>,
  pregunta: <><circle cx="12" cy="12" r="8.5" /><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.8" /><path d="M12 17h.01" strokeWidth="2.4" /></>,
  practica: <><path d="M5 18.5c0-3.3 3.1-6 7-6s7 2.7 7 6" /><circle cx="12" cy="7.5" r="3.5" /><path d="M19.5 4.5c1.2.8 2 2.1 2 3.5M4.5 4.5C3.3 5.3 2.5 6.6 2.5 8" /></>,
  fuego: <path d="M12 21c-3.9 0-6.5-2.6-6.5-6.1 0-3.2 2.3-5 3.4-7.4.4 1.5 1.2 2.4 2.1 2.9C11 6.8 12.4 4.3 15 3c-.5 2.6.4 4.4 1.6 6 1.1 1.5 1.9 3 1.9 5.2C18.5 18.1 15.9 21 12 21Z" />,
  reloj: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  ojo: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.8" /></>,
  borrar: <><path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13" /></>,
  bajar: <><path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5" /><path d="M5 19.5h14" /></>,
  subir: <><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5" /><path d="M5 19.5h14" /></>,
  candado: <><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></>,
  jugar: <path d="M8 5.5v13l10-6.5Z" />,
  editar: <><path d="M4 20h4L19 9l-4-4L4 16Z" /><path d="m13.5 6.5 4 4" /></>,
  diana: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" fill="currentColor" /></>,
  nota: <><path d="M5.5 3.5h9l4 4v13h-13Z" /><path d="M14.5 3.5v4h4M9 12h6M9 16h4" /></>,
  escudo: <><path d="M12 3 19 6v5.5c0 4.4-2.9 7.7-7 9.5-4.1-1.8-7-5.1-7-9.5V6Z" /><path d="m9 12 2 2 4-4" /></>,
  balanza: <><path d="M12 4v16M8 20h8M5 7h14" /><path d="M5 7 2.5 13h5ZM19 7l-2.5 6h5Z" /></>,
  voz: <><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /></>,
  enlace: <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>,
};

export function Icono({ n, t = 22, grosor = 1.7, className, style }) {
  return (
    <svg width={t} height={t} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden="true">
      {P[n] || P.chispa}
    </svg>
  );
}
