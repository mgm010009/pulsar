import { createContext, useContext } from 'react';
// Catálogo de contenido (incluido + generado) disponible en toda la app.
export const Cat = createContext(null);
export const useCat = () => useContext(Cat);
