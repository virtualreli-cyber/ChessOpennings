# ChessOpennings

PWA de entrenamiento determinista de aperturas y finales de ajedrez inspirada en **Lotus Chess**, con teoría profunda hasta el final de la teoría moderna, explicaciones narradas jugada a jugada (texto + voz en español) y motor local **Stockfish 19 NNUE WASM**.

## Características principales

- **Método Lotus Chess (Chunking + Active Recall + Repetición Espaciada SM-2)**:
  - Aprendizaje incremental por bloques hasta la última posición de teoría conocida + reto de línea completa.
  - Transición automática de **Aprendizaje Guiado** (flecha verde) a **Recuerdo Activo** (sin pistas).
  - Registro persistente en IndexedDB (`Dexie`) de dominio, racha diaria, rangos (*Iniciado → Leyenda*) y cola de **Puntos Débiles**.
- **Explicaciones narradas completas (Blancas y Negras)**:
  - **Cada semijugada de ambos colores** incluye *Narración*, *Sentido*, *Amenaza* e *Intención* + síntesis de voz opcional en español (`SpeechSynthesis`).
  - **Briefing estratégico** por variante con *Estructura de peones*, *Planes estratégicos de las Blancas*, *Planes estratégicos de las Negras* y *Transición al medio juego*.
- **MVP Inicial — Defensa Caro-Kann (`1.e4 c6`, 7 líneas · 212 semijugadas)**:
  1. Variante del Avance — Sistema Short (`B12`, 15 jugadas)
  2. Variante del Avance — Ataque Tal (`B12`, 15 jugadas)
  3. Variante Clásica — Línea Principal Capablanca (`B19`, 16 jugadas)
  4. Variante Tartakower / Korchnoi (`B15`, 15 jugadas)
  5. Ataque Panov-Botvinnik — Línea Principal (`B14`, 15 jugadas)
  6. Variante de los Dos Caballos (`B11`, 15 jugadas)
  7. Variante Fantasía (`B12`, 15 jugadas)
- **Finales técnicos contra Stockfish 19**: 3 finales verificados (*Caballo dominante vs. Alfil malo*, *Oposición y Casillas Clave* y *Posición de Lucena*).
- **Rigor absoluto**:
  - Reglas 100% deterministas con `chess.js` y `Chessground`.
  - Análisis en vivo e inspector **Stockfish 19 NNUE** (MultiPV 3) integrado desde cualquier posición del entrenamiento.

## Scripts

```bash
npm install
npm run dev            # Servidor de desarrollo
npm test               # Suite determinista Vitest (legalidad, narración, SRS, parser UCI)
npm run verify:theory  # Auditoría real de las 7 líneas Caro-Kann con Stockfish 19 NNUE
npm run build          # Compilación estricta TypeScript + PWA lista para GitHub Pages
```
