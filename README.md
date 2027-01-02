# Chess Opening

PWA móvil-first de entrenamiento determinista de aperturas, táctica y finales de ajedrez inspirada fielmente en **Lotus Chess**, con teoría profunda verificada por **Stockfish 19 NNUE WASM**, **12.000 puzzles reales de Lichess.org**, diagnóstico de partidas de **Lichess + Chess.com**, sincronización en la nube con **Firebase** y soporte **100% Offline**.

## Características principales

- **Curso completo de Visualización y Cálculo Mental (4 Capítulos · 8 Secciones · 24 Lecciones) + Gimnasio Infinito + Modo Coche**:
  - Basado en el método progresivo de 8 lecciones: color de casillas (paridad y `ACE-G`), diagonales del alfil, saltos y distancia del caballo, memoria de posición (*chunking*), seguimiento de secuencias como *diff*, contabilidad de material («cementerio») y patrones tácticos a ciegas (*LPDO*, alineaciones y *CCT*).
  - **10 ejercicios infinitos sin IA** (7 geométricos + 3 sobre tus 32 aperturas y 12.000 puzzles de Lichess) con botones gigantes, medallas Bronce/Plata/Oro y **Modo Coche manos libres** (Radio offline auto-avance + respuesta por micrófono en español + *Wake Lock*).
  - **5 modos de visibilidad gradual del tablero** (`Normal · Atenuado · Discos · Vacío · Ciego` + *Espiar*) integrados en Puzzles, Aperturas y Finales.
  - Narración por voz en español integrada en teoría, práctica y desafíos.
- **Curso completo y extendido de Fundamentos estilo Lotus Chess (10 Capítulos · 20 Secciones · 80 Lecciones)**:
  - 4 partes progresivas por sección (**Teoría 1 → Práctica 1 → Teoría 2 → Desafío**) con avance automático continuo y guardado inmediato tras cada parte.
  - **Teoría interactiva paso a paso** sobre el tablero con flechas, casillas resaltadas y narración en español (2 voces femeninas + 2 masculinas) + **prácticas guiadas deterministas** con explicación instantánea de por qué falla cada error.
- **32 Aperturas principales (17 Blancas + 15 Negras) · 216 líneas verificadas (5.642 semijugadas)**:
  - **Con Blancas (17)**: Italiana, Española (Ruy López), Sistema Londres, Gambito de Dama, Escocesa, Inglesa, Catalana, Vienesa, Gambito de Rey, Cuatro Caballos, Reti, Ataque Trompowsky, Apertura del Alfil, Bird, Sistema Colle, Larsen y Ataque de Rey Indio.
  - **Con Negras (15)**: Caro-Kann, Siciliana, Francesa, Eslava, India de Rey, Nimzoindia, Escandinava, Petrov (Rusa), Grünfeld, Pirc, Holandesa, Alekhine, Benoni Moderna, India de Dama y Defensa Moderna.
  - **Carrusel activo estilo Lotus**: muestra únicamente las aperturas añadidas o iniciadas por el usuario con tarjeta `+ Añadir aperturas` por color hacia un catálogo multi-selección.
- **Método Lotus Chess completo**:
  - Sistema de **posiciones únicas dominadas** y **6 rangos proporcionales** (*Inicial → Leyenda*).
  - Dominio basado en días distintos (`0/10 → 10/10`) con curva de olvido e información interactiva bajo demanda.
  - Flashcards dinámicas en **Mejora tu dominio** con animación e indicador de la última jugada del rival y **guardado automático a mitad de sesión**.
  - Modal de **Explicaciones** estático con 3 diapositivas visuales de **El plan** y modal de **Racha y Estadísticas** al pulsar la llama 🔥.
- **Pestaña `Mi juego` + Biblioteca local persistente (Lichess + Chess.com)**:
  - Vincula cuentas de **Lichess.org** y **Chess.com** simultáneamente con descarga incremental guardada en IndexedDB.
  - Diagnóstico separado (**Ambas | Lichess | Chess.com** y **Blancas / Negras**): mejores/peores aperturas y líneas, sistemas rivales, propuesta inicial priorizada con acceso directo al entrenador y petición de nuevas líneas vía Google Apps Script.
- **12.000 Puzzles reales de Lichess.org + Análisis Stockfish 19 NNUE**:
  - Barra vertical de evaluación (`EvalBar`) siempre visible en todos los motores de análisis.
- **Login Firebase + Sincronización Cloud Firestore + Modo Offline certificado**:
  - Proyecto Firebase `chess-opennings-app` con reglas estrictas por usuario ([firestore.rules](firestore.rules)), fusión bidireccional local-first sin pérdida de datos y panel de verificación de caché offline.

## Scripts

```bash
npm install
npm run dev            # Servidor de desarrollo
npm test               # Suite determinista Vitest (32 tests: teoría, Fundamentos, Peones, Visualización, 12k puzzles, Mi juego, sync)
npm run build          # Compilación estricta TypeScript + PWA lista para GitHub Pages
```
