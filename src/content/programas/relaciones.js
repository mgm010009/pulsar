export default {
  id: 'relaciones',
  area: 'psicologia',
  titulo: 'Relaciones, personalidad y conducta en grupo',
  descripcion: 'Qué dice la psicología sobre cómo nos vinculamos, qué es de verdad la personalidad y por qué nos comportamos distinto cuando estamos en grupo.',
  nivel: 2,
  modulos: [
    {
      titulo: 'Personalidad y vínculos',
      lecciones: [
        { id: 'relaciones-1', titulo: 'Qué es la personalidad y qué se sabe de verdad', objetivo: 'Entender el modelo de los cinco grandes rasgos, cuánto cambia la personalidad a lo largo de la vida y por qué tests como el MBTI tienen poco respaldo.' },
        { id: 'relaciones-2', titulo: 'Apego adulto: cómo te vinculas', objetivo: 'Conocer la teoría del apego aplicada a adultos, qué está bien respaldado y qué se exagera en divulgación, y cómo detectar patrones propios de ansiedad o evitación en las relaciones.' },
        { id: 'relaciones-3', titulo: 'Qué sostiene una relación a largo plazo', objetivo: 'Aprender qué conductas se asocian con relaciones estables (respuesta a los intentos de conexión, gestión del conflicto, reparación) y distinguir hallazgos sólidos de cifras divulgativas dudosas.' },
      ],
    },
    {
      titulo: 'Conducta en grupo',
      lecciones: [
        { id: 'relaciones-4', titulo: 'Obediencia y autoridad', objetivo: 'Comprender los experimentos de Milgram, sus críticas y réplicas, y qué factores hacen más fácil decir que no a una autoridad.' },
        { id: 'relaciones-5', titulo: 'Por qué nadie ayuda cuando todos miran', objetivo: 'Entender la difusión de la responsabilidad y el efecto espectador, con sus matices actuales, y saber qué hacer para pedir o prestar ayuda de forma eficaz.' },
        { id: 'relaciones-6', titulo: 'Nosotros y ellos: identidad de grupo y prejuicio', objetivo: 'Conocer cómo la pertenencia a un grupo genera favoritismo hacia dentro y sesgo hacia fuera, qué reduce el prejuicio según la evidencia (como el contacto en buenas condiciones) y cómo aplicarlo.' },
      ],
    },
  ],
};
