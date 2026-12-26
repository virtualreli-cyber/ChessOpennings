# ChessOpennings

PWA móvil-first de entrenamiento determinista de aperturas, táctica y finales de ajedrez inspirada fielmente en **Lotus Chess**, con teoría profunda verificada por **Stockfish 19 NNUE WASM**, **12.000 puzzles reales de Lichess.org**, diagnóstico de partidas de **Lichess + Chess.com**, sincronización en la nube con **Firebase** y soporte **100% Offline**.

## Características principales

- **Curso completo de Fundamentos estilo Lotus Chess (10 Capítulos · 20 Secciones · 41 Lecciones)**:
  - Recorrido progresivo desde el movimiento básico de piezas hasta maestría estratégica (reglas especiales, mates básicos, motivos tácticos, principios de apertura, cambios, estructuras de peones, debilidades, seguridad del rey, coronación/subpromoción, planificación y técnica de finales).
  - **Teoría interactiva paso a paso** sobre el tablero con flechas, casillas resaltadas y narración en español + **prácticas guiadas deterministas** con explicación instantánea de por qué falla cada error y progreso sincronizado en IndexedDB y Cloud Firestore.
- **6 Aperturas principales × 10 variantes profundas = 60 líneas (1.590 semijugadas verificadas con Stockfish 19)**:
  - **Con Blancas**: Apertura Italiana (`C50–C59`), Apertura Española / Ruy López (`C60–C99`), Sistema Londres (`D00–D02`).
  - **Con Negras**: Defensa Caro-Kann (`B10–B19`), Defensa Siciliana (`B20–B99`), Defensa Francesa (`C00–C19`).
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
npm test               # Suite determinista Vitest (15 tests: teoría, Fundamentos, 12k puzzles, Mi juego, sync)
npm run build          # Compilación estricta TypeScript + PWA lista para GitHub Pages
```
