# Análisis profundo de DarkSquares: Teoría, Metodología e Ideas para la Visualización y el Cálculo Mental en Ajedrez

> **Documento de investigación y referencia técnica** elaborado a partir de fuentes primarias de **DarkSquares** (`darksquares.net`, ficha de Google Play `com.indiefoundry.darksquares`, App Store `id6758460463`, sus 8 lecciones del método, guías teóricas, comparativas y artículos técnicos de su blog oficial, además del análisis del catálogo de ejercicios y mecánicas públicas de su cliente web).
>
> **Fecha de análisis:** 1 de enero de 2027 · **Ubicación:** `docs/darksquares-visualizacion-calculo.md`

---

## Tabla de contenidos

1. [Ficha técnica y filosofía de DarkSquares](#1-ficha-técnica-y-filosofía-de-darksquares)
2. [Fundamentos científicos y neurocognitivos](#2-fundamentos-científicos-y-neurocognitivos)
   - [2.1 Desmontando mitos: no es memoria fotográfica ni requiere talento innato](#21-desmontando-mitos-no-es-memoria-fotográfica-ni-requiere-talento-innato)
   - [2.2 Qué ocurre realmente en el cerebro experto](#22-qué-ocurre-realmente-en-el-cerebro-experto)
   - [2.3 Afantasía e imaginería mental](#23-afantasía-e-imaginería-mental)
   - [2.4 Los 8 métodos de memoria respaldados por la ciencia cognitiva](#24-los-8-métodos-de-memoria-respaldados-por-la-ciencia-cognitiva)
   - [2.5 ¿Es peligroso el ajedrez a ciegas?](#25-es-peligroso-el-ajedrez-a-ciegas)
   - [2.6 Bibliografía científica citada por DarkSquares](#26-bibliografía-científica-citada-por-darksquares)
3. [El Método DarkSquares: las 8 lecciones y sus reglas exactas](#3-el-método-darksquares-las-8-lecciones-y-sus-reglas-exactas)
   - [Lección 1 · Color de las casillas (en menos de 1 segundo)](#lección-1--color-de-las-casillas-en-menos-de-1-segundo)
   - [Lección 2 · Diagonales del alfil](#lección-2--diagonales-del-alfil)
   - [Lección 3 · Movimientos del caballo](#lección-3--movimientos-del-caballo)
   - [Lección 4 · Distancia del caballo](#lección-4--distancia-del-caballo)
   - [Lección 5 · Memoria de posición (chunking y reconstrucción)](#lección-5--memoria-de-posición-chunking-y-reconstrucción)
   - [Lección 6 · Seguimiento de secuencias de jugadas](#lección-6--seguimiento-de-secuencias-de-jugadas)
   - [Lección 7 · Contabilidad de material (el «cementerio»)](#lección-7--contabilidad-de-material-el-cementerio)
   - [Lección 8 · Patrones tácticos a ciegas](#lección-8--patrones-tácticos-a-ciegas)
4. [Teoría de cálculo mental, simplificación y conceptualización](#4-teoría-de-cálculo-mental-simplificación-y-conceptualización)
   - [4.1 Sistema de cálculo en 5 pasos](#41-sistema-de-cálculo-en-5-pasos)
   - [4.2 Simplificar el cálculo bajo presión (marco de 3 fases)](#42-simplificar-el-cálculo-bajo-presión-marco-de-3-fases)
   - [4.3 Modelo de conceptualización y estructuras de peones](#43-modelo-de-conceptualización-y-estructuras-de-peones)
   - [4.4 Métodos clásicos de maestros (Kotov, Tisdall, Soltis, Slótnik)](#44-métodos-clásicos-de-maestros-kotov-tisdall-soltis-slótnik)
   - [4.5 Enfoques históricos: Koltanowski vs. Najdorf y Magnus Carlsen](#45-enfoques-históricos-koltanowski-vs-najdorf-y-magnus-carlsen)
5. [Arquitectura de la app: los 7 niveles y el catálogo completo de ejercicios](#5-arquitectura-de-la-app-los-7-niveles-y-el-catálogo-completo-de-ejercicios)
   - [5.1 Los 7 niveles con «línea de meta» verificable](#51-los-7-niveles-con-línea-de-meta-verificable)
   - [5.2 Catálogo exhaustivo de ejercicios, rutas y medallas (Bronce / Plata / Oro)](#52-catálogo-exhaustivo-de-ejercicios-rutas-y-medallas-bronce--plata--oro)
   - [5.3 La ruta guiada interna (progresión y desbloqueos Free vs. Pro)](#53-la-ruta-guiada-interna-progresión-y-desbloqueos-free-vs-pro)
   - [5.4 Los 10 ejercicios clásicos de los maestros](#54-los-10-ejercicios-clásicos-de-los-maestros)
6. [Juego a ciegas progresivo, voz, IA y gamificación](#6-juego-a-ciegas-progresivo-voz-ia-y-gamificación)
   - [6.1 Modos de visibilidad gradual del tablero](#61-modos-de-visibilidad-gradual-del-tablero)
   - [6.2 IA Stockfish, modo estricto, Lichess y modo amigo](#62-ia-stockfish-modo-estricto-lichess-y-modo-amigo)
   - [6.3 Control por voz offline y modos de entrada](#63-control-por-voz-offline-y-modos-de-entrada)
   - [6.4 Gamificación, retención y métricas](#64-gamificación-retención-y-métricas)
7. [Planes de entrenamiento, rutinas diarias y finales a ciegas](#7-rutinas-planes-de-entrenamiento-y-finales-a-ciegas)
   - [7.1 Los 3 benchmarks semanales para medir el progreso real](#71-los-3-benchmarks-semanales-para-medir-el-progreso-real)
   - [7.2 Rutinas diarias escalonadas (15, 20 y 25 minutos)](#72-rutinas-diarias-escalonadas-15-20-y-25-minutos)
   - [7.3 Plan de los primeros 30 días (4 semanas)](#73-plan-de-los-primeros-30-días-4-semanas)
   - [7.4 Protocolo de visión de tablero en 7 pasos y ritual pre-jugada](#74-protocolo-de-visión-de-tablero-en-7-pasos-y-ritual-pre-jugada)
   - [7.5 Entrenamiento de finales a ciegas (oposición, Lucena, Philidor, regla del cuadrado)](#75-entrenamiento-de-finales-a-ciegas-oposición-lucena-philidor-regla-del-cuadrado)
   - [7.6 Punto de entrada recomendado según nivel ELO](#76-punto-de-entrada-recomendado-según-nivel-elo)
8. [Los 9 errores más comunes y los 5 cambios de mentalidad](#8-los-9-errores-más-comunes-y-los-5-cambios-de-mentalidad)
9. [Comparativa con otras apps y plataformas de visualización](#9-comparativa-con-otras-apps-y-plataformas-de-visualización)
10. [Ideas y blueprint de adaptación para ChessOpennings](#10-ideas-y-blueprint-de-adaptación-para-chessopennings)

---

## 1. Ficha técnica y filosofía de DarkSquares

| Atributo | Detalle verificado |
|---|---|
| **Nombre oficial** | **Blindfold Chess - DarkSquares** (*Ajedrez a ciegas - DarkSquares* en Google Play ES) |
| **Desarrollador / Empresa** | **Antoine Tamano** (`ANKT SERVICES`, publicado en Google Play como **IndieFoundry**), Angers (Francia) |
| **Otros productos del mismo autor** | *ChessAtlas* (repertorios de aperturas con SRS), *OpeningScanner*, *ChessTactics* (40 motivos tácticos) |
| **Paquete Android** | `com.indiefoundry.darksquares` (5 mil+ descargas, PEGI 3, **4.8/5** en ~121–195 valoraciones según tienda/región) |
| **Otras plataformas** | iOS / iPadOS (`id6758460463`, **4.9/5** en 49 valoraciones) y Web (`https://darksquares.net`) con sincronización multiplataforma |
| **Idiomas** | **10 idiomas de interfaz** (`EN, FR, ES, DE, IT, PT, HI, TR, PL, RU`). Voz offline anunciada en **7 idiomas** en la portada web (algunas páginas comparativas antiguas mencionan 6) |
| **Modelo de negocio** | **Freemium sin suscripción**: gratis para siempre con los 7 niveles base, ejercicios ilimitados e IA niveles 1–5. **Pro Lifetime**: pago único de **€39** (\$44.99 en tiendas US) que desbloquea dificultades avanzadas/experto, IA niveles 6–8, lecciones 5–8 del método, biblioteca de 120 partidas famosas, finales técnicos, táctica experta y voz ilimitada |
| **Offline y privacidad** | **100 % offline** en Android (ejercicios, motor y reconocimiento de voz en el dispositivo: la voz no sale del móvil). Sin publicidad que interrumpa ejercicios |
| **Libro gratuito asociado** | *Blindfold Chess Book* (PDF de 54 páginas, ~1 MB) del **MF Manuel López Michelone**, con prólogo del MI Guil Russek |

### Filosofía central de diseño

> *«La mayoría de las apps de ajedrez tratan la capacidad de imaginar el tablero como un efecto secundario de resolver puzzles. DarkSquares la convierte en el plato principal.»*

DarkSquares parte de tres tesis de diseño muy claras:

1. **La visualización es una habilidad entrenable por capas**, no un truco de salón ni un efecto colateral accidental de jugar más partidas.
2. **Progresión por rampa, no por acantilado**: en lugar de ocultar todo el tablero de golpe desde el día 1 (como Lichess o Chess.com), degrada gradualmente la información visual (tablero completo → piezas atenuadas / siluetas → discos planos → cuadrícula vacía → tablero completamente en blanco).
3. **Micro-sesiones con verificación inmediata**: rondas cortas (5–15 min/día) con retroalimentación instantánea y *benchmarks* cuantificables, porque entrenar sin verificar cimenta errores («deriva posicional»).

> **Nota de precisión sobre el número de ejercicios:** según la superficie consultada, DarkSquares comunica tres cifras distintas que se refieren a lo mismo con diferente granularidad: la ficha de Google Play ES anuncia **16 ejercicios de visualización**, la web principal anuncia **22 ejercicios**, y el `sitemap.xml` lista **25 rutas** bajo `/train/*` (porque desdobla variantes de dificultad como `position-memory-intermediate/expert`, `puzzles-advanced/expert` e incluye `knights-tour` y `famous-games`). En la [Sección 5.2](#52-catálogo-exhaustivo-de-ejercicios-rutas-y-medallas-bronce--plata--oro) se listan las 25 rutas completas.

---

## 2. Fundamentos científicos y neurocognitivos

### 2.1 Desmontando mitos: no es memoria fotográfica ni requiere talento innato

Toda la teoría de DarkSquares se apoya en una constatación repetida desde finales del siglo XIX: **el jugador fuerte a ciegas no «ve una fotografía nítida» de las 64 casillas ni de sus colores**, sino un **modelo abstracto, disperso y relacional** de fuerzas, estructuras, líneas abiertas, debilidades y coordenadas.

- **Alfred Binet (1894)**, *Psychologie des grands calculateurs et joueurs d'échecs*: primer estudio psicológico del ajedrez a ciegas. Concluyó que los maestros no retienen una foto literal, sino una **red abstracta de relaciones** entre piezas, casillas y amenazas (a menudo más cercana al lenguaje que a la visión).
- **Adriaan de Groot (1946 / 1965)**, *Thought and Choice in Chess*: demostró en sus experimentos (incluidos Keres y jugadores de AVRO 1938) que la ventaja del maestro reside en el reconocimiento estructural y la selección temprana de candidatas, no en calcular a fuerza bruta muchas más jugadas.
- **Chase y Simon (1973)**, *Perception in Chess*: tras mostrar una posición real durante 5 segundos, el maestro la reconstruye casi entera mientras el principiante recuerda apenas un puñado de piezas. **Pero si las piezas se colocan al azar, la ventaja del maestro desaparece por completo.** Conclusión capital: el maestro no tiene mejor memoria bruta, sino mejor **agrupación semántica (*chunking*)**.
- **Gobet y Simon (1996)**, *Teoría de plantillas (Template Theory)*: refina el *chunking* estimando que un maestro almacena entre **50.000 y 100.000 patrones** en memoria a largo plazo (clusters con «ranuras» variables), permitiendo comprimir 32 piezas en 5–7 unidades significativas que sí caben en la memoria de trabajo.

**Implicación práctica directa:** las jugadas de principios y patrones clásicos son **fáciles** de seguir a ciegas porque encajan en *chunks* conocidos; las jugadas raras o irracionales son las que rompen el tablero mental (algo que el propio Magnus Carlsen comentó tras una simultánea a ciegas de 5 tableros en Viena en 2015).

### 2.2 Qué ocurre realmente en el cerebro experto

- **Límites de la memoria de trabajo:** la memoria operativa retiene estrictamente alrededor de **4 *chunks*** según **Cowan (2001)**, o hasta **7 ± 2 con solapamiento** según **Miller (1956)**. Un principiante gasta todos sus *slots* en piezas sueltas; el experto agrupa («enroque corto con fianchetto» = 6 piezas en 1 solo *chunk*).
- **Corteza visual especializada (área fusiforme):** estudios de fMRI de **Bilalić et al. (2011, 2012)** muestran que los expertos reclutan con mucha mayor intensidad el **giro fusiforme** (especializado en percepción holística de objetos familiares) y procesan de forma distinta las **relaciones entre piezas**, no solo las piezas aisladas.
- **Conectoma cognitivo reorganizado:** un estudio de teoría de grafos de **Gonzalez-Burgos et al. (2024)** (*Frontiers in Psychology*, PMC11442243) observó que los ajedrecistas expertos presentan una reorganización en las redes de atención, memoria de trabajo y percepción.
- **Atención interna focalizada (EEG):** un estudio de caso único con EEG (2022) citado por DarkSquares reportó mayor actividad alfa y theta durante el juego a ciegas, compatible con atención interna sostenida (aunque la propia web advierte que hacen falta muestras más amplias).
- **Transferencia específica de dominio:** la memoria visoespacial entrenada en ajedrez es específica del dominio (no dispara mágicamente la memoria visual aleatoria), aunque muestra transferencia parcial hacia tareas espaciales como la rotación mental y hacia funciones ejecutivas y concentración.
- **Consolidación por espaciado y sueño:** apoyándose en **Ebbinghaus (1885)** y la síntesis de **Cepeda et al. (2006)**, DarkSquares insiste en que **10–15 minutos diarios superan ampliamente a una maratón semanal de 2 horas**, porque la consolidación de patrones ocurre entre sesiones y durante el sueño.

### 2.3 Afantasía e imaginería mental

La **afantasía** (incapacidad para generar voluntariamente imágenes mentales visuales, formalizada por **Zeman et al., 2015**) **NO impide visualizar en ajedrez ni jugar a ciegas**. Como Binet ya observó en 1894, la representación experta es relacional y conceptual, no fotográfica.

Quienes tienen afantasía (o baja imaginería visual) se apoyan con más fuerza en tres canales no fotográficos que el método DarkSquares entrena explícitamente:
1. **Codificación verbal:** nombrar casillas, jugadas y deltas en voz alta (*«alfil a c4, apunta a f7»*).
2. **Codificación estructural:** pensar en cadenas de peones, columnas abiertas, diagonales y relaciones de ataque/defensa.
3. **Recuperación de patrones:** reconocer configuraciones tipo (*Lucena*, *Philidor*, *enroque indio*, *estructura Carlsbad*).

### 2.4 Los 8 métodos de memoria respaldados por la ciencia cognitiva

Extraídos del artículo dedicado de DarkSquares:

1. **Chunking (agrupación en bloques de 3–5 piezas que actúan juntas):** baterías, cadenas de peones, redes de mate, bloqueos + puestos avanzados. Presentar y escanear los *chunks* secuencialmente.
2. **Repetición espaciada (SRS):** repasar patrones, posiciones clave y estructuras a intervalos crecientes.
3. **Expansión funcional de la memoria de trabajo mediante visualización:** ejercicios progresivos de rutas, secuencias y reconstrucción.
4. **Alto volumen de táctica:** automatizar la recuperación de motivos (horquillas, clavadas, descubiertas, mates).
5. **Reglas mnemotécnicas para repertorios de aperturas:** historias conceptuales o palacios de memoria (*loci* / sistema PAO: Persona-Acción-Objeto) para retención a largo plazo (no para cálculo en vivo).
6. **Reconstrucción deliberada de posiciones:** mirar una posición real 5–30 segundos, ocultarla, reconstruirla y **verificarla**.
7. **Entrenamiento a ciegas integrado:** máxima densidad cognitiva de memoria por minuto.
8. **Práctica intercalada (*interleaving*):** alternar ejercicios de caballo, alfil, color y memoria en la misma semana/sesión en lugar de machacar uno solo durante días, para forzar una recuperación flexible.

### 2.5 ¿Es peligroso el ajedrez a ciegas?

DarkSquares dedica una sección entera a desmontar el mito histórico (impulsado en 1930 cuando la URSS prohibió las simultáneas públicas a ciegas por supuestos riesgos para la salud, y por las advertencias de Botvinnik y la ansiedad decimonónica sobre la «fiebre cerebral»):

- **No existe ningún estudio científico** que relacione el ajedrez a ciegas con daño cerebral o deterioro cognitivo.
- Maestros legendarios que jugaron a ciegas toda su vida conservaron una mente lúcida hasta edad muy avanzada (**Koltanowski vivió hasta los 96 años**, **Najdorf siguió activo como GM hasta sus 80**).
- Los casos históricos de trastornos psicológicos (Morphy, Steinitz) estuvieron ligados a graves presiones personales y económicas, no al juego a ciegas.
- **Práctica responsable:** limitar sesiones intensas (tope orientativo de 90 min para trabajo avanzado), descansar 1–2 días/semana, no entrenar agotado mentalmente y parar ante dolores de cabeza o fatiga inusual.

### 2.6 Bibliografía científica citada por DarkSquares

- **Binet, A. (1894).** *Psychologie des grands calculateurs et joueurs d'échecs.* Hachette.
- **de Groot, A. D. (1946 / 1965).** *Het denken van den schaker* (*Thought and Choice in Chess*).
- **Miller, G. A. (1956).** Límite clásico de memoria de trabajo (7 ± 2).
- **Chase, W. G., & Simon, H. A. (1973).** *Perception in Chess.* Cognitive Psychology, 4(1), 55–81.
- **Gobet, F., & Simon, H. A. (1996).** *Templates in Chess Memory: A Mechanism for Recalling Several Boards.* Cognitive Psychology, 31(1), 1–40.
- **Cowan, N. (2001).** Capacidad estricta de memoria de trabajo (~4 *chunks*).
- **Cepeda, N. J., et al. (2006).** *Distributed practice in verbal recall tasks.* Psychological Bulletin, 132(3), 354–380.
- **Bilalić, M., et al. (2011).** *Many Faces of Expertise: Fusiform Face Area in Chess Experts and Novices.* Journal of Neuroscience, 31(28), 10206–10214.
- **Bilalić, M., Turella, L., Campitelli, G., et al. (2012).** *Expertise modulates the neural basis of context dependent recognition of objects and their relations.* Human Brain Mapping.
- **Zeman, A., Dewar, M., & Della Sala, S. (2015).** *Lives without imagery: Congenital aphantasia.* Cortex, 73, 378–380.
- **Hearst, E., & Knott, J.** *Blindfold Chess: History, Psychology, Techniques, Champions, World Records, and Important Games.*
- **Gonzalez-Burgos et al. (2024).** *The effect of chess on cognition: a graph theory study on cognitive data.* Frontiers in Psychology.

---

## 3. El Método DarkSquares: las 8 lecciones y sus reglas exactas

El método (`/learn/method`) condensa la base técnica del juego a ciegas en **8 lecciones interactivas (~35 min en total)**, cada una con un vídeo de 1 minuto, preguntas rápidas, artículo de referencia y *drill* inmediato. Las lecciones 1–4 son gratuitas y las 5–8 forman parte de Pro en la experiencia interactiva (aunque sus artículos de referencia son públicos).

### Lección 1 · Color de las casillas (en menos de 1 segundo)

- **Problema:** determinar a ojos cerrados si `f7`, `d5` o la casilla de un alfil es clara u oscura.
- **Función real (*checksum*):** en una partida a ciegas, el color actúa como **suma de verificación** para detectar deriva mental. Si un alfil de casillas claras termina en una oscura, o un caballo vuelve al mismo color del que salió en 1 salto, tu tablero mental ya está roto.

#### Regla central — Paridad (infalible, 100 % exacta)
Convierte la columna en número (`a=1, b=2, c=3, d=4, e=5, f=6, g=7, h=8`). Compara la paridad de columna y fila:
- **Misma paridad** (ambas pares o ambas impares) = **OSCURA** (equivale a suma par).
- **Distinta paridad** (una par y una impar) = **CLARA** (equivale a suma impar).

Ejemplos:
- `a1` → (1, 1): impar/impar (misma) · suma 2 → **OSCURA**.
- `h1` → (8, 1): par/impar (distinta) · suma 9 → **CLARA**.
- `f6` → (6, 6): par/par (misma) · suma 12 → **OSCURA**.
- `e4` → (5, 4): impar/par (distinta) · suma 9 → **CLARA**.

*Analogía mental:* **dos interruptores de luz** (uno para la columna, otro para la fila). Ambos en la misma posición = luz apagada (**oscura**). En posiciones distintas = luz encendida (**clara**). Evita el error típico de creer que «par = oscura».

#### Atajo 1 — Letras «bajas» vs. «altas» (elimina convertir a número)
- **Letras bajas (`a, c, e, g`)** = sin trazo ascendente = columnas **impares** (regla mnemotécnica: *"ACE-G", los ases son impares*). En filas impares (1, 3, 5, 7) son **oscuras**.
- **Letras altas (`b, d, f, h`)** = con un trazo vertical ascendente = columnas **pares**. En filas pares (2, 4, 6, 8) son **oscuras**.
- Aplicación directa: `f7` → `f` no está en `a-c-e-g` y la fila 7 es impar → **clara**.

#### Atajo 2 — Casillas ancla y regla de alternancia
- Anclas fijas: `a1` oscura, `h1` clara (*«blanca a la derecha»*), diagonal larga `a1–h8` toda **oscura**, diagonal larga `a8–h1` toda **clara**, **la dama empieza en su propio color** (`d1` clara, `d8` oscura).
- Regla de movimiento: un vecino **diagonal** conserva el color; un vecino **ortogonal** (lado o arriba/abajo) cambia el color.

#### Atajo 3 — Memorización pura (objetivo final)
La aritmética es un andamio temporal: con repetición cronometrada pasa a ser un reflejo instantáneo como las tablas de multiplicar.

- **Errores frecuentes:** creer que «par = oscura» (falla en `a8`), olvidar la orientación (`h1` clara), quedarse calculando toda la vida, o intercambiar la regla de vecinos ortogonal/diagonal.
- **Drills asociados:** `/train/square-colors`, `/train/same-color`.

---

### Lección 2 · Diagonales del alfil

- **Prerrequisito obligatorio:** **filtro de color**. Un alfil jamás abandona su color. Si la casilla objetivo no tiene el color del alfil, la respuesta es **NO** sin hacer ningún cálculo.

#### Regla central — Las dos familias de diagonales
1. **Familia `/` (ascendente, tipo `a1–h8`):** fila y columna suben juntas → invariante **`fila - columna = constante`** (`a1–h8`: 0; `a2–g8`: +1; `b1–h7`: -1).
2. **Familia `\` (descendente, tipo `a8–h1`):** columna sube y fila baja → invariante **`columna + fila = constante`** (`a8–h1`: 9; `a7–g1`: 8; `a6–f1`: 7).

#### Test universal de ataque (versión hablada bajo presión)
> `Y` está en una diagonal de `X` si y solo si **`|col_X - col_Y| = |fila_X - fila_Y|`** (*«la distancia en columnas iguala a la distancia en filas»*).

- Ejemplo: ¿`Ac4` ataca `f7`? `c4=(3,4)`, `f7=(6,7)`. `|6-3|=3`, `|7-4|=3`. Iguales → **SÍ** (comprobación: `fila-col = 1` en ambas).
- Contraejemplo: ¿`Ac4` ataca `d6`? `|4-3|=1`, `|6-4|=2`. Distintas → **NO**.
- *Importante:* en un tablero con piezas, la igualdad de distancias es solo la primera mitad; después hay que recorrer la línea para comprobar si hay una pieza bloqueando el paso.

#### Ray-tracing mental (el paso de alfil)
Útil para **enumerar todas las casillas controladas** (4 rayos: `(+1,+1)`, `(-1,+1)`, `(+1,-1)`, `(-1,-1)`). **Regla clave:** en cada rayo retén únicamente **la primera pieza ocupada y de qué bando es** (si es rival se puede capturar; si es propia no, pero ambas cortan ese rayo).

#### Diagonales con nombre (anclas estratégicas)
- **La gran X:** `a1–h8` (pasa por `d4, e5`) y `h1–a8` (pasa por `e4, d5`). Son las únicas de 8 casillas (carreteras de fianchetto).
- **Diagonal italiana:** `a2–g8` (ataque típico sobre `f7/g8`, `fila - col = +1`).
- **Diagonal `a6–f1`:** la otra diagonal de un alfil en `c4` (`col + fila = 7`).
- **Salidas clásicas:** `c1–h6` y `f1–a6`.

#### Propiedades útiles y simetría
- Hay **15 diagonales por familia** (longitudes de 1 a 8).
- Una esquina (`a1, h8`) solo tiene una diagonal real (la otra es la propia esquina). Una casilla central (`d4, e4, d5, e5`) controla el máximo: **13 casillas**.
- En un tablero vacío, **cualesquiera dos casillas del mismo color están como máximo a 2 jugadas de alfil**.
- **Truco de simetría:** domina las diagonales del cuadrante `a1–d4` y refléjalas a los otros tres (divide el trabajo por 4).
- **Drills asociados:** `/train/diagonals`, `/train/bishop-movement`, `/train/bishop-maze`, `/train/gaps`.

---

### Lección 3 · Movimientos del caballo

Es junto con las diagonales largas la pieza más difícil de visualizar porque su salto no es lineal.

#### Regla central — «Uno y dos»
> Un caballo en `X` ataca `Y` si y solo si las dos diferencias (`|Δcol|`, `|Δfila|`) son **1 y 2** (en cualquier orden).

- Nada entre medias importa: el caballo salta, así que **nunca pierdas memoria comprobando bloqueos**.
- Trampa clásica: la casilla diagonal adyacente (`d4` → `e5`) tiene diferencias `1 y 1`, **NUNCA** es salto de caballo.

#### Filtro de color (gratuito e infalible)
- El caballo **siempre cambia de color en cada salto**.
- Sirve tanto como **filtro instantáneo** (mismo color → NO) como de **detector de errores** (si calculas un salto que aterriza en el mismo color, te has equivocado).

#### Dos imágenes mentales para dejar de contar
1. **Rectángulo 2×3:** el caballo salta de una esquina a la esquina diagonalmente opuesta de un rectángulo `2×3`. Hay hasta 8 orientaciones desde el centro.
2. **Anillo / estrella de 8 puntas (variante reloj):** las casillas destino forman un anillo saltando a los 8 vecinos inmediatos; en posición central caen a las **1, 2, 4, 5, 7, 8, 10 y 11 del reloj** (nunca a las 12, 3, 6, 9 ni en las diagonales adyacentes).

#### Movilidad acotada por zona (evita «alucinar» casillas fuera del tablero)
| Zona del tablero | Saltos legales |
|---|---|
| Centro 4×4 (`c3`–`f6`) | **8** |
| Anillo exterior al centro | **6** |
| Bordes y casillas `b2, g2, b7, g7` | **4** |
| Contiguas a una esquina (`b1, g1, a2, h2, a7, h7, b8, g8`) | **3** |
| Esquinas (`a1, h1, a8, h8`) | **2** |

*Ventaja simétrica:* la relación de ataque del caballo es simétrica. Para preguntar *«¿qué caballo rival puede atacar a mi dama en `e6`?»*, dibuja el mismo anillo alrededor de `e6`.
- **Drills asociados:** `/train/knight-movement`, `/train/knight-maze`, `/train/knights-tour`.

---

### Lección 4 · Distancia del caballo

La distancia mínima en saltos de caballo es profundamente contraintuitiva: **«al lado» no significa «cerca»**.

#### Cotas exactas en tablero vacío
- Todas las distancias van de **0 a 6**.
- Desde una casilla **central (`c3`–`f6`)**: máximo **4** saltos a cualquier punto del tablero.
- Desde un **borde**: máximo **5** saltos.
- Desde una **esquina**: máximo **6** saltos (**solo 2 pares en todo el tablero cuestan 6 saltos**: `a1–h8` y `a8–h1`).

#### Trampas de vecindad y tabla de distancias rápidas
| Diferencia (`Δ1, Δ2`) | Ejemplo | Saltos mínimos |
|---|---|---|
| `(2, 1)` | `d4 → f5` | **1** |
| `(1, 1)` (diagonal contigua) | `d4 → e5` | **2** (¡pero **4** desde esquina: `a1 → b2`!) |
| `(3, 3)` | `a1 → d4` | **2** |
| `(1, 0)` (ortogonal contigua) | `a1 → b1` o `a1 → a2` | **3** |
| `(3, 2)` | `a1 → d3` | **3** |
| `(2, 2)` | `d4 → f6` | **4** |
| `a1 → h1` o `a1 → g8` | larga distancia | **5** |
| `a1 → h8` o `a8 → h1` | esquinas opuestas | **6** |

#### Ritmos radiales desde el centro
- En línea recta (fila o columna): **`3 - 2 - 3 - 2`** al alejarse casilla a casilla.
- En diagonal: **`2 - 4 - 2 - 4`** (cerca de bordes/esquinas el ritmo se rompe y conviene contar).

#### Control de paridad y la única trampa que no detecta
- **Número impar de saltos** → **color opuesto** al inicio.
- **Número par de saltos** → **mismo color** que el inicio.
- **Única trampa que la paridad NO caza:** dos casillas en diagonal (`d4 → f6`) cuestan **4 saltos, nunca 2**. Como ambos números son pares, el filtro de color deja pasar el error «2» sin avisar.

*Consejo de cálculo:* fija primero la casilla de destino y **trabaja hacia atrás 1–2 saltos** (o usa *color → orden de magnitud → refinar con rectángulos 2×3*).
- **Drills asociados:** `/train/knight-maze`, `/train/gaps` (modo caballo).

---

### Lección 5 · Memoria de posición (chunking y reconstrucción)

> *«Para memorizar una posición no necesitas mejor memoria. Necesitas aprender a CORTARLA en grupos con sentido.»*

#### Las 5 técnicas de codificación
1. **Esqueleto de peones primero:** los peones se mueven poco y actúan como la estructura ósea (cadenas, doblados, aislados, retrasados, columnas abiertas/semiabiertas, mayorías). Las piezas se «cuelgan» de ese esqueleto.
2. ***Chunks* estándar (una palabra = un bloque):**
   - *«Enroque corto»* = 6 piezas de golpe (`Rg1, Tf1, f2-g2-h2` y a menudo `Cf3`).
   - *«Fianchetto»*, *«centro e4-d4»*, *«cadena francesa e6-d5»*, *«batería dama+alfil»*, *«torres dobladas»*.
3. **El test del vistazo (*glimpse test*) — el gimnasio central:**
   - Observa una posición **real** (nunca aleatoria) durante 5–10 segundos → oculta el tablero → reconstrúyela → **di en voz alta las amenazas, debilidades y planes**.
   - Progresión: medio tablero (solo ocupación) → tablero completo (solo ocupación) → identidad exacta de piezas → retraso antes de reconstruir → reconstruir + verbalizar amenazas.
   - *Distinción crucial:* el vistazo es el gimnasio; en una partida **no memorizas 32 piezas tras cada jugada**, solo actualizas el delta.
4. **Palacio de la memoria (solo largo plazo):** rutas conocidas + imágenes vivas (sistema PAO) para recordar aperturas o partidas históricas; no apto para cálculo rápido en partida.
5. **Comprender en vez de memorizar:** cuando entiendes *por qué* está una pieza ahí, el significado sostiene el recuerdo casi gratis.

#### Orden fijo de escaneo y 3 conteos de seguridad
- **Orden fijo de codificación:** 1) Peones de ambos bandos → 2) Reyes (y tipo de enroque) → 3) Torres → 4) Alfiles (por color) → 5) Caballos → 6) Damas. (Una variante citada por mnemonistas para recuperación es: torres, alfiles de casillas oscuras, alfiles de casillas claras, caballos, dama, rey).
- **Tres conteos que delatan una memoria rota:** (a) **material** de cada bando, (b) **número de peones por columna**, (c) **color de cada alfil**. Si un alfil cambió de color o aparece un noveno peón, la posición mental está corrupta: detente y reconstruye.
- **Drills asociados:** `/train/position-memory` (y niveles `intermediate` / `expert`), `/train/position-reconstruction`.

---

### Lección 6 · Seguimiento de secuencias de jugadas

> **Modelo mental:** *«Una jugada no es una línea que recitar. Es un `diff` que aplicar a tu tablero mental.»*

#### Error estructural que hay que erradicar
Memorizar la **lista de jugadas** (*«e4, e5, Nf3, Nc6…»*) y reproducirla desde el principio en cada turno. Es inviable: al crecer la lista, colapsa.

#### Las 5 técnicas de actualización
1. **Actualizar, no volver a congelar:** mantén únicamente la **posición actual** (más los últimos 2–3 medios movimientos por si toca deshacer).
   - **La jugada nombra la llegada, tú aportas la salida:** `Ac4` dice dónde aterriza el alfil, no de dónde sale. Nombra mentalmente (o en voz alta) la casilla de origen antes de moverlo.
   - **Solo cambian 2 casillas:** la de salida (queda vacía) y la de llegada (ocupa la pieza, borrando la capturada). **Solo 3 excepciones:** enroque (4 casillas), captura al paso (elimina un peón en una 3.ª casilla) y coronación (cambia la pieza).
   - **Prohibido re-escanear las 32 piezas** tras cada jugada: es la causa n.º 1 de perder el hilo.
2. **Verbalizar el delta (doble canal visual + verbal):** frase corta describiendo el cambio **y su consecuencia**: *«el alfil va a c4 y apunta a f7»*, *«la dama va a h5, ataca e5 y amenaza mate en f7»*. Si la imagen vacila, la frase sirve de punto de recuperación.
3. **Checkpoints cada 2–3 jugadas + líneas descubiertas:** aunque solo cambien 2 casillas, **los huecos liberados abren líneas en todo el tablero**. Tras cada jugada pregúntate: *¿qué fila, columna o diagonal atraviesa ahora la casilla que quedó vacía?* Cada 2–3 jugadas haz una pausa breve y re-enuncia dónde están las piezas clave.
4. **Si se emborrona, detente y repite (jamás sigas en niebla):** si dudas si el caballo está en `c6` o `c5`, para y repasa las últimas 2–3 jugadas hasta estabilizar la imagen.
5. **Escalera de progresión:** 1 pieza fantasma → capturas y recapturas simples → miniatura real de 5–10 jugadas (pausando cada 2–3) → leer partidas sin tablero → alargar líneas y diferir la verificación.
   - *Regla de oro:* **4 jugadas limpias vencen a 12 borrosas.**
- **Drills asociados:** `/train/move-sequences`, `/train/visualization`, `/train/position-reconstruction`.

---

### Lección 7 · Contabilidad de material (el «cementerio»)

Seguimiento **de posición** y seguimiento **de material** son dos memorias distintas: la primera es una imagen móvil; la segunda, un **inventario que se vacía**.

#### Principio central — Lleva la cuenta del cementerio, no del ejército
- **Error:** intentar contar las piezas vivas (hasta 32).
- **Método:** recuerda solo el **cementerio** (las pocas piezas capturadas). Las restantes = **plantilla inicial − cementerio**.
- *Matiz de coronación:* coronar no es un entierro; quita el peón de los vivos y añade la pieza nueva. Si luego capturan esa nueva dama, en el cementerio entra una dama que no estaba en la plantilla inicial (no taches la original).

#### Las 5 técnicas de contabilidad
1. **Cancelar intercambios y retener solo el desequilibrio:** si cae caballo por caballo, ambos se anulan. Quédate con el balance neto (*«calidad arriba»*, *«peón abajo»*). **Regla crítica:** *cancela tras la recaptura, jamás en la primera captura* (un sacrificio, jugada intermedia o tercera captura deja una pieza fantasma).
2. **Registrar cada captura como evento:** la `x` de la notación nombra la casilla, **no la víctima**. Nombra siempre qué pieza murió antes de guardarla: *«el caballo toma el peón de e5: un peón negro al cementerio, el caballo queda en e5»*.
3. **Checkpoint material:** cada 3–4 jugadas o tras una ráfaga de cambios, haz un recuento rápido por ambos bandos.
4. **Anclar en la plantilla inicial y escanear por tipo** en orden fijo (peones, torres, alfiles, caballos, dama).
5. **Las dos pilas mentales espacializadas:** imagina dos montones físicos al lado del tablero: *«piezas blancas muertas»* a la izquierda, *«piezas negras muertas»* a la derecha.

- **Por qué no basta con contar puntos:** saber *«voy +2»* sin saber *qué* piezas existen impide calcular correctamente y no elimina las «piezas fantasma».
- **Ejercicio sugerido en la lección:** reproducir a ciegas el **Mate de Legal (París, 1750)** archivando cada captura en el cementerio mental y reconstruirlo al final.
- **Drills asociados:** `/train/move-sequences`, `/train/position-reconstruction`, juego completo a ciegas.

---

### Lección 8 · Patrones tácticos a ciegas

> *«La táctica a ciegas no se “ve”, se DEDUCE de la geometría.»*

#### Las 2 señales del radar táctico (antes de calcular)
1. **Señal 1 — Piezas indefensas (*LPDO: Loose Pieces Drop Off*):** tras cada jugada, barre las piezas sueltas **de ambos bandos**. Cuenta defensores **reales** (una pieza clavada al rey o sobrecargada no puede defender).
2. **Señal 2 — Piezas alineadas:** dos piezas rivales en la misma fila, columna o diagonal anuncian clavada o espetón; si una es el rey, busca jaques tácticos.

*Truco inverso para la horquilla (tenedor):* **empieza por los objetivos, no por tu pieza**. Toma los dos blancos y pregunta qué casilla ataca ambos (rara vez son más de 1 o 2); después comprueba si tu caballo/pieza puede llegar allí de forma legal y segura (o con jaque).

#### Los 4 motivos geométricos
- **Horquilla / Tenedor (*Fork*):** el caballo es el rey porque no necesita líneas abiertas.
- **Clavada (*Pin*):** pieza de menor valor delante, mayor (o rey) detrás. Las piezas deslizantes pueden moverse *a lo largo* de la línea de clavada; **un caballo clavado jamás puede moverse**.
- **Espetón / Pincho (*Skewer*):** clavada invertida (pieza valiosa delante, obligada a apartarse para exponer la de atrás). Verifica que la pieza trasera esté indefensa o valga más que la atacante.
- **Ataque descubierto (*Discovered attack*):** una pieza propia tapa a una propia de largo alcance que apunta a un objetivo rival; el truco es mover el bloqueador creando una **segunda amenaza** simultánea (o jaque doble).

#### Lista CCT + las 3 respuestas al jaque + escaneo de seguridad
- Orden de cálculo obligatorio (**CCT**): **1. Jaques (*Checks*) → 2. Capturas (*Captures*) → 3. Amenazas (*Threats*)**. Las jugadas forzadas reducen las respuestas rivales y se calculan mucho más limpio a ciegas.
- **Recordatorio instantáneo de jaques:** todo jaque tiene exactamente **3 respuestas** (capturar, bloquear o mover el rey). Dos excepciones acortan la lista: un jaque de caballo no se puede bloquear; un jaque doble solo admite mover el rey.
- **Escaneo de seguridad tras cada jugada rival (3 preguntas):**
  1. ¿Ataca alguna de mis piezas indefensas?
  2. ¿Abrió alguna línea (ataque descubierto)?
  3. ¿Queda alguna pieza mía colgando o indirectamente amenazada?
- **Drills asociados:** `/train/attack-detection`, `/train/attack-relations`, `/train/puzzles`, `/train/blind-puzzle-moves`.

---

## 4. Teoría de cálculo mental, simplificación y conceptualización

### 4.1 Sistema de cálculo en 5 pasos

Extraído del artículo *How to Calculate in Chess: A 5-Step System*:

1. **Paso 1 — Amenazas rivales (*Safety Scan*):** jaques inmediatos (incluidos sacrificios), capturas sobre piezas sueltas o sobrecargadas, redes de mate y problemas de última fila. Reutiliza la evaluación del turno anterior: revisa solo qué cambió con la última jugada rival.
2. **Paso 2 — Blancos tácticos y jugadas candidatas:** genera únicamente **2 a 4 candidatas serias** (lo ideal es 2–3). Si generas demasiadas, el análisis se vuelve superficial y mezclado.
3. **Paso 3 — Calcula todos los jaques:** incluidos sacrificios que abran líneas hacia el rey.
4. **Paso 4 — Calcula todas las capturas:** especialmente las que ganan material, rompen el escudo de peones o abren columnas.
5. **Paso 5 — Calcula jugadas de tempo (amenazas directas):** clavadas, horquillas, descubiertas y ataques a piezas mayores.

- **Práctica sin motor:** temporizador de **1–2 minutos por posición** (dedicando los primeros 20–60 s a listar CCT), anotando tus líneas antes de comprobar.
- **Tres errores típicos:** pensamiento vago sin líneas concretas, calcular demasiadas candidatas y sub-calcular posiciones forzadas.

### 4.2 Simplificar el cálculo bajo presión (marco de 3 fases)

Para no saturar los ~4 *chunks* de la memoria operativa (Cowan 2001):

1. **Escaneo (5–10 s):** detecta debilidades, piezas sueltas, seguridad real y motivos geométricos. Filtra el ruido antes de visualizar.
2. **Selección de candidatas (2–4):** en función de la necesidad posicional (consolidar, atacar `g7/g2`, mejorar la peor pieza).
3. **Cálculo priorizado de líneas forzadas:** *una línea forzada de 5 jugadas con 1 respuesta legal es más fácil de visualizar que 2 jugadas tranquilas con 4 respuestas cada una.*

**Técnicas de optimización mental:**
- ***Chunking***: comprimir configuraciones repetidas.
- ***Backward planning* (planificación inversa):** partir de la casilla/estructura ideal de llegada y retroceder hacia el presente.
- ***Endpoint verification* (verificación del punto final):** comprobar al final de cada variante la seguridad del rey, material y contrajuego (no parar a mitad de un intercambio).
- **Trampas cognitivas que evitar:** *inflación de amenazas* (sobreestimar amenazas rivales imaginarias), *parar demasiado pronto*, *visión de túnel* (ignorar recursos defensivos del rival) y *pánico por tiempo*.
- **Regla de simplificación:** cuando estés con ventaja clara, cambia piezas para reducir contrajuego y carga cognitiva.

### 4.3 Modelo de conceptualización y estructuras de peones

DarkSquares explica que la memorización pura fracasa cuando la partida sale de teoría; lo duradero es un **modelo conceptual basado en 3 pilares**:

1. **Estructura de peones** (el mapa estratégico permanente).
2. **Actividad de piezas** (casillas fuertes, diagonales abiertas, alfil bueno/malo).
3. **Seguridad del rey** (enroques, agujeros de color, columnas abiertas).

**Marco de construcción en 5 pasos:**
1. Anclar el modelo a las estructuras de **tus propias aperturas**.
2. Mapear los **motivos tácticos típicos** a cada estructura.
3. Conectar cada estructura con sus **finales característicos**.
4. Anotar y repasar partidas **por estructura, no por lista de jugadas**.
5. Probar el modelo bajo presión de reloj y en partidas sin tablero.

**Estructuras clave recomendadas para el jugador de club:**
- **Clásicas (base):** *Carlsbad* (Gambito de Dama Variante del Cambio: ataque de minorías `b4-b5`), *Peón de Dama Aislado (IQP)*, *Cadena Francesa*, *Gambito de Dama Declinado (QGD)*, *Dragón Siciliano* y *Najdorf*.
- **Avanzadas adicionales:**
  - *Peones colgantes* (`c4+d4` o `c5+d5`): dinámicos si avanzan apoyados; débiles si se bloquean (clásicos Karpov–Kasparov).
  - *Stonewall* (`c3-d4-e3-f4`): cerrada, debilidad crónica en `e4` (casilla clara) y alfil malo `c1`; ataque en el flanco de rey con `Ce5`.
  - *Benoni* (cuña blanca `d5` vs. `c5-d6-e6`): asimétrica; blancas frenan `b5` y preparan `e5`, negras buscan columna `e` y casillas oscuras en `d4`.
  - *Anillo Maróczy* (`c4+e4` contra Siciliana): frena `d5` y ahoga el espacio negro; blancas cambian piezas activas y negras buscan `Cd7-e5`, presión sobre `c4` y ruptura `b5`.
  - *Erizo (Hedgehog)* (`a6-b6-d6-e6`): posición contenida con contrajuego latente esperando rupturas oportunas.

### 4.4 Métodos clásicos de maestros (Kotov, Tisdall, Soltis, Slótnik)

Recopilados en el libro gratuito ofrecido por DarkSquares (*Blindfold Chess Book*, 54 pp., MF Manuel López Michelone):

| Autor / Escuela | Nombre del método | Técnica práctica exacta |
|---|---|---|
| **Alexander Kotov** | *Parar donde empiezan las variantes* | Toma una partida comentada, reprodúcela hasta el momento crítico, **tapa los comentarios** y analiza todas las variantes solo en la cabeza como en torneo. Después compara con el libro. |
| **Jonathan Tisdall** | *Pasos firmes (Stepping Stones)* | Calcula hasta que la imagen empiece a emborronarse; **detente y reconstruye deliberadamente** el estado actual (qué piezas se movieron y dónde están). Cuando vuelve la nitidez, sigue calculando desde ese escalón firme. Tisdall también señaló que le resultaba más fácil seguir partidas **escuchándolas** que leyéndolas. |
| **Andrew Soltis** | *Una partida entera en la cabeza* | Recorrer una partida completa (ej. Piket vs. Anand, Ámsterdam 1993) sin tablero. **Tras cada jugada** revisa primero la estructura de peones y después las piezas por regiones del tablero (Soltis estima al menos 30 min para el ejercicio). |
| **MI Boris Slótnik** | *La progresión soviética* | Etapas graduadas usadas por entrenadores de la antigua URSS: notación y movimiento de piezas → resolver posiciones a ciegas → reproducir una partida entera sin tablero → jugar una partida a ciegas **contra el reloj**. |

### 4.5 Enfoques históricos: Koltanowski vs. Najdorf y Magnus Carlsen

DarkSquares compara dos escuelas reales de la élite a ciegas (documentadas también en Hearst & Knott):

| Aspecto | George Koltanowski (Memoria sistemática) | Miguel Najdorf (Cálculo y fuerza de élite) |
|---|---|---|
| **Récord simultáneo** | **34 tableros invicto** (Edimburgo, 1937): 24 victorias, 10 tablas, 0 derrotas (~13 h, **70.6 %** rendimiento, 29 % tablas, 9 en menos de 20 jugadas) | **45 tableros** (São Paulo, 1947): 39 victorias, 4 tablas, 2 derrotas (23 h 25 min, **86.6 %** rendimiento, 9 % tablas, ninguna corta) |
| **Aclaración histórica** | Su marca de **56 partidas** (San Francisco, 1960: 50+ =6 -0, 9 h, 10 s/jugada) fue **consecutiva, NO simultánea** | Ya había batido 40 tableros en Rosario (1943) intentando enviar noticia de vida a su familia en Polonia |
| **Técnica declarada** | Agrupaba tableros por apertura (los 5 primeros `1.e4`, los siguientes `1.d4`…). En las ~10 primeras jugadas repetía cada movimiento para reconstruir; después accedía por «memoria momentánea pura». Enseñaba geometría (cuadrantes, colores, rutas de caballo) antes de todo | Se apoyaba en fuerza de élite (top 5 mundial ~1948), visualización directa, cálculo profundo y jugar a ganar. Estimaba gestionar ~1.344 piezas y 3.688 casillas en sus planes iniciales de 42 tableros |
| **Lección para el jugador moderno** | Usa la estructura y el método de Koltanowski para **construir tu base** y evitar colapsos por carga cognitiva | Incorpora la mentalidad de cálculo hasta el final de Najdorf una vez tu mapa mental sea automático |

**Otros hitos citados en la plataforma:** Philidor (1783, 3 simultáneas), Morphy (1858, 8 simultáneas en París), Zukertort (1876, 16), Pillsbury (1902, 22 en Moscú), Réti (1925, 29), Alekhine (1933, 32 en Chicago: 19+ =9 -4), **Marc Lang** (2011, 46 en Sontheim: 25+ =19 -2), **Timur Gareyev** (2016, récord Guinness actual: **48 simultáneas** en Las Vegas sobre bicicleta estática, 35+ =7 -6 en ~19 h).

**Magnus Carlsen y la élite moderna:**
- En el torneo **Amber** (1993–2011), **Kramnik** ganó la sección a ciegas 9 veces (algunas compartidas), **Anand** fue el único en ganar rápida y a ciegas el mismo año (1997 y 2005), y **Carlsen** compartió el 1.º en 2009.
- En 2015 disputó simultáneas con reloj de 3 tableros (Sohn Conference, Nueva York) y 5 tableros en Viena (12 min para sus 5 tableros vs. 12 min cada rival), declarando que tras esa carga el Mundial de Blitz le parecería más sencillo y que **la verdadera dificultad no era la venda, sino el reloj** (y las jugadas irregulares de rivales más flojos).
- El **20 de enero de 2026** (ICE Barcelona), Carlsen y Nakamura empataron una partida a ciegas de 15 minutos (`1.Cf3` vs. Defensa Agincourt) con perpetuo de alfil.

---

## 5. Arquitectura de la app: los 7 niveles y el catálogo completo de ejercicios

### 5.1 Los 7 niveles con «línea de meta» verificable

Cada nivel termina con una habilidad medible que puedes comprobar antes de avanzar:

| Nivel | Nombre | Habilidad verificable (*clear finish line*) | Ejercicios principales |
|---|---|---|---|
| **1** | **Square Colors** (Color de casillas) | Decir si cualquier casilla es clara u oscura en **< 1 segundo** | `square-colors`, `same-color`, `diagonals`, `quadrants` |
| **2** | **Coordinates** (Coordenadas) | Nombrar cualquier casilla y localizarla por su nombre sin mirar (Blancas y Negras) | `coordinates` (Blancas y Negras) |
| **3** | **Piece Movements** (Movimientos de piezas) | Seguir un **caballo durante 3 jugadas** en tu cabeza | `knight-movement`, `knight-maze`, `bishop-movement`, `bishop-maze`, `knights-tour` |
| **4** | **Position Memory** (Memoria de posición) | Reconstruir una posición de memoria tras **30 segundos** | `position-memory` (+ intermediate/expert), `position-reconstruction`, `visualization` |
| **5** | **Blindfold Puzzles** (Puzzles a ciegas) | Resolver una táctica **solo desde la notación**, sin tablero | `attack-detection`, `attack-relations`, `puzzles` (+ advanced/expert), `blind-puzzle-moves`, `move-sequences`, `gaps` |
| **6** | **Limited Visibility** (Visibilidad limitada) | Jugar con piezas **atenuadas, discos planos o siluetas** | Partidas `/play` en modos `faded` / `silhouettes` / `disks` / `empty` |
| **7** | **Full Blindfold Games** (Partidas a ciegas) | Jugar una **partida completa en tablero vacío** | `/play` en modo `blind`/`hidden`, `endgames`, `famous-games`, voz offline |

### 5.2 Catálogo exhaustivo de ejercicios, rutas y medallas (Bronce / Plata / Oro)

Los siguientes datos combinan todas las rutas `/train/*` del sitio y los **umbrales exactos de medalla (Bronce / Plata / Oro)** extraídos de la configuración pública del cliente web de DarkSquares (`scoreCheck`: `best_score` en 60 s o codificado `aciertos + tiempo`, `best_correct` en rondas de 5, o `rating` ELO):

| # | Ejercicio (slug `/train/*`) | Qué entrena exactamente | Tipo de puntuación | Bronce / Plata / Oro | Acceso |
|---|---|---|---|---|---|
| 1 | **`square-colors`** | Responder clara u oscura en rondas de 60 s | `best_score` (60 s) | **15 / 23 / 32** | Gratis |
| 2 | **`same-color`** | Decidir si **dos casillas** comparten el mismo color (paridad comparada) | `best_score` (60 s) | **14 / 21 / 29** | Gratis |
| 3 | **`coordinates`** (Blancas) | Aparece un nombre (`f6`) y tocas la casilla en 60 s | `best_score` (60 s) | **24 / 28 / 32** | Gratis |
| 4 | **`coordinates?orientation=black`** | Lo mismo desde la perspectiva de **Negras** (`h` a la izquierda) | `best_score` (60 s) | **22 / 26 / 29** | Gratis |
| 5 | **`quadrants`** | Identificar a qué cuadrante (`a-d/1-4`, etc.) pertenece una casilla (60 s) | `best_score` (60 s) | **27 / 32 / 36** | Gratis |
| 6 | **`diagonals`** | Identificar casillas conectadas y las dos diagonales de una casilla | `best_score` (60 s) | **9 / 12 / 15** | Gratis |
| 7 | **`gaps`** (*Gap Counting*) | Aritmética mental: partir de una casilla, seguir 2–3 pasos (recta o caballo) y escribir dónde termina | `best_score` (aciertos/5 + tiempo) | **4/5 · 5/5 · 5/5 en ≤60 s** | Gratis |
| 8 | **`knight-movement`** | Detectar todos los saltos legales del caballo en tablero oculto | `best_score` (60 s) | **12 / 17 / 20** | Gratis |
| 9 | **`knight-maze`** | Guiar un caballo hasta una casilla objetivo a ciegas en saltos en L | `best_correct` (sobre 5) | **3 / 4 / 5** | Gratis |
| 10 | **`knights-tour`** | El Paseo del Caballo: visitar las 64 casillas una sola vez (enseña la **regla de Warnsdorff**) | Libre / puzzle | — | Gratis |
| 11 | **`bishop-movement`** | Visualizar rayos y destinos legales del alfil sin tablero | `best_score` (60 s) | **10 / 15 / 18** | Gratis |
| 12 | **`bishop-maze`** | Conducir un alfil a una casilla destino cambiando de diagonal (varios tramos) | `best_correct` (sobre 5) | **3 / 4 / 5** | Gratis |
| 13 | **`attack-detection`** | Dadas 2 piezas y sus casillas, decidir al instante si una ataca a la otra | `best_score` (60 s) | **9 / 14 / 17** | Gratis |
| 14 | **`attack-relations`** | Varias piezas nombradas **sin tablero**: trazar líneas y hallar todos los pares atacante-atacada | `best_correct` (sobre 5) | **3 / 4 / 5** (+ niveles *advanced* / *expert* en Pro) | Mixto |
| 15 | **`position-memory`** | Memorizar una posición (pocas piezas) y reconstruirla de memoria | `best_correct` (sobre 5) | **3 / 4 / 5** | Gratis |
| 16 | **`position-memory-intermediate`** | Memorizar **9 a 16 piezas en 60 segundos** y reconstruir | 5 sesiones en ruta | — | Pro |
| 17 | **`position-memory-expert`** | Memorizar **17 a 24 piezas en 120 segundos** y reconstruir | 5 sesiones en ruta | — | Pro |
| 18 | **`position-reconstruction`** | Ver una posición, **reproducir una secuencia corta en la cabeza** y reconstruir el tablero resultante (entrena la actualización) | `best_correct` (sobre 5) | **3 / 4 / 5** | Gratis |
| 19 | **`move-sequences`** | Una partida real dictada jugada a jugada **sin tablero**, seguida de **una pregunta** sobre la posición retenida | `best_score` | **6 / 8 / 9** | Gratis |
| 20 | **`visualization`** | Seguir una secuencia de jugadas en la cabeza y hallar la mejor jugada (fácil/media/difícil) | `rating` ELO | **1150 / 1350 / 1500** | Gratis |
| 21 | **`puzzles`** | Puzzles tácticos a ciegas (mates en 1–2, horquillas, clavadas, descubiertas) | `rating` ELO | **1000 / 1250 / 1400** | Gratis |
| 22 | **`puzzles-advanced`** | Puzzles intermedios con más piezas resueltos totalmente de memoria | `rating` ELO | — | Pro |
| 23 | **`puzzles-expert`** | Puzzles expertos **sin límite de piezas** (posiciones completas) | `rating` ELO | — | Pro |
| 24 | **`blind-puzzle-moves`** | Leer una táctica en **notación algebraica** y ejecutar la secuencia a ciegas | `best_score` (aciertos/5 + tiempo) | **4/5 · 5/5 · 5/5 en ≤30 s** | Mixto (intermedio/experto Pro) |
| 25 | **`endgames`** | Finales a ciegas: mates básicos (Dama, Torre) y biblioteca técnica (peones, torres, piezas menores) | Sesiones en ruta | Básicos: 2 sesiones · Técnicos: 5 sesiones | Mixto |
| 26 | **`famous-games`** | Reproducir a ciegas **120 partidas legendarias** (Morphy, Fischer, Tal, Kasparov, Carlsen…) con *quizzes* interactivos jugada a jugada | Libre / repaso | — | Mixto / Pro |

*(Nota: el contador `targets` de `gap_counting`, `blind_puzzle_moves` y `move_sequences` usa una función codificada `100000 * aciertos + (99999 - 10 * segundos)` para desempatar primero por aciertos y después por menor tiempo total.)*

### 5.3 La ruta guiada interna (progresión y desbloqueos Free vs. Pro)

La ruta secuencial del código web de DarkSquares encadena los ejercicios en este orden pedagógico exacto (con requisitos de sesión para avanzar y desbloqueo por medalla de **Bronce** en los retos por puntos):

1. `square_color` → 2. `quadrants` → 3. `coordinate_white` → 4. `coordinate_black` → 5. `diagonals` → 6. `position_memory` (+ 7. `memory_intermediate` [Pro, 5 ses.] + 8. `memory_expert` [Pro, 5 ses.]) → 9. `knight_movement` → 10. `knight_maze` → 11. `bishop_movement` → 12. `bishop_maze` → 13. `attack_detection` → 14. `attack_relations` (+ 15. `advanced` [Pro, 5 ses.] + 16. `expert` [Pro, 5 ses.]) → 17. `position_reconstruction` → 18. `visualization_puzzle` → 19. `blindfold_puzzle` (+ 20. `blind_moves_intermediate` [Pro, 5 ses.] + 21. `blind_moves_expert` [Pro, 5 ses.]) → 22. `endgames_basics` (2 ses., Gratis) + 23. `endgames_technical` (5 ses., Pro) → 24. `first_game` (vs. IA) → 25. `disks_game` (modo discos) → 26. `empty_board_game` (tablero vacío) → 27. `blindfold_game` (1 partida ciega) → 28. `blindfold_master` (5 partidas ciegas) → 29. `voice_play` (partida a ciegas por voz; 1/día gratis, ilimitado Pro).

**Clave de diseño UX:** los pasos Pro están intercalados como «ramas opcionales» (`requiresPro`) que **no bloquean el avance lineal gratuito** al siguiente hito.

### 5.4 Los 10 ejercicios clásicos de los maestros

Del artículo *10 Classic Drills Masters Use to Train Blindfold Visualization*:

1. **Identificación de colores de casillas** (5–10 min/día, <1 s).
2. **El Paseo del Caballo (*Knight's Tour*)** (desde `1` hasta `64` en tablero → meta inicial de 50 sin encerrarse → luego verbalizado a ciegas).
3. **Finales de rey y peón** (oposición, casillas clave, carreras).
4. **Estudios de finales a ciegas**.
5. **Recorridos de una sola pieza (*piece tours*)** anunciando cada parada en voz alta.
6. **Visualización por cuadrantes**.
7. **Memorización de diagonales**.
8. **Reconstrucción de posiciones reales**.
9. **Nombrado de coordenadas desde ambos bandos**.
10. **Visualización de secuencias de apertura** (5–15 jugadas de memoria).

---

## 6. Juego a ciegas progresivo, voz, IA y gamificación

### 6.1 Modos de visibilidad gradual del tablero

DarkSquares resuelve el salto al vacío entre jugar normal y jugar a ciegas degradando progresivamente lo que ves en pantalla. En su página `/play` describe **5 niveles activos de visibilidad** (el cliente web incluye etiquetas internas para `Full`, `Minimal`/`Faded`, `Silhouettes`, `Disks`, `Empty`, `Hidden`/`Blind`):

| Escalón | Modo | Qué ve el jugador | Qué entrena |
|---|---|---|---|
| 1 | **Full** (Completo) | Tablero y piezas normales | Referencia inicial / aprendizaje |
| 2 | **Faded / Silhouettes** (Atenuadas / Siluetas) | Piezas semitransparentes o siluetas monocromas sin detalle interno | Reduce dependencia de colores e iconos |
| 3 | **Disks** (Discos planos) | Todas las piezas se muestran como **discos sin tipo** (solo ocupación) | Obliga a recordar *qué pieza* ocupa cada casilla |
| 4 | **Empty** (Cuadrícula vacía) | Solo el tablero vacío con sus 64 casillas (que puedes rellenar de memoria) | Elimina la ocupación visual; mantiene la geometría |
| 5 | **Blind / Hidden** (Totalmente en blanco) | Sin piezas ni referencias visuales; pura notación o voz | Juego a ciegas completo (*Pure Blindfold*) |

### 6.2 IA Stockfish, modo estricto, Lichess y modo amigo

- **8 niveles de Stockfish:**
  - *Gratis (1–5):* Principiante (~1000), Fácil (~1200), Novato (~1400), Intermedio (~1600), Avanzado (~1800).
  - *Pro (6–8):* Experto (~2000), Maestro (~2200), Gran Maestro (~2500+).
- **Modo estricto (*Strict Mode*):** prohíbe revelar el tablero durante la partida. Solo las partidas estrictas desde la posición inicial estándar cuentan para los logros *Pure Blindfold* (`pure_blindfold_first`: ganar 1 partida sin mirar jamás; `pure_blindfold_5`: 5; `pure_blindfold_25`: 25).
- **Integración con Lichess:** conecta cuenta gratuita para jugar a ciegas contra rivales humanos reales y retomar partidas en curso.
- **Jugar con un amigo:** crear o unirse a una partida con enlace/sala (simplificado en una actualización reciente de Android).
- **Historial y repaso:** toda partida terminada se guarda para reproducirla jugada a jugada, compartirla y detectar en qué jugada exacta divergió el tablero mental.

### 6.3 Control por voz offline y modos de entrada

Tres modos de entrada combinables: **tocar casillas**, **escribir notación algebraica** (`e4`, `Nf3`, `O-O`) o **hablar por voz**.

- **Reconocimiento de voz 100 % en el dispositivo (*on-device*):** sin conexión y sin enviar audio a servidores.
- **Manos libres total:** el usuario dice la jugada en voz alta y la app **narra verbalmente la respuesta del motor**, permitiendo entrenar caminando o en el transporte público sin mirar ni tocar la pantalla.
- *Limitación honesta frente a Verbal Chess:* la navegación por menús de la app no es 100 % por voz; solo las jugadas y respuestas.

### 6.4 Gamificación, retención y métricas

- **Medallas por reto:** Bronce, Plata y Oro con umbrales explícitos.
- **XP, rachas diarias, monedas y tienda de avatares** (18 avatares desbloqueables con monedas ganadas entrenando en la versión Android reciente).
- **40+ logros y 10 rangos** (destacando *True Blindfold*, *Mind's Eye*, *Pure Visualizer*, rachas de días y victorias contra Stockfish nivel 8).
- **Tablas de clasificación globales** por ejercicio.
- **Regla de carga óptima (70 %):** ajusta la dificultad para acertar alrededor del **70 %** de los intentos. Si clavas 8 semijugadas, sube a 9; si bajas del 50 %, retrocede para consolidar.

---

## 7. Rutinas, planes de entrenamiento y finales a ciegas

### 7.1 Los 3 benchmarks semanales para medir el progreso real

DarkSquares advierte **no medir a diario** (el cansancio y el sueño meten ruido), sino **1 vez por semana** con tres pruebas sin equipamiento especial:

1. **Velocidad de color de las 64 casillas:** nombrar en voz alta el color de todas las casillas por columnas (`a1 oscura, a2 clara… h8`).
   - *Principiante:* 2–3 min con errores. · *Luz verde:* **< 60 segundos con 0 errores**.
2. **Paseo mental del caballo (`a1 → h8`):** llegar en saltos legales verbalizando cada casilla sin mirar tablero.
   - *Luz verde:* **< 2 minutos sin retroceder por jugada ilegal**.
3. **Longitud de partida a ciegas** (contra IA nivel 1–2 en modo vacío): contar jugadas antes del primer error ilegal o pérdida del hilo.
   - *Escalera:* **5 jugadas** (principiante) · **15** (intermedio) · **30** (avanzado) · **partida completa** (experto).

### 7.2 Rutinas diarias escalonadas (15, 20 y 25 minutos)

| Nivel | Calentamiento | Bloque principal | Cierre y criterio de paso |
|---|---|---|---|
| **Principiante (15 min)** | **3 min:** ojos cerrados; recorrer columna `a`, fila 1, diagonal `a1–h8` y señalar `e4, d5, g3` | **10 min:** Color de casillas (5 min, meta 30/min) + Coordenadas (5 min, meta 90 % precisión) | **2 min:** caballo en `e4` (8 saltos), alfil en `c1`, torre en `a1`. **Pasa a intermedio** con 95 % en color a 40/min |
| **Intermedio (20 min)** | **3 min:** 20 coordenadas ≥90 % + ruta mental de caballo `a1 → h8` | **15 min:** Memoria de posición 7 piezas con 20 s de estudio (5 min) + apertura familiar 10 jugadas a ciegas (5 min) + 5 puzzles de 2 jugadas a ciegas (5 min) | **2 min:** registrar dónde bajó la precisión. **Pasa a avanzado** con 10 jugadas de apertura (<2 errores) y ≥80 % en puzzles de 2 jugadas |
| **Avanzado (25 min)** | **5 min:** reconstruir medio juego de 10 piezas (30 s) + 3 tácticas de 2 jugadas (≥90 %) | **18 min:** cálculo de 2 candidatas × 3 jugadas (6 min) + partida parcialmente ciega 5-revelar-3 (6 min) + final `R+P vs R` o `T+P vs T` completo a ciegas (6 min) | **2 min:** identificar causa del primer error (fatiga, n.º piezas o profundidad) |

**Reglas de adaptación:**
- *Días con poco tiempo:* recorta el bloque central a la mitad, pero **mantén calentamiento y cierre**. Fallar 1 día no frena; fallar 4 seguidos sí.
- *Estancamiento (2 semanas):* baja un escalón, domina la variante difícil ahí y vuelve a subir.
- *Post-torneo y descanso:* 1–2 días de descanso por semana; tras torneo solo calentamiento y cierre.
- *Diario de 3 líneas:* fecha/nivel + 1 métrica + 1 observación concreta (*«perdí al rey en jugada 7»*, *«confusión de color en diagonales»*).

### 7.3 Plan de los primeros 30 días (4 semanas)

| Semana | Foco | Tareas diarias | Métrica de éxito |
|---|---|---|---|
| **Días 1–7** | Familiaridad del tablero (Niveles 1–2) | 10–15 min: recitar posición inicial, 50 casillas aleatorias (color + coordenada), visualizar los 4 cuadrantes de 16 casillas | **95 %** de precisión en 20 casillas aleatorias (<1 s) |
| **Días 8–14** | Seguimiento de 1 pieza (Nivel 3) | 15 min: calentamiento + 20 rutas de caballo (`e4-f6-d5-e3…`) + rutas de alfil verificando color + memoria de 4 piezas (30 s) | Secuencias de **5 jugadas con 0 errores** |
| **Días 15–21** | Memoria de posición y puzzles (Niveles 4–5) | 15–20 min: reconstruir 6 piezas (bajar de 30 s a 20 s) + pares de semijugadas mentales (+1 ply/semana) + 5 puzzles ciegos de 4–8 piezas | Reconstruir **10 piezas** y acertar **4/5 puzzles** |
| **Días 22–30** | Primeras partidas a ciegas (Niveles 6–7) | 20 min: partidas con visibilidad limitada (ocultar primero peones y torres, luego todo salvo reyes y damas) → 1 partida ciega completa de voz/IA → repasar mentalmente la partida previa y detectar el punto exacto de fallo | Terminar **1–2 partidas ciegas** con **< 3 errores de seguimiento** |

*Expectativa realista global:* en **2–3 semanas** mejora la claridad mental; para jugar partidas completas sencillas a ciegas hacen falta **2–3 meses** (o 2–4 meses) de práctica diaria de 15–20 min; partidas sólidas de 30+ jugadas suelen requerir **3–6 meses**.

### 7.4 Protocolo de visión de tablero en 7 pasos y ritual pre-jugada

Del artículo *Board Vision in Chess: Drills to Instantly See Every Square*:

1. **Coordenadas y colores** (5–10 min/día desde ambos lados).
2. **Rutas de caballo, alfil y torre** (10–15 min).
3. **Ritual de escaneo pre-jugada** (en partidas ≥15 min):
   - *¿Qué amenaza mi rival en 1 jugada (jaques, capturas, mates, horquillas)?*
   - *¿Cuáles son las jugadas forzadas de ambos bandos (CCT)?*
   - *¿Qué piezas o casillas están sueltas o sobrecargadas (contar atacantes vs. defensores)?*
   - Registrar los errores propios en notas con la etiqueta `board vision miss` y reconstruir el paso omitido.
4. **Táctica con conciencia de todo el tablero** (10–20 puzzles/día aplicando el escaneo de 3 preguntas antes de resolver y nombrando el motivo en voz alta después).
5. **Visualización por audio** (10 min): grabar una partida corta (10–15 jugadas) leyendo cada jugada en voz alta con **2–3 segundos de silencio** entre ellas; seguirla sin tablero y rebobinar al último punto seguro si te pierdes.
6. **Secuencias cortas de 3 jugadas**: cerrar los ojos, sostener la imagen final 5–10 s nombrando casillas clave y luego comparar en tablero.
7. **Mini-partidas a ciegas**: empezar por finales simples (`R+P vs R`) y en tiempos muertos (transporte/colas) arrancar una partida mental con una apertura inusual (p. ej. `1.c3`) para ambos bandos.

### 7.5 Entrenamiento de finales a ciegas (oposición, Lucena, Philidor, regla del cuadrado)

DarkSquares destaca que **entrenar finales a ciegas rinde más que estudiar aperturas**, porque *reducir el material a la mitad suele dividir la dificultad mental por cuatro*, obliga a precisión exacta en coordenadas y está repleto de *chunks* potentes.

**Patrones esenciales obligatorios:**
- **Rey y peón vs. Rey (Oposición):**
  - *Oposición directa:* ej. `Re4` vs `Re6` (quien NO mueve la conserva).
  - *Oposición distante:* número **impar** de casillas vacías entre ambos reyes (3, 5 o 7), ej. `Re2` vs `Re6`.
  - Mantener el rey **delante del peón** hacia las casillas clave.
- **Posición de Lucena (técnica ganadora):**
  1. Cortar al rey rival por **1 columna** con tu torre antes de avanzar.
  2. Llevar tu rey delante del peón en la 7.ª fila.
  3. **Construir el puente en la 4.ª fila** (`Tc4`/`Td4`).
  4. Sacar al rey bajo el escudo de la torre y coronar. *(Repasar 8–10 jugadas mentalmente).*
- **Posición de Philidor (técnica de tablas):**
  1. Colocar la torre defensora en su **3.ª fila** (`a6–h6` defendiendo con negras) para impedir pasar al rey.
  2. Mantener el rey defensor delante de la columna del peón.
  3. Cuando el peón avance a la 6.ª fila, bajar la torre **detrás del peón** y dar jaques continuos.
  4. Entrenar **ambos bandos** (defender y presionar).
- **Regla del cuadrado (carreras de peones):**
  - Ej. peón en `a4`: distancia a `a8` = **4 jugadas** → visualiza el cuadrado `a4-a8-e8-e4`. Si el rey enemigo está dentro (o entra en su turno), lo alcanza; si no, corona.
- **Otros básicos:** finales de alfiles de distinto color y peón de torre equivocado (tablas).
- **Progresión semanal:** Semanas 1–2 (`R+P vs R` y oposición) → 3–4 (carreras de 2 peones) → 5–6 (`Lucena` y `Philidor`) → 7+ (finales mixtos). Micro-rutina diaria sugerida: 5 min oposición (mañana) + 10 min Lucena/Philidor (mediodía) + 5 min regla del cuadrado (tarde).
- **6 errores típicos en finales a ciegas:** deriva de coordenadas, abstracción prematura, sostener la posición base y varias variantes a la vez, confiar demasiado en patrones conocidos, fatiga e interferencia de un tablero físico visible.

### 7.6 Punto de entrada recomendado según nivel ELO

| ELO estimado | Foco prioritario |
|---|---|
| **< 800** (principiante) | Color de casillas y coordenadas. **No intentar partidas completas todavía.** |
| **800–1200** (casual) | Rutas de piezas y finales básicos a ciegas (`R+D vs R`). |
| **1200–1600** (club) | Puzzles tácticos sin tablero y partidas cortas a ciegas semanales. |
| **1600–2000** (torneo) | Partidas completas a ciegas vs. IA y análisis desde memoria para hallar lagunas de cálculo. |
| **2000+** (avanzado) | Resistencia a 20+ *plies*, análisis con ojos cerrados y simultáneas cortas. |

---

## 8. Los 9 errores más comunes y los 5 cambios de mentalidad

### Los 9 errores que frenan el progreso a ciegas

1. **Sobreestimar la memoria secuencial:** intentar aprender listas de jugadas en vez de construir un modelo espacial interactivo.
2. **Ignorar la visualización estructurada:** saltarse color/coordenadas/diagonales y chocar contra un muro en el medio juego.
3. **Practicar sin un plan estructurado:** saltar al azar entre ejercicios; conviene **1 meta medible por ciclo de 20 días**.
4. **Descuidar el análisis:** repetir rápido sin analizar tras la partida no mejora la calidad del cálculo, solo la velocidad.
5. **Jugar con prisa:** la velocidad multiplica errores de seguimiento. Alternar **90+30** (rigor y reconstrucción) con **10+5** (eficiencia).
6. **Ignorar la fatiga física y mental:** el ajedrez a ciegas agota la corteza prefrontal; respetar un **tope de ~90 min** en sesiones largas y hacer pausas.
7. **Falta de feedback y verificación:** entrenar sin comprobar qué pieza falló refuerza hábitos erróneos. (En el primer mes conviene tener un tablero de respaldo solo para cuando estés *realmente* perdido; cada vistazo es un dato diagnóstico).
8. **Confundir táctica con comprensión estratégica:** leer partidas comentadas **sin tablero** obliga a prestar atención al plan y a la estructura, no solo a los golpes tácticos.
9. **No medir el progreso en el tiempo:** sin métricas semanales (velocidad de color, ruta de caballo, jugadas limpias contra un nivel fijo de IA), la práctica se convierte en ritual sin dirección.

### Los 5 cambios de mentalidad clave

1. **Aceptar lo desconocido:** asumir que el primer mes será incómodo y que perder el hilo es parte del dato diagnóstico, no señal de falta de talento.
2. **Visualizar con mapa, no con perfección:** aceptar que la claridad total sobre las 64 casillas es una fantasía; basta precisión en el sector crítico y esqueleto estructural en el resto.
3. **Confiar en la intuición entrenada (regla de los 5 segundos):** si una jugada «huele bien» en 5 segundos y encaja con motivos conocidos, juégala; si notas niebla + tensión, frena y reconstruye.
4. **Gestionar la presión con el protocolo de reinicio de 30 segundos:**
   - Di tu última jugada **en voz alta**.
   - Haz **3 respiraciones lentas**.
   - Visualiza **solo la estructura de peones**.
   - Nombra **una amenaza inmediata del rival**.
5. **Aprendizaje continuo guiado por el registro de errores:** registra el **tipo** de fallo (color, ruta de caballo, diagonal de alfil, captura olvidada), haz una **revisión mensual de 30 minutos** para atacar el error más frecuente, y **marca siempre el punto de primera divergencia** (a menudo 3 jugadas antes del error grave).

---

## 9. Comparativa con otras apps y plataformas de visualización

Resumen fiel a las comparativas publicadas por DarkSquares (que incluyen explícitamente dónde es **mejor** cada competidor):

| Plataforma | Precio | Enfoque principal | Lo que hace mejor que DarkSquares | Ventaja diferencial de DarkSquares |
|---|---|---|---|---|
| **Lichess** | Gratis (open source) | Suite completa de ajedrez + interruptor *Blindfold* | Torneos, explorador de aperturas, partidas online, gratis sin límites | Escalera de 7 niveles, 5 modos de visibilidad gradual, ejercicios de memoria/rutas |
| **Chess.com** | Gratis + suscripciones | Hub todo en uno (200M+ usuarios) | Comunidad enorme, cursos de aperturas/estrategia/finales | Currículo dedicado de visualización y pago único sin suscripción |
| **Don't Move Until You See It** | Curso gratis + \$15/mes o \$150/año | Metodología, podcast diario y coaching grupal (avalado por IM John Bartholomew y GM Noel Studer) | Metodología conceptual más profunda, coach humano real y Q&A, podcast diario sin pantalla, 1100+ módulos | Partidas completas a ciegas vs. Stockfish, voz integrada y pago único (€39) sin suscripción |
| **Chessvis** | Gratis + \$3.99/mes, \$29.99/año o \$99.99 perpetuo | Puzzles visualizados (+1 M), *Who's Guarding Whom*, importa partidas propias | Biblioteca masiva de >1 M puzzles e importación de partidas de Lichess/Chess.com | Empieza desde cero (colores/coordenadas) y degrada gradualmente la opacidad del tablero |
| **Listudy** | Gratis (open source) | *Blind Tactics* + estudio de aperturas con SRS | **Control deslizante de *plies* ocultos** en táctica ciega + entrenamiento de aperturas con SRS | Ruta completa desde cero, partidas a ciegas vs. IA y visibilidad gradual |
| **Shingan Chess** | Gratis con anuncios (monedas quitan ads) | Dojo de visión de tablero con rangos *Kyu* | *Knight's Tour*, *FEN Reconstruction*, feed comunitario y metáfora de rangos *Kyu* | Sin anuncios en ejercicios, modos de visibilidad gradual y voz |
| **Verbal Chess** | \$0.99/mes, \$4.99/año o \$14.99 perpetuo | App **100 % controlada por voz** (menús y jugadas) | Manos libres total incluso para navegar la interfaz y partidas por voz vs. humanos | Construye la habilidad paso a paso antes de jugar a ciegas |
| **Chess Vision Trainer** | 3 ejercicios gratis + suscripción Pro | Entrenamiento **sin mostrar nunca el tablero** | Escalera explícita de mates a ciegas (`R+D`, `R+T`, `R+A+A`, `R+P`) | Rampa progresiva de visibilidad y pago único sin suscripción |

*Observación clave:* **ninguna app de visualización cubre bien el entrenamiento de aperturas con repetición espaciada** (excepto *Listudy*), ni integra análisis de las propias partidas del jugador con drills de visualización (solo *Chessvis* importa partidas).

---

## 10. Ideas y blueprint de adaptación para ChessOpennings

`ChessOpennings` ya cuenta con una infraestructura técnica excepcional que permite integrar lo mejor de DarkSquares **sin necesidad de construir otra app** ni añadir dependencias pesadas:

| Capacidad ya existente en `ChessOpennings` | Archivos clave actuales |
|---|---|
| Tablero SVG/interactivo propio con flechas y estilos por casilla | `src/components/ChessBoard.tsx`, `src/engine/boardArrows.ts` |
| **12.000 puzzles reales de Lichess** + visor | `src/components/LichessPuzzlesView.tsx` |
| Motor **Stockfish 19 NNUE WASM** + `What-If` | `src/engine/stockfishService.ts`, `src/engine/whatIfEngine.ts` |
| Síntesis de voz en español (4 voces) + narrador | `src/engine/speechNarrator.ts`, `src/engine/moveNarrator.ts` |
| **32 aperturas enriquecidas**, celadas y **estructuras de peones** | `src/components/OpeningTrainerView.tsx`, `src/components/TrapDrillModal.tsx`, `src/components/PawnStructuresView.tsx` |
| **Finales**, **Fundamentos**, **Reto diario**, **SRS y rachas** | `src/components/EndgamesView.tsx`, `src/components/FundamentalsView.tsx`, `src/components/DailyWorkoutView.tsx`, `src/engine/srsEngine.ts` |

### 6 módulos / mejoras de alto impacto inspirados en DarkSquares

1. **Selector de visibilidad gradual en `ChessBoard.tsx` (bajo esfuerzo · altísimo valor):**
   - Añadir un prop opcional `visibilityMode: 'full' | 'faded' | 'disks' | 'empty' | 'blind'`:
     - `faded`: opacidad `0.25` en las piezas.
     - `disks`: renderizar círculos lisos del color del bando (sin silueta de pieza).
     - `empty`: ocultar todas las piezas pero conservar casillas y coordenadas (permitiendo rellenar o jugar de memoria).
     - `blind`: ocultar tablero y operar solo por notación / audio.
   - Reutilizable de golpe en **Puzzles Lichess**, **Entrenador de Aperturas**, **Finales** y **Celadas**.

2. **«Puzzles a ciegas con *plies* ocultos» (fusión DarkSquares + Listudy) en `LichessPuzzlesView.tsx`:**
   - Aprovechar los 12.000 puzzles reales de Lichess añadiendo un conmutador **«Modo Visualización (+1 / +2 / +3 *plies* ocultos)»** (tomando el *ply slider* de Listudy que DarkSquares elogia en su comparativa) o modo **«Mirada de 15 s → Ocultar → Resolver»**.
   - Encaja directamente con la lección de **CCT + escaneo de seguridad**.

3. **Nueva pestaña o curso «Visualización & Cálculo» (los 8 micro-drills esenciales):**
   - Reutilizando `ChessBoard.tsx` y `chess.js`, crear módulos deterministas de 60 segundos con medallas Bronce/Plata/Oro y opción de **Blancas / Negras**:
     1. *Color de casilla* (con píldora didáctica de la regla de paridad / `ACE-G`).
     2. *¿Mismo color?* (comparación de 2 casillas).
     3. *Coordenadas* (Blancas y Negras, meta < 1 s).
     4. *Cuadrantes y Diagonales* (regla `|Δcol| = |Δfila|`).
     5. *Saltos y laberinto del caballo* (regla «1 y 2», filtro de color y rectángulo `2×3`).
     6. *Detección y relaciones de ataque* (2 piezas → *¿quién ataca a quién sin tablero?*).
     7. *Memoria de posición (glimpse test)*: usando **posiciones reales** extraídas de nuestras propias 32 aperturas y 12.000 puzzles (jamás aleatorias, siguiendo Chase & Simon 1973), más escaneo fijo y los 3 *checksums* (material, peones por columna, color de alfiles).
     8. *Seguimiento de secuencias + Quiz del Cementerio*: dictar 5–10 jugadas con `speechNarrator.ts` (pausa de 2–3 s entre jugadas) y preguntar *«¿qué pieza está en `f7`?»* o *«¿qué piezas están en el cementerio?»*.

4. **Modo «Audio / Sin mirar» en `OpeningTrainerView.tsx` y `EndgamesView.tsx`:**
   - Ya tenemos **4 voces en español** (`speechNarrator.ts`). Añadir un modo **«Entrenar con voz / sin tablero»** para repasar líneas de apertura dominadas (p. ej. 6–10 jugadas) con pausas configurables de 2–3 s y verbalización del *delta* (*«alfil a c4, presiona f7»*), enlazando con el **método de Kotov** (*«tapa la línea donde empiezan las variantes»*) y **Tisdall** (*pasos firmes*).
   - En `EndgamesView.tsx`, añadir un filtro/insignia de **finales a ciegas esenciales** (*Oposición*, *Lucena*, *Philidor*, *Regla del cuadrado*) usando el modo `disks` o `empty`.

5. **Ritual de escaneo CCT + «Cementerio» en `OpeningTrainerView.tsx` y `TrapDrillModal.tsx`:**
   - Antes de revelar la solución en celadas/puzzles, ofrecer un *check* rápido guiado en 3 botones (**Jaques · Capturas · Amenazas / Pieza suelta**) que eduque el reflejo de las 2 señales tácticas de la Lección 8 (*LPDO* + *alineaciones*).
   - Mostrar (u ocultar como reto) un contador de **piezas capturadas («cementerio») en vez de piezas vivas**, reforzando el hábito de la Lección 7.

6. **Integración en `DailyWorkoutView.tsx` y métricas de diagnóstico:**
   - Añadir un bloque opcional de **3–5 minutos de calentamiento de visualización** al inicio del entrenamiento diario (p. ej. 1 min de color/coordenadas + 2 min de secuencia de audio o ruta de caballo), siguiendo el modelo de rutinas de 15–20 min y *interleaving* (práctica intercalada) con **seguimiento semanal de los 3 benchmarks** (color de 64 casillas, paseo mental `a1→h8`, jugadas limpias en secuencia).
   - **Diferencial único frente a DarkSquares y Chessvis:** al integrar `MyGameView.tsx` con visualización, `ChessOpennings` podría extraer posiciones reales de las **propias partidas de Lichess/Chess.com del usuario** para el *glimpse test*, los *puzzles de +2 plies* y el *quiz del cementerio*, cubriendo el hueco que hoy ninguna de las apps comparadas resuelve de forma unificada.

---

*Fuentes consultadas el 1 de enero de 2027:* `darksquares.net` (`/`, `/play`, `/about`, `/press`, `/train`, `/train/*`), las 8 lecciones en `/learn/method/*`, las guías `/learn/blindfold-chess`, `/learn/chess-visualization`, `/learn/chess-memory-training`, `/learn/chess-coordinates`, `/learn/chess-notation`, `/learn/chess-tactics`, `/learn/blindfold-chess-book`, 18 artículos técnicos de `/blog/*`, 8 comparativas (`/compare/*` y `/blog/*`), la ficha oficial de Google Play ES (`com.indiefoundry.darksquares`) y las definiciones públicas de ruta y retos del cliente web de DarkSquares.
