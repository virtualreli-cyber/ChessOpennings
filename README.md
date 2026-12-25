# ChessOpennings

PWA móvil-first de entrenamiento determinista de aperturas, táctica y finales de ajedrez inspirada fielmente en **Lotus Chess**, con teoría profunda verificada por **Stockfish 19 NNUE WASM**, explicaciones narradas jugada a jugada (texto + síntesis de voz en español) y **12.000 puzzles reales de Lichess.org**.

## Características principales

- **6 Aperturas principales × 10 variantes profundas = 60 líneas (1.590 semijugadas verificadas por Stockfish 19)**:
  - **Con Blancas**:
    1. **Apertura Italiana** (`C50–C59`, 10 variantes: Giuoco Pianissimo, Giuoco Piano c3-d4, Dos Caballos Cg5, Polerio, Gambito Evans, Defensa Húngara, Fegatello, etc.)
    2. **Apertura Española / Ruy López** (`C60–C99`, 10 variantes: Defensa Berlín, Cambio, Morphy a6, Cerrada Chigorin, Breyer, Zaitsev, Abierta, Ataque Marshall, Schliemann, Steinitz Diferida)
    3. **Sistema Londres** (`D00–D02`, 10 variantes: Clásico d5/Cf6, contra ...c5, contra India de Rey, contra ...Af5, Jobava Londres, Variante ...Db6, etc.)
  - **Con Negras**:
    4. **Defensa Caro-Kann** (`B10–B19`, 10 variantes: Dos Caballos, Avance Short, Cambio, Panov-Botvinnik, Clásica Capablanca, Tartakower, Fantasía, Avance Tal, Ataque Indio de Rey, Variante Karpov Nd7)
    5. **Defensa Siciliana** (`B20–B99`, 10 variantes: Cerrada, Alapin c3, Rossolimo, Moscú, Dragón Acelerado, Dragón Yugoslavo, Clásica Richter-Rauzer, Taimanov, Sveshnikov, Najdorf 6.Ag5)
    6. **Defensa Francesa** (`C00–C19`, 10 variantes: Cambio, Avance 3.e5, Tarrasch 3.Cd2 c5, Tarrasch Cerrada Cf6, Clásica 3.Cc3 Cf6, Burn 4.Ag5 dxe4, Rubinstein, Steinitz 4.e5, MacCutcheon, Winawer 3...Ab4)
- **Método Lotus Chess completo**:
  - Entrenamiento por bloques incrementales (Guiado → Recuerdo Activo → Repaso obligatorio de *Error anterior* → Mini-test aleatorio de 4 contadores).
  - Dominio basado en días distintos (`0/10 → 10/10`) con decaimiento temporal cuando se deja de repasar.
  - Modal de **Explicaciones** estático con scroll interno en el texto y 3 diapositivas visuales de **El plan** (estructura central, plan blanco y plan negro con flechas).
- **12.000 Puzzles reales de Lichess.org**:
  - Mezclados por Elo adaptativo (600–2500+) o filtrados por 21 temáticas reales, sin spoilers del tema durante la resolución, movimiento inicial animado y retroceso limpio al instante tras un fallo.
- **Análisis Stockfish 19 NNUE + Vinculación de cuenta Lichess**:
  - Barra vertical de evaluación (`EvalBar`) visible siempre en todos los motores de análisis (Inspector azul, Tablero libre/Sparring, Revisión de partidas Lichess y Finales).

## Scripts

```bash
npm install
npm run dev            # Servidor de desarrollo
npm test               # Suite determinista Vitest (60 líneas, 12.000 puzzles, SRS, Stockfish parser)
npm run verify:theory  # Auditoría con Stockfish 19 NNUE
npm run build          # Compilación estricta TypeScript + PWA lista para GitHub Pages
```
