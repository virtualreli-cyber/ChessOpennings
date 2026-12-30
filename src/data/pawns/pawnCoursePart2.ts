import type { FundamentalChapter } from '../../types/fundamentals';

/**
 * Curso Completo de Estructuras de Peones — Parte 2 (Capítulos 3 al 5 · Secciones 9 a 22 · 28 Lecciones):
 * - Capítulo 3 (Intermedio): Estructuras de 1.e4 y Siciliana (Secciones 9–12)
 * - Capítulo 4 (Avanzado):   Estructuras indias, cerradas y de flanco (Secciones 13–19)
 * - Capítulo 5 (Maestría):   Temas universales y maestría práctica (Secciones 20–22)
 *
 * Cada sección incluye:
 * - Lección de teoría con Slide 1 de esqueleto puro interactivo (isSkeletonSlide: true) y Slide 2
 *   con partida/plan modelo a piezas completas y demoMoves animados paso a paso.
 * - Lección práctica con 3 ejercicios guiados a piezas completas, respuestas automáticas y errores típicos.
 *
 * Todos los FEN, jugadas UCI, flechas y respuestas han sido validados automáticamente con chess.js.
 */
export const PAWN_CHAPTERS_PART2: FundamentalChapter[] = [
  {
    "number": 3,
    "title": "Estructuras de 1.e4 y Siciliana",
    "levelLabel": "Intermedio",
    "accentColor": "#7C3AED",
    "bannerGradient": "from-[#6D28D9] to-[#9333EA]",
    "sections": [
      {
        "id": "pawn-s9",
        "number": 9,
        "chapterNumber": 3,
        "title": "Siciliana abierta: el peón retrasado de d6 y la casilla d5",
        "summary": "Domina el verdadero corazón de la Defensa Siciliana abierta: cuándo el peón de d6 es una debilidad explotable, cuándo d5 se convierte en agujero eterno y cómo preparar f4-f5 o la liberación …d5.",
        "lessons": [
          {
            "id": "pawn-s9-t1",
            "sectionId": "pawn-s9",
            "kind": "theory",
            "title": "Esqueleto y plan modelo: d6 retrasado, f4-f5 y …d5",
            "subtitle": "Cuándo d5 es agujero real y cómo castigar una ruptura f5 prematura",
            "theorySteps": [
              {
                "fen": "6k1/pp3ppp/3pp3/8/4PP2/8/PPP3PP/6K1 w - - 0 1",
                "orientation": "w",
                "headline": "Esqueleto de la Siciliana abierta: d6 retrasado y la batalla por d5",
                "explanation": "Tras el trueque inicial …cxd4, las blancas conservan el peón central de e4 y más espacio, mientras las negras se quedan con dos peones centrales (d6 y e6) y la columna c semiabierta. Mientras el peón negro siga en e6, vigila d5 y evita que sea un agujero libre; por eso las blancas preparan f4-f5 para desviar e6 y conquistar d5, mientras las negras preparan …d5 para borrar su peón retrasado de golpe.",
                "tip": "Matiz de maestro: con el peón negro en e6, d5 está controlada. Solo se convierte en agujero definitivo cuando el peón de e abandona e6 (por …e5 o tras f5 …exf5).",
                "isSkeletonSlide": true,
                "arrows": [
                  {
                    "from": "f4",
                    "to": "f5",
                    "brush": "blue"
                  },
                  {
                    "from": "d6",
                    "to": "d5",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "d6",
                    "brush": "red"
                  },
                  {
                    "square": "d5",
                    "brush": "green"
                  },
                  {
                    "square": "e6",
                    "brush": "yellow"
                  },
                  {
                    "square": "e4",
                    "brush": "blue"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "d5",
                    "tone": "green"
                  },
                  {
                    "square": "d6",
                    "tone": "red"
                  },
                  {
                    "square": "c5",
                    "tone": "yellow"
                  },
                  {
                    "square": "e5",
                    "tone": "yellow"
                  },
                  {
                    "square": "c4",
                    "tone": "blue"
                  },
                  {
                    "square": "c3",
                    "tone": "blue"
                  },
                  {
                    "square": "d4",
                    "tone": "purple"
                  },
                  {
                    "square": "d3",
                    "tone": "purple"
                  }
                ]
              },
              {
                "fen": "r2q1rk1/pp2bppp/2bppn2/8/3BPP2/2N5/PPP1B1PP/R2Q1R1K w - - 3 12",
                "orientation": "b",
                "headline": "Plan modelo: por qué f5 sin controlar e5 entrega el centro a …d5",
                "explanation": "Con las piezas sobre el esqueleto, el momento lo es todo. Las blancas deben conservar Cc3 y el alfil de ataque y buscar f5 solo cuando controlen e5; si se precipitan con 12.f5? dejando e5 libre y el alfil de d4 suelto, las negras castigan con …e5, eliminan e4 con …Cxe4 y ejecutan la ruptura liberadora …d5 con ventaja estructural. Con negras, conserva el alfil de c6: es el motor de …d5.",
                "tip": "Error típico de club: empujar f5 «porque es la ruptura temática» sin vigilar e5, o jugar …d5 sin apoyo de Ac6, Cf6 y Dc7.",
                "lastMove": [
                  "d7",
                  "c6"
                ],
                "arrows": [
                  {
                    "from": "f4",
                    "to": "f5",
                    "brush": "red"
                  },
                  {
                    "from": "e6",
                    "to": "e5",
                    "brush": "green"
                  },
                  {
                    "from": "c6",
                    "to": "e4",
                    "brush": "blue"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "e5",
                    "brush": "green"
                  },
                  {
                    "square": "d4",
                    "brush": "yellow"
                  },
                  {
                    "square": "d6",
                    "brush": "blue"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "e5",
                    "tone": "green"
                  },
                  {
                    "square": "d5",
                    "tone": "yellow"
                  }
                ],
                "demoMoves": [
                  {
                    "uci": "f4f5",
                    "caption": "12.f5?: ruptura temática pero prematura. Nadie en el campo blanco controla e5 y el alfil de d4 queda expuesto.",
                    "arrows": [
                      {
                        "from": "e6",
                        "to": "e5",
                        "brush": "green"
                      },
                      {
                        "from": "c6",
                        "to": "e4",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "f5",
                        "brush": "red"
                      },
                      {
                        "square": "e5",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "uci": "e6e5",
                    "caption": "12…e5!: las negras ganan un tiempo sobre el alfil de d4. Aunque dejan d5 sin peón, ya preparan borrar ese problema con …Cxe4 y …d5.",
                    "arrows": [
                      {
                        "from": "e5",
                        "to": "d4",
                        "brush": "green"
                      },
                      {
                        "from": "f6",
                        "to": "e4",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "e5",
                        "brush": "green"
                      },
                      {
                        "square": "d4",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "uci": "d4e3",
                    "caption": "13.Ae3: el alfil retrocede a la casilla debilitada por f4 y deja desprotegido el centro.",
                    "arrows": [
                      {
                        "from": "f6",
                        "to": "e4",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "e4",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "uci": "f6e4",
                    "caption": "13…Cxe4!: primero cae el peón de e4 que frenaba …d5. Tras 14.Cxe4 Axe4 las negras rompen con …d5 y liquidan el peón retrasado.",
                    "arrows": [
                      {
                        "from": "e4",
                        "to": "c3",
                        "brush": "green"
                      },
                      {
                        "from": "d6",
                        "to": "d5",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "e4",
                        "brush": "green"
                      },
                      {
                        "square": "d5",
                        "brush": "blue"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "pawn-s9-p1",
            "sectionId": "pawn-s9",
            "kind": "practice",
            "title": "Práctica guiada: dominar d5, preparar f5 y liberar con …d5",
            "subtitle": "Tres posiciones reales con todas las piezas para aplicar los planes de la Siciliana abierta",
            "exercises": [
              {
                "id": "pawn-s9-e1",
                "fen": "2rr2k1/1pqbbppp/p1nppn2/8/3NPP2/2N1B1Q1/PPP1B1PP/3R1R1K w - - 11 14",
                "orientation": "w",
                "prompt": "Tu centro está respaldado por Ae3, Td1, Dg3 y el peón de e4 está firme. Ejecuta la ruptura blanca que ataca el sostén de d5 y prepara abrir líneas al enroque.",
                "lastMove": [
                  "a8",
                  "c8"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "f4f5"
                    ],
                    "opponentReplyUci": "e6f5",
                    "praise": "¡f5! Ahora sí está perfectamente preparada: atacas e6 (el único sostén de d5) y, si las negras capturan, ceden el agujero de d5 para siempre.",
                    "commonMistakes": {
                      "e4e5": "e5? es prematura aquí: tras …dxe5 fxe5 …Cxe5 las negras ganan un peón central y activan todas sus piezas.",
                      "a2a3": "a3 es demasiado lenta cuando ya tienes todas las piezas coordinadas para lanzar f5.",
                      "d4b3": "Retirar el caballo a b3 cede la iniciativa central y regala tiempo para …b5."
                    },
                    "whyNotHint": "Busca la ruptura temática del flanco de rey que ataca el peón negro de e6 para liberar la casilla d5.",
                    "hintArrow": {
                      "from": "f4",
                      "to": "f5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "f4",
                        "brush": "green"
                      },
                      {
                        "square": "e6",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "e4f5",
                      "d4f5"
                    ],
                    "praise": "¡Excelente recaptura! El peón de e6 desapareció, la casilla d5 queda sin vigilancia de peones negros y el peón retrasado de d6 queda a merced de tu presión.",
                    "commonMistakes": {
                      "f1f5": "Txf5? entrega calidad frente a …Axf5.",
                      "e3h6": "Ah6 sin recapturar aún permite …g6 o …Ce8 salvando el material."
                    },
                    "whyNotHint": "Recaptura en f5 aprovechando que la estructura negra ya perdió su peón de e6.",
                    "hintArrow": {
                      "from": "e4",
                      "to": "f5",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s9-e2",
                "fen": "r2qk2r/3bbppp/p1nppn2/1p4B1/4PP2/2N2N2/PPPQ2PP/2KR1B1R w kq - 0 11",
                "orientation": "w",
                "prompt": "En la Siciliana abierta, el caballo negro de f6 es el gran defensor de d5 y e4. Ejecuta el cambio temático de piezas para deteriorar la estructura negra y tomar la iniciativa.",
                "lastMove": [
                  "b7",
                  "b5"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "g5f6"
                    ],
                    "opponentReplyUci": "g7f6",
                    "praise": "¡Axf6! Eliminas al defensor clave de d5 y obligas a las negras a doblar peones en f o ceder el control de d6.",
                    "commonMistakes": {
                      "e4e5": "e5? antes de quitar el caballo permite …b4 y complica innecesariamente tu centro.",
                      "c1b1": "Rb1 es profilaxis pasiva; con Axf6 dañas la estructura negra de inmediato.",
                      "f1e2": "Ae2 deja pasar el golpe estructural mientras …b4 ya amenaza tu caballo de c3."
                    },
                    "whyNotHint": "Elimina la pieza negra que defiende tanto d5 como el peón retrasado de d6.",
                    "hintArrow": {
                      "from": "g5",
                      "to": "f6",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "g5",
                        "brush": "green"
                      },
                      {
                        "square": "f6",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "c1b1",
                      "f4f5",
                      "f1d3"
                    ],
                    "praise": "¡Muy bien! Con el enroque negro roto y el caballo de f6 fuera del tablero, consolidas y preparas el asalto contra d6 y el rey.",
                    "commonMistakes": {
                      "e4e5": "e5? aquí permite …d5 o …fxe5 abriendo el centro a favor de la pareja de alfiles negra.",
                      "c3d5": "Cd5? ahora cuelga el caballo por …exd5."
                    },
                    "whyNotHint": "Consolida el rey en b1, desarrolla el alfil a d3 o lanza la ruptura f5 aprovechando que d5/e6 ya sufrieron.",
                    "hintArrow": {
                      "from": "c1",
                      "to": "b1",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s9-e3",
                "fen": "3r1rk1/1pq1bppp/p1bppn2/8/P2BPP2/2N2B1P/1PP3P1/R3QR1K b - - 0 15",
                "orientation": "b",
                "prompt": "Has coordinado tus piezas a la perfección (Ac6, Cf6, Dc7, Td8). Las blancas todavía no frenan tu ruptura central. Ejecuta la jugada liberadora de la Siciliana abierta.",
                "lastMove": [
                  "h2",
                  "h3"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "d6d5"
                    ],
                    "opponentReplyUci": "e4d5",
                    "praise": "¡…d5! Con Ac6, Cf6 y Td8 detrás, el peón retrasado desaparece de un plumazo y el centro blanco pierde su sostén.",
                    "commonMistakes": {
                      "e6e5": "…e5? regala la casilla d5 para siempre y deja el peón de d6 inmóvil.",
                      "b7b6": "…b6 es demasiado tímida cuando …d5 ya resuelve todos tus problemas estructurales.",
                      "f8e8": "…Tfe8 pierde el momento exacto antes de que las blancas jueguen e5 o Df2-g3."
                    },
                    "whyNotHint": "Avanza el peón retrasado ahora que está sostenido por tu alfil de c6, caballo de f6 y torre en d8.",
                    "hintArrow": {
                      "from": "d6",
                      "to": "d5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "d6",
                        "brush": "green"
                      },
                      {
                        "square": "d5",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "f6d5",
                      "e6d5"
                    ],
                    "praise": "¡Liberación completada! Tu alfil de c6 respira, el peón retrasado ya es historia y tus piezas dominan el centro.",
                    "commonMistakes": {
                      "c6d5": "…Axd5? permite 18.Cxd5 …exd5 y cedes tu gran alfil de casillas claras sin necesidad."
                    },
                    "whyNotHint": "Recaptura en d5 con el caballo o con el peón de e para activar tus piezas y mantener fuerte el alfil de c6.",
                    "hintArrow": {
                      "from": "f6",
                      "to": "d5",
                      "brush": "green"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "pawn-s10",
        "number": 10,
        "chapterNumber": 3,
        "title": "Siciliana con …e5 (Sveshnikov y Kalashnikov: el agujero de d5)",
        "summary": "Comprende el trato estructural más valiente de la Siciliana: las negras aceptan el agujero permanente de d5 y d6 retrasado a cambio de espacio con …e5, alfiles activos y las palancas …f5 y …b4.",
        "lessons": [
          {
            "id": "pawn-s10-t1",
            "sectionId": "pawn-s10",
            "kind": "theory",
            "title": "Esqueleto y plan modelo: agujero d5, c3-Cc2 y a4",
            "subtitle": "Cómo consolidar el caballo en d5 y recolocar el caballo de a3 en la Sveshnikov",
            "theorySteps": [
              {
                "fen": "6k1/5p1p/p2p1p2/1p2p3/4P3/2P5/PP3PPP/6K1 w - - 0 1",
                "orientation": "w",
                "headline": "Esqueleto Sveshnikov: d5 eterno, d6 retrasado y la palanca a4 contra b5",
                "explanation": "Al jugar …e5 tras el cambio en d4, ningún peón negro podrá volver a controlar d5 jamás: es un agujero permanente para un caballo blanco, y d6 queda retrasado detrás. A cambio, las negras tienen mayoría en el flanco de dama con la punta en b5 y la ruptura …f5 contra e4. Las blancas socavan b5 con a4 y sostienen d5 con c3; las negras contraatacan con …b4 y …f5.",
                "tip": "Cambiar el caballo blanco de d5 es cambiar la estructura entera: tras exd5, las blancas ganan un peón pasado protegido que inmoviliza d6 si las negras no tienen contrajuego activo.",
                "isSkeletonSlide": true,
                "arrows": [
                  {
                    "from": "a2",
                    "to": "a4",
                    "brush": "blue"
                  },
                  {
                    "from": "b5",
                    "to": "b4",
                    "brush": "yellow"
                  },
                  {
                    "from": "f6",
                    "to": "f5",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "d5",
                    "brush": "green"
                  },
                  {
                    "square": "d6",
                    "brush": "red"
                  },
                  {
                    "square": "b5",
                    "brush": "yellow"
                  },
                  {
                    "square": "c3",
                    "brush": "blue"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "d5",
                    "tone": "green"
                  },
                  {
                    "square": "d6",
                    "tone": "red"
                  },
                  {
                    "square": "f5",
                    "tone": "green"
                  },
                  {
                    "square": "c4",
                    "tone": "yellow"
                  },
                  {
                    "square": "d4",
                    "tone": "yellow"
                  }
                ]
              },
              {
                "fen": "r2qk2r/5pbp/p1npb3/1p1Npp2/4P3/N2B4/PPP2PPP/R2Q1RK1 w kq - 4 13",
                "orientation": "w",
                "headline": "Plan modelo Sveshnikov: c3, recolocar Ca3-c2 y golpear b5 con a4",
                "explanation": "El caballo de d5 ya manda, pero el otro caballo duerme en a3. El plan clásico blanco consta de tres piezas de relojería: 1) c3 para frenar …Cd4 y abrir la ruta al caballo de a3; 2) Cc2 (hacia e3) para presionar f5 y sostener d5; 3) a4 para romper la mayoría negra de dama. Conserva tu caballo de d5 y el alfil de d3; no intentes comer d6 a la fuerza antes de activar tu caballo de a3.",
                "tip": "Error de club: obsesionarse con atacar d6 con piezas sueltas dejando el caballo aparcado en a3 mientras las negras aplastan con …f4 y …b4.",
                "lastMove": [
                  "f8",
                  "g7"
                ],
                "arrows": [
                  {
                    "from": "c2",
                    "to": "c3",
                    "brush": "green"
                  },
                  {
                    "from": "a3",
                    "to": "c2",
                    "brush": "blue"
                  },
                  {
                    "from": "a2",
                    "to": "a4",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "d5",
                    "brush": "green"
                  },
                  {
                    "square": "a3",
                    "brush": "red"
                  },
                  {
                    "square": "b5",
                    "brush": "yellow"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "d5",
                    "tone": "green"
                  },
                  {
                    "square": "e3",
                    "tone": "blue"
                  }
                ],
                "demoMoves": [
                  {
                    "uci": "c2c3",
                    "caption": "13.c3!: doble función magistral: impide …Cd4 y libera la casilla c2 para reciclar el caballo de a3 hacia el centro.",
                    "arrows": [
                      {
                        "from": "a3",
                        "to": "c2",
                        "brush": "green"
                      },
                      {
                        "from": "c3",
                        "to": "d4",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "c3",
                        "brush": "green"
                      },
                      {
                        "square": "c2",
                        "brush": "blue"
                      }
                    ]
                  },
                  {
                    "uci": "e8g8",
                    "caption": "13…O-O: las negras ponen el rey a cubierto tras el alfil de g7 antes de decidir entre …f4 o cambiar en d5.",
                    "arrows": [
                      {
                        "from": "f5",
                        "to": "f4",
                        "brush": "yellow"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "g8",
                        "brush": "yellow"
                      }
                    ]
                  },
                  {
                    "uci": "a3c2",
                    "caption": "14.Cc2!: el caballo abandona el borde camino de e3, desde donde atacará f5 y reforzará d5.",
                    "arrows": [
                      {
                        "from": "c2",
                        "to": "e3",
                        "brush": "green"
                      },
                      {
                        "from": "a2",
                        "to": "a4",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "c2",
                        "brush": "green"
                      },
                      {
                        "square": "e3",
                        "brush": "blue"
                      }
                    ]
                  },
                  {
                    "uci": "f5f4",
                    "caption": "14…f4: las negras cierran el flanco de rey para buscar contrajuego con …Dg5 y …Tf6; ahora las blancas ya tienen lista a4 contra b5.",
                    "arrows": [
                      {
                        "from": "a2",
                        "to": "a4",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "f4",
                        "brush": "yellow"
                      },
                      {
                        "square": "b5",
                        "brush": "red"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "pawn-s10-p1",
            "sectionId": "pawn-s10",
            "kind": "practice",
            "title": "Práctica guiada: agujero d5, palanca a4 y contragolpe …f5",
            "subtitle": "Domina los dos bandos de la Sveshnikov y la Kalashnikov con piezas reales",
            "exercises": [
              {
                "id": "pawn-s10-e1",
                "fen": "r1bqkb1r/5p1p/p1np1p2/1p2p3/4P3/N1N5/PPP2PPP/R2QKB1R w KQkq - 0 10",
                "orientation": "w",
                "prompt": "Las negras acaban de recapturar …gxf6. Instala tu pieza en el agujero estructural clave y luego prepara el reciclaje de tu caballo de a3.",
                "lastMove": [
                  "g7",
                  "f6"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "c3d5"
                    ],
                    "opponentReplyUci": "f8g7",
                    "praise": "¡Cd5! El caballo ocupa el sillón eterno de la Sveshnikov, donde ningún peón negro podrá expulsarlo en toda la partida.",
                    "commonMistakes": {
                      "d1h5": "Dh5 es prematura; si no ocupas d5 ahora, las negras jugarán …f5 o …Cd4 con tiempos.",
                      "f1e2": "Ae2 deja que las negras disputen d5 o jueguen …f5 antes de plantar tu caballo dominante.",
                      "g2g3": "g3 es lenta y regala tiempo para que las negras disputen d5 antes de que instales tu caballo."
                    },
                    "whyNotHint": "Lleva tu caballo de c3 directamente al agujero que dejó el avance …e5.",
                    "hintArrow": {
                      "from": "c3",
                      "to": "d5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "c3",
                        "brush": "green"
                      },
                      {
                        "square": "d5",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "c2c3",
                      "f1d3"
                    ],
                    "praise": "¡Perfecto! Con c3 (para Cc2-e3) o Ad3 consolidas el centro antes de atacar la mayoría negra con a4.",
                    "commonMistakes": {
                      "a3b5": "Cxb5? regala la pieza tras …axb5.",
                      "f1b5": "Axb5? también pierde pieza tras …axb5."
                    },
                    "whyNotHint": "Prepara la salida del alfil de f1 o juega c3 para frenar …Cd4 y activar el caballo de a3.",
                    "hintArrow": {
                      "from": "c2",
                      "to": "c3",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s10-e2",
                "fen": "r2q1rk1/1p3ppp/p1npbn2/4p3/2P1P3/2N5/PPN1BPPP/2RQ1RK1 w - - 3 13",
                "orientation": "w",
                "prompt": "Estructura Kalashnikov con c4 (variante Maróczy-Kalashnikov): tu caballo ya llegó a c2. Lleva el caballo al agujero d5 y responde correctamente si las negras lo cambian.",
                "lastMove": [
                  "e8",
                  "g8"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "c3d5"
                    ],
                    "opponentReplyUci": "e6d5",
                    "praise": "¡Cd5! Ocupas la casilla central clave y obligas a las negras a decidir si toleran el monstruo o entregan su alfil.",
                    "commonMistakes": {
                      "b2b3": "b3 es sólida pero pasiva: cedes el ritmo cuando Cd5 ya controla todo el tablero.",
                      "d1d2": "Dd2 es útil, pero plantar Cd5 ahora mismo plantea un problema estructural inmediato."
                    },
                    "whyNotHint": "¿Qué casilla central quedó sin vigilancia de peones tras …e5? Ocúpala con el caballo de c3.",
                    "hintArrow": {
                      "from": "c3",
                      "to": "d5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "d5",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "c4d5"
                    ],
                    "praise": "¡cxd5! Abres la columna c para tu torre de c1, expulsas al caballo de c6 y creas presión constante sobre el flanco de dama negro.",
                    "commonMistakes": {
                      "e4d5": "exd5 es jugable, pero cxd5 es superior aquí: ataca al caballo de c6 con ganancia de tiempo y activa Tc1 en la columna c abierta."
                    },
                    "whyNotHint": "Recaptura con el peón que ataca al caballo de c6 y abre la columna c para tu torre.",
                    "hintArrow": {
                      "from": "c4",
                      "to": "d5",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s10-e3",
                "fen": "r1bq1rk1/5pbp/p1np1p2/1p1Np3/4P3/N7/PPP1BPPP/R2Q1RK1 b - - 5 12",
                "orientation": "b",
                "prompt": "Juegas con negras la Sveshnikov: el caballo blanco está en d5, pero las blancas no han jugado c3 ni Ad3. Ejecuta la ruptura negra que da vida a tu alfil de g7 y ataca la base e4.",
                "lastMove": [
                  "e1",
                  "g1"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "f6f5"
                    ],
                    "opponentReplyUci": "e4f5",
                    "praise": "¡…f5! Es el corazón del contrajuego negro: ataca el peón de e4 y prepara …e4 para despertar al alfil de g7.",
                    "commonMistakes": {
                      "c8e6": "…Ae6 permite c3 y Cc2-e3 con comodidad; …f5 golpea de inmediato el centro blanco.",
                      "b5b4": "…b4? sin preparar entrega la casilla c4 gratis para el caballo de a3.",
                      "c6d4": "…Cd4 es menos directa que atacar la base e4 con la ruptura temática de peón."
                    },
                    "whyNotHint": "Empuja el peón de f6 para atacar el peón blanco de e4 y abrir líneas a tus alfiles.",
                    "hintArrow": {
                      "from": "f6",
                      "to": "f5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "f6",
                        "brush": "green"
                      },
                      {
                        "square": "e4",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "c8f5"
                    ],
                    "praise": "¡…Axf5! Desarrollas el alfil con ganancia de actividad, vigilan c2 y ahora tu centro móvil e5-d6 junto al alfil de g7 genera enorme contrajuego.",
                    "commonMistakes": {
                      "c6e7": "…Ce7? deja el peón de f5 vivo defendiendo e6 y g6."
                    },
                    "whyNotHint": "Recaptura el peón de f5 desarrollando una pieza que aún estaba en la octava fila.",
                    "hintArrow": {
                      "from": "c8",
                      "to": "f5",
                      "brush": "green"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "pawn-s11",
        "number": 11,
        "chapterNumber": 3,
        "title": "Najdorf y Dragón (…b5, sacrificio …Txc3 y carrera de ataques)",
        "summary": "Aprende a dirigir la carrera de ataques con enroques opuestos: el cambio del alfil de g7 con Ah6, la tormenta h4-h5 / g4-g5 y el icónico contragolpe negro …b5-b4 y …Txc3.",
        "lessons": [
          {
            "id": "pawn-s11-t1",
            "sectionId": "pawn-s11",
            "kind": "theory",
            "title": "Esqueleto y plan modelo: carrera de flancos y …Txc3",
            "subtitle": "Cómo funciona el sacrificio de calidad …Txc3 en el Ataque Yugoslavo",
            "theorySteps": [
              {
                "fen": "6k1/pp2pp1p/3p2p1/8/4P2P/5P2/PPP3P1/2K5 w - - 0 1",
                "orientation": "w",
                "headline": "Esqueleto del Dragón: enroques opuestos y carrera h4-h5 contra …b5",
                "explanation": "Con el rey blanco en c1 y el rey negro en g8, el centro pasa a segundo plano y manda el reloj. Las blancas lanzan h4-h5 contra el gancho de g6 para abrir la columna h y cambiar el alfil de g7 con Ah6; las negras usan la columna c semiabierta y …b7-b5-b4 para derribar al defensor de c3 (o sacrificar la torre con …Txc3!) y destrozar el escudo del rey blanco.",
                "tip": "Regla vital del sacrificio …Txc3: solo funciona cuando la dama negra (en a5 o c7) y el alfil de g7 están listos para entrar detrás. Sin dama detrás, es entregar calidad gratis.",
                "isSkeletonSlide": true,
                "arrows": [
                  {
                    "from": "h4",
                    "to": "h5",
                    "brush": "blue"
                  },
                  {
                    "from": "b7",
                    "to": "b5",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "g6",
                    "brush": "red"
                  },
                  {
                    "square": "c3",
                    "brush": "red"
                  },
                  {
                    "square": "h5",
                    "brush": "blue"
                  },
                  {
                    "square": "d5",
                    "brush": "green"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "h6",
                    "tone": "blue"
                  },
                  {
                    "square": "h7",
                    "tone": "blue"
                  },
                  {
                    "square": "c3",
                    "tone": "red"
                  },
                  {
                    "square": "c2",
                    "tone": "red"
                  },
                  {
                    "square": "d5",
                    "tone": "green"
                  },
                  {
                    "square": "e5",
                    "tone": "yellow"
                  }
                ]
              },
              {
                "fen": "2rq1rk1/pp1bpp1p/3p1npQ/4n3/3NP3/1BN2P2/PPP3PP/2KR3R b - - 0 13",
                "orientation": "b",
                "headline": "Plan modelo: el sacrificio temático …Txc3 en el Ataque Yugoslavo",
                "explanation": "Las blancas acaban de cambiar el valioso alfil de g7 con Ah6 y ya amenazan h4-h5 y mate en h7. Las negras no pueden defender pasivamente: sacrifican calidad con …Txc3! para destrozar el enroque blanco, eliminar al defensor de e4 y activar la dama por a5-c3. Observa cómo cada tiempo cuenta: si no hay mate blanco, el final con la estructura blanca destrozada favorece a las negras.",
                "tip": "En ataques de enroques opuestos, perder un solo tiempo defendiendo pasivamente suele costar la partida. Ataca el escudo rival antes de que caiga el tuyo.",
                "lastMove": [
                  "d2",
                  "h6"
                ],
                "arrows": [
                  {
                    "from": "c8",
                    "to": "c3",
                    "brush": "green"
                  },
                  {
                    "from": "d8",
                    "to": "a5",
                    "brush": "blue"
                  },
                  {
                    "from": "h2",
                    "to": "h4",
                    "brush": "red"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "c3",
                    "brush": "green"
                  },
                  {
                    "square": "c1",
                    "brush": "red"
                  },
                  {
                    "square": "h6",
                    "brush": "yellow"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "c3",
                    "tone": "green"
                  },
                  {
                    "square": "b2",
                    "tone": "red"
                  },
                  {
                    "square": "a2",
                    "tone": "red"
                  }
                ],
                "demoMoves": [
                  {
                    "uci": "c8c3",
                    "caption": "14…Txc3!: el sacrificio firma del Dragón. Destroza la coraza de peones ante el rey blanco y elimina el sostén de e4.",
                    "arrows": [
                      {
                        "from": "b2",
                        "to": "c3",
                        "brush": "yellow"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "c3",
                        "brush": "green"
                      },
                      {
                        "square": "c1",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "uci": "b2c3",
                    "caption": "15.bxc3: casi forzada. El rey blanco ya perdió su escudo de peones y las casillas claras alrededor de c1 quedan abiertas.",
                    "arrows": [
                      {
                        "from": "d8",
                        "to": "a5",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "c3",
                        "brush": "red"
                      },
                      {
                        "square": "a3",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "uci": "d8a5",
                    "caption": "15…Da5!: la dama entra con ganancia de tiempo atacando c3 y mirando a2. Por eso el sacrificio solo vale con la dama detrás.",
                    "arrows": [
                      {
                        "from": "a5",
                        "to": "c3",
                        "brush": "green"
                      },
                      {
                        "from": "a5",
                        "to": "a2",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "a5",
                        "brush": "green"
                      },
                      {
                        "square": "c3",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "uci": "c1b1",
                    "caption": "16.Rb1: el rey blanco huye hacia la esquina para proteger a2, pero tras …Dxc3 las negras tienen fortísimo ataque y peones blancos rotos.",
                    "arrows": [
                      {
                        "from": "a5",
                        "to": "c3",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "b1",
                        "brush": "yellow"
                      },
                      {
                        "square": "c3",
                        "brush": "red"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "pawn-s11-p1",
            "sectionId": "pawn-s11",
            "kind": "practice",
            "title": "Práctica guiada: Ah6, avalancha Najdorf y …Txc3",
            "subtitle": "Ejecuta los golpes decisivos en carreras de enroques opuestos",
            "exercises": [
              {
                "id": "pawn-s11-e1",
                "fen": "2rq1rk1/pp1bppbp/3p1np1/4n3/3NP3/1BN1BP2/PPPQ2PP/2KR3R w - - 9 12",
                "orientation": "w",
                "prompt": "Tu batería Dd2-Ae3 apunta al enroque negro. Ejecuta la jugada típica que elimina al alfil de g7, la mejor pieza defensiva del Dragón.",
                "lastMove": [
                  "c6",
                  "e5"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "e3h6"
                    ],
                    "opponentReplyUci": "g7h6",
                    "praise": "¡Ah6! Sin el alfil de g7, las casillas oscuras alrededor del rey negro quedan indefensas y la columna h queda lista para h4-h5.",
                    "commonMistakes": {
                      "c1b1": "Rb1 es profilaxis útil, pero en la carrera del Dragón Ah6 ataca directo al defensor vital del enroque.",
                      "g2g4": "g4 deja todavía vivo al alfil de g7; con Ah6 lo liquidas antes de abrir líneas.",
                      "h2h4": "h4 es muy buena también, pero primero buscamos aquí el cambio directo del alfil de g7 con Ah6."
                    },
                    "whyNotHint": "Usa tu alfil de e3 apoyado por la dama de d2 para forzar el cambio del alfil fianchetado de g7.",
                    "hintArrow": {
                      "from": "e3",
                      "to": "h6",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "e3",
                        "brush": "green"
                      },
                      {
                        "square": "g7",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "d2h6"
                    ],
                    "praise": "¡Dxh6! Tu dama invade el enroque enemigo y prepara h4-h5 con amenaza directa de mate.",
                    "commonMistakes": {
                      "c1b1": "¡No dejes el alfil de h6 sin capturar! Recaptura con la dama."
                    },
                    "whyNotHint": "Recaptura en h6 con tu dama para invadir las casillas negras.",
                    "hintArrow": {
                      "from": "d2",
                      "to": "h6",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s11-e2",
                "fen": "r2q1rk1/3nbppp/p2pbn2/1p2p3/4P1P1/1NN1BP2/PPPQ3P/2KR1B1R w - - 0 12",
                "orientation": "w",
                "prompt": "Ataque Inglés contra la Najdorf: las negras acaban de lanzar …b5 contra tu enroque. No te defiendas: lanza tu ruptura de flanco para expulsar al caballo de f6 y abrir líneas.",
                "lastMove": [
                  "b7",
                  "b5"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "g4g5"
                    ],
                    "opponentReplyUci": "b5b4",
                    "praise": "¡g5! En carreras de enroques opuestos se golpea antes de que llegue el rival: expulsas al caballo defensor de d5 y abres el ataque.",
                    "commonMistakes": {
                      "c1b1": "Rb1 pierde un tiempo precioso y permite a las negras seguir con …Cb6-c4 gratis.",
                      "a2a3": "a3 crea un gancho en el flanco donde vive tu propio rey; no muevas peones delante de tu enroque sin necesidad.",
                      "f1e2": "Ae2 es demasiado pasiva cuando …b4 ya llama a tu puerta."
                    },
                    "whyNotHint": "Avanza el peón de g4 para echar al caballo de f6 y debilitar el control negro sobre d5.",
                    "hintArrow": {
                      "from": "g4",
                      "to": "g5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "g4",
                        "brush": "green"
                      },
                      {
                        "square": "f6",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "c3e2",
                      "g5f6"
                    ],
                    "praise": "¡Exacto! Ya sea retirando el caballo a e2 (para volver por g3) o tomando en f6 primero, mantienes la iniciativa en la carrera de ataques.",
                    "commonMistakes": {
                      "c3a4": "Ca4? deja el caballo fuera de juego en el borde del tablero.",
                      "c3b1": "Cb1? retrocede de forma pasiva encerrando tus piezas."
                    },
                    "whyNotHint": "Calcula el contragolpe gxf6 o retira el caballo hacia el centro/flanco de rey (Ce2).",
                    "hintArrow": {
                      "from": "c3",
                      "to": "e2",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s11-e3",
                "fen": "2r3k1/pp1bppbp/3p1np1/q3n3/2rNP1PP/2N1BP2/PPPQB3/1K1R3R b - - 0 14",
                "orientation": "b",
                "prompt": "Tu dama en a5 y tus dos torres ya dominan la columna c. Aprovecha la sobrecarga del flanco de dama blanco ejecutando el sacrificio de calidad temático del Dragón.",
                "lastMove": [
                  "g2",
                  "g4"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "c4c3"
                    ],
                    "opponentReplyUci": "b2c3",
                    "praise": "¡Brillante sacrificio de calidad temático! Demueles el escudo de peones del rey blanco en b1 y dejas listas a todas tus piezas menores para entrar por g4 y e5.",
                    "commonMistakes": {
                      "h7h5": "…h5? debilita g5 y frena tu propia carrera; en el Dragón se contraataca demoliendo c3.",
                      "g8f8": "…Rf8 es pasiva y entrega toda la iniciativa a las blancas."
                    },
                    "whyNotHint": "Destruye el defensor clave c3 con la torre que ya está en c4 (sacrificio de calidad).",
                    "hintArrow": {
                      "from": "c4",
                      "to": "c3",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "c4",
                        "brush": "green"
                      },
                      {
                        "square": "c3",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "d7g4",
                      "e5g4"
                    ],
                    "praise": "¡Remate demoledor! Golpeas en g4 aprovechando el enroque desmantelado de las blancas y abres vías decisivas contra e3 y el rey en b1.",
                    "commonMistakes": {
                      "a7a6": "…a6? es demasiado lenta tras sacrificar la calidad: toca rematar en g4 con el alfil o el caballo."
                    },
                    "whyNotHint": "Continúa el ataque eliminando el peón de g4 con el alfil de d7 o el caballo de e5.",
                    "hintArrow": {
                      "from": "d7",
                      "to": "g4",
                      "brush": "green"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "pawn-s12",
        "number": 12,
        "chapterNumber": 3,
        "title": "Centro abierto y simétrico (e4 vs e5) y Pirc / Moderna",
        "summary": "Compara dos mundos opuestos de 1.e4: en el centro simétrico (Italiana/Española) gana quien prepara mejor d4 o …d5; en la Pirc/Moderna, el gran centro blanco d4-e4-f4 aplasta si está sostenido o se derrumba ante …c5 y …e5.",
        "lessons": [
          {
            "id": "pawn-s12-t1",
            "sectionId": "pawn-s12",
            "kind": "theory",
            "title": "Esqueleto Pirc/Moderna y ruptura modelo en centro simétrico",
            "subtitle": "Centro grande bajo contragolpe frente a la preparación de d4 en el centro simétrico",
            "theorySteps": [
              {
                "fen": "6k1/ppp1pp1p/3p2p1/8/3PPP2/8/PPP3PP/6K1 w - - 0 1",
                "orientation": "w",
                "headline": "Esqueleto Pirc/Moderna: el gran centro d4-e4-f4 frente al contragolpe",
                "explanation": "Mientras en el centro simétrico (e4-d3 contra e5-d6) todo gira en preparar primero d4 o …d5, en la Pirc y la Moderna las negras dejan construir a las blancas el gran centro d4-e4-f4 para golpear sus cimientos con …c5 y …e5. La base d4 es a la vez el orgullo y el blanco del centro grande: apoyado por piezas, el avance e5 o f5 aplasta; sin apoyo, todo el centro se desmorona.",
                "tip": "Regla universal para ambas estructuras: un avance central (d4 en la Italiana, e5/f5 en la Pirc) solo funciona cuando tus piezas están detrás. Avanzar por impaciencia regala el centro.",
                "isSkeletonSlide": true,
                "arrows": [
                  {
                    "from": "e4",
                    "to": "e5",
                    "brush": "blue"
                  },
                  {
                    "from": "f4",
                    "to": "f5",
                    "brush": "blue"
                  },
                  {
                    "from": "c7",
                    "to": "c5",
                    "brush": "yellow"
                  },
                  {
                    "from": "e7",
                    "to": "e5",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "d4",
                    "brush": "red"
                  },
                  {
                    "square": "e4",
                    "brush": "blue"
                  },
                  {
                    "square": "d5",
                    "brush": "green"
                  },
                  {
                    "square": "c5",
                    "brush": "yellow"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "d4",
                    "tone": "red"
                  },
                  {
                    "square": "d5",
                    "tone": "green"
                  },
                  {
                    "square": "c5",
                    "tone": "yellow"
                  },
                  {
                    "square": "e5",
                    "tone": "blue"
                  }
                ]
              },
              {
                "fen": "r2qr1k1/bpp2pp1/p1npbn1p/4p3/4P3/1BPP1NN1/PP3PPP/R1BQR1K1 w - - 4 12",
                "orientation": "w",
                "headline": "Plan modelo en el centro simétrico: cambiar al defensor y romper con d4",
                "explanation": "En el centro simétrico e4-d3 contra e5-d6 no hay debilidades fijas: la partida se decide por quién logra romper primero con d4 o …d5 en mejores condiciones. Las blancas completaron la maniobra clásica Cbd2-f1-g3 y colocaron Te1; ahora cambian el alfil negro de e6 (defensor de d5 y e5) o preparan d4 con todo el ejército apoyando. Si las negras rompen primero sin apoyo, quedan mal; si esperan demasiado, d4 les quita el aire.",
                "tip": "En centros simétricos, cambia la pieza rival que vigila la casilla de ruptura (aquí Ae6) y conserva tus caballos que apoyan d4 y f5.",
                "lastMove": [
                  "c8",
                  "e6"
                ],
                "arrows": [
                  {
                    "from": "b3",
                    "to": "e6",
                    "brush": "green"
                  },
                  {
                    "from": "d3",
                    "to": "d4",
                    "brush": "blue"
                  },
                  {
                    "from": "g3",
                    "to": "f5",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "d4",
                    "brush": "blue"
                  },
                  {
                    "square": "e6",
                    "brush": "red"
                  },
                  {
                    "square": "f5",
                    "brush": "green"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "d4",
                    "tone": "blue"
                  },
                  {
                    "square": "d5",
                    "tone": "yellow"
                  }
                ],
                "demoMoves": [
                  {
                    "uci": "b3e6",
                    "caption": "14.Axe6!: eliminas al defensor de d5 y obligas a las negras a doblar peones en la columna e o ceder la casilla f5.",
                    "arrows": [
                      {
                        "from": "e8",
                        "to": "e6",
                        "brush": "yellow"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "e6",
                        "brush": "green"
                      },
                      {
                        "square": "d4",
                        "brush": "blue"
                      }
                    ]
                  },
                  {
                    "uci": "e8e6",
                    "caption": "14…Txe6: las negras evitan doblar peones, pero su torre queda expuesta en sexta fila y d4 gana fuerza.",
                    "arrows": [
                      {
                        "from": "d3",
                        "to": "d4",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "e6",
                        "brush": "yellow"
                      },
                      {
                        "square": "d4",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "uci": "d3d4",
                    "caption": "15.d4!: la ruptura central llega con c3, Cf3, Te1 y Ae3/Dg4 detrás. Ahora amenaza d5 atacando el caballo de c6.",
                    "arrows": [
                      {
                        "from": "d4",
                        "to": "d5",
                        "brush": "green"
                      },
                      {
                        "from": "d4",
                        "to": "e5",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "d4",
                        "brush": "green"
                      },
                      {
                        "square": "e5",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "uci": "e5d4",
                    "caption": "15…exd4: tras 16.cxd4 las blancas obtienen un centro móvil d4-e4 excelente, mientras las piezas negras deben luchar por no quedar aplastadas.",
                    "arrows": [
                      {
                        "from": "c3",
                        "to": "d4",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "d4",
                        "brush": "green"
                      },
                      {
                        "square": "e4",
                        "brush": "blue"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "pawn-s12-p1",
            "sectionId": "pawn-s12",
            "kind": "practice",
            "title": "Práctica guiada: ruptura simétrica d4 y contragolpe contra la Pirc",
            "subtitle": "Combina el dominio del centro simétrico e4-e5 con el choque del centro grande Pirc",
            "exercises": [
              {
                "id": "pawn-s12-e1",
                "fen": "r3r1k1/1ppq1pp1/p1npbn1p/4p3/4P3/1BPPRNN1/PP3PPP/R2Q2K1 w - - 1 14",
                "orientation": "w",
                "prompt": "Centro simétrico de la Italiana: ya cambiaste el alfil de casillas claras defensor y todas tus piezas respaldan el centro. Ejecuta la ruptura central.",
                "lastMove": [
                  "d8",
                  "d7"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "d3d4"
                    ],
                    "opponentReplyUci": "e5d4",
                    "praise": "¡d4! Momento exacto: tus piezas (Te3, Cf3, Cg3, Ab3) están coordinadas para explotar el centro abierto.",
                    "commonMistakes": {
                      "h2h3": "h3 pierde tiempo; cuando tus piezas ya sostienen la ruptura, retrasarla deja que las negras jueguen …d5 primero.",
                      "d1d2": "Dd2 no es mala, pero d4 ya reclama la ventaja central de inmediato.",
                      "g3f5": "Cf5 antes de d4 permite …Bxf5 exf5 …d5 y son las negras quienes rompen el centro."
                    },
                    "whyNotHint": "Rompe el centro simétrico con el peón de d apoyado por c3 y Cf3.",
                    "hintArrow": {
                      "from": "d3",
                      "to": "d4",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "d3",
                        "brush": "green"
                      },
                      {
                        "square": "d4",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "c3d4"
                    ],
                    "praise": "¡cxd4! Centro móvil d4-e4 consolidado, amenazando d5 y manteniendo la ventaja de espacio y columnas abiertas.",
                    "commonMistakes": {
                      "f3d4": "Cxd4 permite simplificaciones en d4 que alivian el espacio negro; cxd4 construye un centro imponente."
                    },
                    "whyNotHint": "Recaptura con peón para formar el centro clásico d4-e4.",
                    "hintArrow": {
                      "from": "c3",
                      "to": "d4",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s12-e2",
                "fen": "r1bq1rk1/ppp1ppbp/n2p1np1/8/3PPP2/2NB1N2/PPP3PP/R1BQ1RK1 b - - 6 7",
                "orientation": "b",
                "prompt": "Ataque Austriaco contra la Pirc: las blancas levantaron el gran centro d4-e4-f4. No esperes a que jueguen e5 consolidado: golpea de inmediato la base d4.",
                "lastMove": [
                  "e1",
                  "g1"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "c7c5"
                    ],
                    "opponentReplyUci": "d4d5",
                    "praise": "¡…c5! Golpeas los cimientos del centro grande antes de que las blancas se consoliden, despertando al alfil de g7.",
                    "commonMistakes": {
                      "b7b6": "…b6 es demasiado lenta: tras e5 las blancas te quitan el aire y el centro aplasta.",
                      "f8e8": "…Te8 no ataca la base d4 y permite e5 con mucha fuerza.",
                      "f6d7": "…Cd7 retrocede pasivamente sin desafiar el centro blanco."
                    },
                    "whyNotHint": "Lanza la ruptura lateral contra el peón base de d4.",
                    "hintArrow": {
                      "from": "c7",
                      "to": "c5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "c7",
                        "brush": "green"
                      },
                      {
                        "square": "d4",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "a6c7",
                      "c8g4",
                      "a8b8"
                    ],
                    "praise": "¡Perfecta transición a estructura Benoni! Ahora tu alfil de g7 respira, preparas …e6 o …b5 y el centro blanco ya no tiene ataque gratis.",
                    "commonMistakes": {
                      "a6b4": "…Cb4 permite Ae2 o a3 ganando tiempos sobre tu caballo."
                    },
                    "whyNotHint": "Recoloca el caballo de a6 a c7 (apoyando …b5) o activa tu flanco de dama con …Tb8 / …Ag4.",
                    "hintArrow": {
                      "from": "a6",
                      "to": "c7",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s12-e3",
                "fen": "r1bqr1k1/pp1nppbp/2pp1np1/8/3PPP2/2NB1N2/PPP3PP/R1B1QRK1 w - - 2 9",
                "orientation": "w",
                "prompt": "Las negras jugaron la Pirc de forma pasiva (…c6, …Cbd7, …Te8) sin contraatacar tu base d4 con …c5 ni …e5. Tu centro está sólidamente apoyado: lanza la ruptura ganadora de espacio.",
                "lastMove": [
                  "f8",
                  "e8"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "e4e5"
                    ],
                    "opponentReplyUci": "d6e5",
                    "praise": "¡e5! Cuando las negras se duermen sin contraatacar, el gran centro sostenido por De1, Cf3 y Ad3 aplasta de frente.",
                    "commonMistakes": {
                      "a2a4": "a4 mira al flanco equivocado cuando el centro pide e5 de inmediato.",
                      "h2h3": "h3 regala un tiempo vital para que las negras finalmente reaccionen con …e5 o …c5.",
                      "g1h1": "Rh1 es innecesaria ahora; la ruptura e5 gana tiempo sobre el caballo de f6."
                    },
                    "whyNotHint": "Empuja tu peón de e4 atacando el caballo de f6 y abriendo líneas al flanco de rey.",
                    "hintArrow": {
                      "from": "e4",
                      "to": "e5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "e4",
                        "brush": "green"
                      },
                      {
                        "square": "f6",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "f4e5"
                    ],
                    "praise": "¡fxe5! Expulsas al caballo de f6, abres la columna f para tu torre de f1 y dejas al alfil de g7 encerrado tras tu centro.",
                    "commonMistakes": {
                      "d4e5": "dxe5? deja e5 sin apoyo de f4 y permite …Cc5 atacando tu alfil de d3."
                    },
                    "whyNotHint": "Recaptura abriendo la columna f para tu torre y manteniendo la cadena sólida.",
                    "hintArrow": {
                      "from": "f4",
                      "to": "e5",
                      "brush": "green"
                    }
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "number": 4,
    "title": "Estructuras indias, cerradas y de flanco",
    "levelLabel": "Avanzado",
    "accentColor": "#059669",
    "bannerGradient": "from-[#047857] to-[#10B981]",
    "sections": [
      {
        "id": "pawn-s13",
        "number": 13,
        "chapterNumber": 4,
        "title": "Benoni: la cuña de d5 y las mayorías opuestas",
        "summary": "Aprende a luchar con mayorías asimétricas: las blancas tienen la cuña d5 y mayoría central (e4-e5), mientras las negras poseen el alfil de g7 y una temible mayoría de 3 contra 2 en el flanco de dama (…b5).",
        "lessons": [
          {
            "id": "pawn-s13-t1",
            "sectionId": "pawn-s13",
            "kind": "theory",
            "title": "Esqueleto y plan modelo: cuña d5, a4 y ruptura e5",
            "subtitle": "Cómo frenar …b5, presionar d6 con Cc4 y romper el centro en la Benoni",
            "theorySteps": [
              {
                "fen": "6k1/1p3p1p/p2p2p1/2pP4/4P3/8/PP3PPP/6K1 w - - 0 1",
                "orientation": "w",
                "headline": "Esqueleto Benoni: cuña en d5, d6 retrasado y carrera de mayorías",
                "explanation": "La Benoni es un choque puro de mayorías: las blancas mandan en el centro con la cuña d5 y su mayoría de 4 contra 3 (ruptura e4-e5), mientras las negras tienen mayoría de 3 contra 2 en el flanco de dama (ruptura …b7-b5) y la casilla e5 para un caballo. Además, el peón negro de d6 es retrasado en columna semiabierta y la casilla c4 es el puesto ideal del caballo blanco.",
                "tip": "Frena primero, golpea después: las blancas suelen jugar a4 para impedir …b5 gratis y plantar Cc4 contra d6 antes de lanzar e4-e5.",
                "isSkeletonSlide": true,
                "arrows": [
                  {
                    "from": "e4",
                    "to": "e5",
                    "brush": "blue"
                  },
                  {
                    "from": "a2",
                    "to": "a4",
                    "brush": "blue"
                  },
                  {
                    "from": "b7",
                    "to": "b5",
                    "brush": "yellow"
                  },
                  {
                    "from": "f7",
                    "to": "f5",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "d5",
                    "brush": "green"
                  },
                  {
                    "square": "d6",
                    "brush": "red"
                  },
                  {
                    "square": "e5",
                    "brush": "yellow"
                  },
                  {
                    "square": "c4",
                    "brush": "blue"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "d5",
                    "tone": "green"
                  },
                  {
                    "square": "d6",
                    "tone": "red"
                  },
                  {
                    "square": "e6",
                    "tone": "green"
                  },
                  {
                    "square": "e5",
                    "tone": "yellow"
                  },
                  {
                    "square": "b5",
                    "tone": "purple"
                  }
                ]
              },
              {
                "fen": "r2qr1k1/p1n2pbp/bp1p1np1/2pP2B1/P1N1P3/2N2P2/1P2B1PP/R2Q1RK1 b - - 3 14",
                "orientation": "w",
                "headline": "Plan modelo Benoni: frenar …b5 con a4, presionar d6 con Cc4 y fijar el centro",
                "explanation": "Las blancas ya lograron el dispositivo ideal: a4 frenó …b5, Cc4 ataca d6 y vigila e5, y Ag5 clava al defensor del centro. Observa las piezas que cada bando debe conservar: las blancas cuidan el caballo de c4 y la cuña d5; las negras protegen a toda costa su alfil de g7. Si las negras cambian el caballo con …Axc4, las blancas recapturan con el alfil mirando f7 y preparan b4 o e5.",
                "tip": "Error de club con negras: intentar …f5 sin retirar antes el caballo de f6 o jugar …b5 sin el apoyo de …Tb8 y …Cc7.",
                "lastMove": [
                  "c1",
                  "g5"
                ],
                "arrows": [
                  {
                    "from": "c4",
                    "to": "d6",
                    "brush": "green"
                  },
                  {
                    "from": "g5",
                    "to": "f6",
                    "brush": "blue"
                  },
                  {
                    "from": "a6",
                    "to": "c4",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "d6",
                    "brush": "red"
                  },
                  {
                    "square": "c4",
                    "brush": "green"
                  },
                  {
                    "square": "d5",
                    "brush": "blue"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "d6",
                    "tone": "red"
                  },
                  {
                    "square": "b5",
                    "tone": "yellow"
                  }
                ],
                "demoMoves": [
                  {
                    "uci": "a6c4",
                    "caption": "14…Axc4: las negras eliminan el molesto caballo de c4 que apuntaba a d6 y a5.",
                    "arrows": [
                      {
                        "from": "e2",
                        "to": "c4",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "c4",
                        "brush": "yellow"
                      }
                    ]
                  },
                  {
                    "uci": "e2c4",
                    "caption": "15.Axc4: el alfil ocupa c4 con gran actividad mirando f7, manteniendo firme la cuña d5.",
                    "arrows": [
                      {
                        "from": "c4",
                        "to": "f7",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "c4",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "uci": "a7a6",
                    "caption": "15…a6: las negras insisten en preparar su mayoría del flanco de dama con …Tb8 y …b5.",
                    "arrows": [
                      {
                        "from": "b6",
                        "to": "b5",
                        "brush": "yellow"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "b5",
                        "brush": "yellow"
                      }
                    ]
                  },
                  {
                    "uci": "d1d3",
                    "caption": "16.Dd3!: la dama vigila b5, defiende e4 y conecta las torres. Ahora las blancas están listas para Tab1-b4 o e5.",
                    "arrows": [
                      {
                        "from": "d3",
                        "to": "a6",
                        "brush": "green"
                      },
                      {
                        "from": "a1",
                        "to": "b1",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "d3",
                        "brush": "green"
                      },
                      {
                        "square": "a6",
                        "brush": "red"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "pawn-s13-p1",
            "sectionId": "pawn-s13",
            "kind": "practice",
            "title": "Práctica guiada: ruptura e5, contrajuego …b5 y profilaxis a4",
            "subtitle": "Domina las mayorías opuestas de la Benoni desde ambos bandos",
            "exercises": [
              {
                "id": "pawn-s13-e1",
                "fen": "r2qr1k1/1p1n1pbp/p2p2p1/2pP3n/P3P3/2N1B3/1P1NQPPP/R4RK1 w - - 3 15",
                "orientation": "w",
                "prompt": "Las negras han descuidado el control de e5 tras retirar sus piezas. Aprovecha tu mayoría central para lanzar la ruptura blanca decisiva (o prepara el golpe ganando espacio).",
                "lastMove": [
                  "b8",
                  "d7"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "f2f4",
                      "g2g4"
                    ],
                    "opponentReplyUci": "h5f6",
                    "praise": "¡Excelente! Apoyas la ruptura central e5 con energía y ganas espacio vital en el centro y flanco de rey.",
                    "commonMistakes": {
                      "d2c4": "Cc4 es una buena jugada posicional, pero aquí f4 o g4 prepara la ruptura central decisiva e5 de inmediato.",
                      "f1e1": "Tfe1 es más lenta; expandir el centro con f4/g4 aprovecha que el caballo negro está desplazado en h5."
                    },
                    "whyNotHint": "Refuerza el avance e5 con f4 o castiga la posición del caballo de h5 ganando espacio.",
                    "hintArrow": {
                      "from": "f2",
                      "to": "f4",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "f2",
                        "brush": "green"
                      },
                      {
                        "square": "e5",
                        "brush": "blue"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "e4e5",
                      "e3f2"
                    ],
                    "praise": "¡e5! (o consolidar Af2 antes de romper): tu mayoría central se pone en marcha y la cuña d5 se convierte en un peón pasado imparable.",
                    "commonMistakes": {
                      "d2c4": "Cc4 es posicional, pero aquí tu centro está completamente listo para estallar con e5."
                    },
                    "whyNotHint": "Lanza ahora la ruptura central e5 aprovechando que tus peones y piezas la sostienen.",
                    "hintArrow": {
                      "from": "e4",
                      "to": "e5",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s13-e2",
                "fen": "1rb2rk1/1p1nqpbp/p2p1np1/2pP4/4PB2/2N2N1P/PP3PP1/R2QRBK1 b - - 6 13",
                "orientation": "b",
                "prompt": "Las blancas olvidaron jugar a4 para frenar tu mayoría de dama. Tu torre de b8 y el peón de a6 ya están en su sitio: lanza la ruptura temática negra.",
                "lastMove": [
                  "e2",
                  "f1"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "b7b5"
                    ],
                    "opponentReplyUci": "a2a3",
                    "praise": "¡…b5! Tu mayoría de 3 contra 2 arranca con fuerza, ganando espacio y preparando …b4 o …c4.",
                    "commonMistakes": {
                      "f6e8": "…Ce8 es pasiva cuando las blancas te regalaron la ruptura …b5 gratis.",
                      "f8e8": "…Te8 pierde el momento antes de que las blancas frenen el flanco con a4.",
                      "h7h6": "…h6 no aporta nada mientras las blancas amenazan e5."
                    },
                    "whyNotHint": "Pon en marcha tu mayoría de peones del flanco de dama ahora que las blancas no jugaron a4.",
                    "hintArrow": {
                      "from": "b7",
                      "to": "b5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "b7",
                        "brush": "green"
                      },
                      {
                        "square": "b5",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "f6e8",
                      "c5c4",
                      "f8e8"
                    ],
                    "praise": "¡Muy bien! Consolidas el avance de la mayoría o aseguras d6/e5; las negras ya consiguieron el contrajuego activo que busca la Benoni.",
                    "commonMistakes": {
                      "b5b4": "…b4? antes de sostener permite axb4 cxb4 Ca4 con ventaja blanca sobre a6 y d6."
                    },
                    "whyNotHint": "Consolida el centro (…Ce8 o …Te8) o fija el flanco con …c4 antes de empujar …b4.",
                    "hintArrow": {
                      "from": "f6",
                      "to": "e8",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s13-e3",
                "fen": "r1bqr1k1/ppn2pbp/3p1np1/2pP4/4P3/2N2P2/PP1NB1PP/R1BQ1RK1 w - - 1 12",
                "orientation": "w",
                "prompt": "Las negras han preparado …a6 y …b5 con su caballo en c7. Ejecuta primero la profilaxis clásica para frenar su mayoría y luego instala tu caballo en la casilla ideal contra d6.",
                "lastMove": [
                  "a6",
                  "c7"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "a2a4"
                    ],
                    "opponentReplyUci": "b7b6",
                    "praise": "¡a4! Cortas de raíz …b5 y aseguras la casilla c4 para tu caballo sin que un peón negro pueda expulsarlo.",
                    "commonMistakes": {
                      "d2c4": "Cc4 sin a4 previo permite …b5!, expulsando tu caballo con ganancia de espacio para las negras.",
                      "f1e1": "Te1 deja que las negras jueguen …Tb8 y …b5 sin oposición.",
                      "a1b1": "Tb1 es mucho menos incisiva que bloquear directamente …b5 con a4."
                    },
                    "whyNotHint": "Impide …b5 y garantiza el puesto avanzado c4 avanzando tu peón de torre de dama.",
                    "hintArrow": {
                      "from": "a2",
                      "to": "a4",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "a2",
                        "brush": "green"
                      },
                      {
                        "square": "b5",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "d2c4"
                    ],
                    "praise": "¡Cc4! El caballo se instala en su puesto soñado atacando el peón retrasado de d6 y vigilando b6 y e5.",
                    "commonMistakes": {
                      "c3b5": "Cb5 permite …Cxb5 axb5 y aunque abre la columna a, entregas la presión directa sobre d6."
                    },
                    "whyNotHint": "Salta con el caballo de d2 a la casilla recién asegurada desde donde ataca d6.",
                    "hintArrow": {
                      "from": "d2",
                      "to": "c4",
                      "brush": "green"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "pawn-s14",
        "number": 14,
        "chapterNumber": 4,
        "title": "India de Rey clásica: centro cerrado y carreras en flancos opuestos",
        "summary": "Comprende la ley de las cadenas cerradas: cada bando ataca hacia donde apunta su cadena de peones (c5 en el flanco de dama para las blancas, …f5-f4 y …g5-g4 contra el rey para las negras).",
        "lessons": [
          {
            "id": "pawn-s14-t1",
            "sectionId": "pawn-s14",
            "kind": "theory",
            "title": "Esqueleto y plan modelo: c5 contra la tormenta …f4 y …g5",
            "subtitle": "Cómo preparar c5 con Tc1 mientras las negras lanzan su avalancha en el rey",
            "theorySteps": [
              {
                "fen": "6k1/ppp2p1p/3p2p1/3Pp3/2P1P3/8/PP3PPP/6K1 w - - 0 1",
                "orientation": "w",
                "headline": "Esqueleto India de Rey: cadenas cerradas apuntando a flancos opuestos",
                "explanation": "Al cerrar el centro con d5 frente a …e5, el tablero se parte en dos carreras simultáneas. La cadena blanca c4-d5-e4 apunta al flanco de dama, donde la ruptura es c4-c5 atacando la base d6 y abriendo la columna c hacia c7. La cadena negra d6-e5 apunta al rey blanco: primero …f7-f5 contra la base e4, luego …f4 y la avalancha …g5-g4.",
                "tip": "No defiendas con las piezas que deben atacar: el caballo de f6 se retira a d7 o e8 para dejar paso a …f5, y las blancas retiran Cf3 a e1-d3 para apoyar c5 y no quedar encerradas tras …f4.",
                "isSkeletonSlide": true,
                "arrows": [
                  {
                    "from": "c4",
                    "to": "c5",
                    "brush": "blue"
                  },
                  {
                    "from": "f7",
                    "to": "f5",
                    "brush": "yellow"
                  },
                  {
                    "from": "g6",
                    "to": "g5",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "d6",
                    "brush": "red"
                  },
                  {
                    "square": "e4",
                    "brush": "red"
                  },
                  {
                    "square": "c6",
                    "brush": "green"
                  },
                  {
                    "square": "f4",
                    "brush": "yellow"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "c6",
                    "tone": "green"
                  },
                  {
                    "square": "c7",
                    "tone": "blue"
                  },
                  {
                    "square": "d6",
                    "tone": "red"
                  },
                  {
                    "square": "f4",
                    "tone": "yellow"
                  },
                  {
                    "square": "g4",
                    "tone": "yellow"
                  }
                ]
              },
              {
                "fen": "r1bq1rk1/pppnn1bp/3p2p1/3Pp3/2P1Pp2/2N1BP2/PP2B1PP/R2QNRK1 w - - 0 12",
                "orientation": "w",
                "headline": "Plan modelo Mar del Plata: Af2, Tc1 y c5 frente a …g5 y …Cg6",
                "explanation": "Las negras ya cerraron con …f4 ganando espacio delante del rey blanco. Observa la disciplina estratégica de ambos bandos: las blancas no entran en pánico; retiran Af2 (defendiendo g3 y despejando la columna), colocan Tc1 detrás de su ruptura y solo entonces rompen con c5! Mientras tanto, las negras lanzan …g5 y …Cg6 sin gastar ni un tiempo en defender c7. Quien llegue primero gana.",
                "tip": "Piezas clave: las negras conservan el alfil de g7 casi a cualquier precio; las blancas desean cambiar damas para cobrar en el final su ventaja en el flanco de dama.",
                "lastMove": [
                  "f5",
                  "f4"
                ],
                "arrows": [
                  {
                    "from": "e3",
                    "to": "f2",
                    "brush": "green"
                  },
                  {
                    "from": "a1",
                    "to": "c1",
                    "brush": "blue"
                  },
                  {
                    "from": "g6",
                    "to": "g5",
                    "brush": "red"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "f2",
                    "brush": "green"
                  },
                  {
                    "square": "c5",
                    "brush": "blue"
                  },
                  {
                    "square": "f4",
                    "brush": "red"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "c5",
                    "tone": "blue"
                  },
                  {
                    "square": "g5",
                    "tone": "red"
                  }
                ],
                "demoMoves": [
                  {
                    "uci": "e3f2",
                    "caption": "12.Af2!: el alfil se refugia en una casilla segura desde la que defiende g3 y vigila la diagonal hacia c5 y a7.",
                    "arrows": [
                      {
                        "from": "f2",
                        "to": "g3",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "f2",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "uci": "g6g5",
                    "caption": "12…g5!: arranca la avalancha negra hacia …h5, …Cg6 y …g4. En la India de Rey no se pierden tiempos defendiendo c7.",
                    "arrows": [
                      {
                        "from": "g5",
                        "to": "g4",
                        "brush": "red"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "g5",
                        "brush": "yellow"
                      }
                    ]
                  },
                  {
                    "uci": "a1c1",
                    "caption": "13.Tc1!: preparas la ruptura c5 poniendo la torre en la columna que se va a abrir. Romper sin torre detrás regalaría el juego.",
                    "arrows": [
                      {
                        "from": "c4",
                        "to": "c5",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "c1",
                        "brush": "green"
                      },
                      {
                        "square": "c5",
                        "brush": "blue"
                      }
                    ]
                  },
                  {
                    "uci": "e7g6",
                    "caption": "13…Cg6: el caballo entra al ataque mirando h4 y f4. En la siguiente jugada 14.c5! abre la carrera definitiva en el flanco de dama.",
                    "arrows": [
                      {
                        "from": "c4",
                        "to": "c5",
                        "brush": "green"
                      },
                      {
                        "from": "g6",
                        "to": "h4",
                        "brush": "red"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "g6",
                        "brush": "yellow"
                      },
                      {
                        "square": "c5",
                        "brush": "green"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "pawn-s14-p1",
            "sectionId": "pawn-s14",
            "kind": "practice",
            "title": "Práctica guiada: despejar …f5, romper con c5 y lanzar …g4",
            "subtitle": "Ejecuta el ritmo exacto de la India de Rey clásica en ambos flancos",
            "exercises": [
              {
                "id": "pawn-s14-e1",
                "fen": "r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N5/PP2BPPP/R1BQNRK1 b - - 2 9",
                "orientation": "b",
                "prompt": "El centro acaba de cerrarse con d5 y las blancas retiraron Ce1 para evitar …f4 con tiempo. Prepara y ejecuta la ruptura fundamental de la India de Rey.",
                "lastMove": [
                  "f3",
                  "e1"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "f6d7",
                      "f6e8"
                    ],
                    "opponentReplyUci": "c1e3",
                    "praise": "¡Gran jugada de estructura! Retirar el caballo no es pasividad: despejas el camino para que el peón de f7 ataque la base e4.",
                    "commonMistakes": {
                      "c7c6": "…c6? abre el flanco donde mandan las blancas y ayuda a su ruptura c5.",
                      "a7a5": "…a5 gasta tiempo en el flanco equivocado; tu cadena apunta al rey blanco.",
                      "c8d7": "…Ad7 no despeja el peón de f7 y retrasa tu ataque vital."
                    },
                    "whyNotHint": "El peón de f7 no puede saltar sobre tu caballo de f6: retíralo primero a d7 o e8.",
                    "hintArrow": {
                      "from": "f6",
                      "to": "d7",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "f6",
                        "brush": "green"
                      },
                      {
                        "square": "f7",
                        "brush": "blue"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "f7f5"
                    ],
                    "praise": "¡…f5! Golpeas la base e4 de la cadena blanca. Si exf5, …gxf5 despierta al alfil de g7; si f3, …f4 inicia tu tormenta.",
                    "commonMistakes": {
                      "c7c5": "…c5? cierra el flanco de dama pero te deja sin contrajuego mientras …f5 espera."
                    },
                    "whyNotHint": "Ahora que el camino está libre, ataca la base e4 con tu peón de f.",
                    "hintArrow": {
                      "from": "f7",
                      "to": "f5",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s14-e2",
                "fen": "r1bq1rk1/pppn2b1/3p2n1/3Pp1pp/2P1Pp2/2NN1P2/PP2BBPP/2RQ1RK1 w - - 0 15",
                "orientation": "w",
                "prompt": "Ya preparaste el terreno a la perfección: Af2 defiende g3, Tc1 mira la columna c y Cd3 apoya el avance. Lanza la ruptura blanca del flanco de dama.",
                "lastMove": [
                  "h7",
                  "h5"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "c4c5"
                    ],
                    "opponentReplyUci": "d7f6",
                    "praise": "¡c5! Llega con toda la artillería detrás (Tc1, Cd3, Af2). Amenazas cxd6 creando peón pasado y abriendo la columna c hacia c7.",
                    "commonMistakes": {
                      "g2g4": "g4? debilita f4/h4 y permite …fxg3 al paso abriendo líneas gratis contra tu propio rey.",
                      "b2b4": "b4 es jugable, pero c5 ya está lista y golpea de inmediato antes de que llegue …g4.",
                      "g1h1": "Rh1 pierde un tiempo crucial en la carrera de ataques."
                    },
                    "whyNotHint": "Avanza el peón de c4 contra la base negra d6 ahora que Tc1 y Cd3 lo respaldan.",
                    "hintArrow": {
                      "from": "c4",
                      "to": "c5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "c4",
                        "brush": "green"
                      },
                      {
                        "square": "d6",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "c5d6",
                      "c3b5"
                    ],
                    "praise": "¡Imparable! Ya sea abriendo la columna c con cxd6 o saltando con Cb5 hacia c7, tu ataque en el flanco de dama llega a toda velocidad.",
                    "commonMistakes": {
                      "c5c6": "c6? cierra la posición y permite …b6 o …Nf6 dejando tu ataque bloqueado."
                    },
                    "whyNotHint": "Abre la columna c capturando en d6 o invade c7 saltando con el caballo de c3.",
                    "hintArrow": {
                      "from": "c5",
                      "to": "d6",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s14-e3",
                "fen": "r2q2k1/Np1b1rbp/3p1nn1/3Pp1p1/4Pp2/5P2/PPQ1BBPP/2R1NRK1 b - - 2 18",
                "orientation": "b",
                "prompt": "Las blancas acaban de comerse a7 en el flanco de dama. No te entretengas defendiendo peones lejanos: lanza el golpe decisivo de la tormenta de peones contra el rey blanco.",
                "lastMove": [
                  "d1",
                  "c2"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "g5g4"
                    ],
                    "opponentReplyUci": "f3g4",
                    "praise": "¡…g4! Sacrificas peón si hace falta para abrir la columna g y las diagonales hacia el rey blanco, mientras sus piezas están lejos en a7.",
                    "commonMistakes": {
                      "g7f8": "…Af8 es demasiado pasiva; si no rompes ahora en el rey, los peones pasados blancos de dama ganan solos.",
                      "a8a7": "…Txa7? entrega calidad por un caballo sin ataque.",
                      "b7b6": "…b6 intenta tapar el flanco de dama pero te hace perder la carrera mortal en el rey."
                    },
                    "whyNotHint": "Abre líneas delante del rey blanco empujando el peón de g5.",
                    "hintArrow": {
                      "from": "g5",
                      "to": "g4",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "g5",
                        "brush": "green"
                      },
                      {
                        "square": "f3",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "f4f3"
                    ],
                    "praise": "¡…f3! Abres la gran diagonal y rompes por completo el escudo del rey blanco; si g3 o Axf3, las piezas negras invaden por la columna g y f4 con ataque ganador.",
                    "commonMistakes": {
                      "f6e4": "¡Cuidado! …Cxe4 pierde pieza limpia ante Dxe4; empuja primero …f3 destrozando la cobertura del rey.",
                      "a8a7": "…Txa7? sigue entregando calidad innecesariamente."
                    },
                    "whyNotHint": "Aprovecha que f3 ha desaparecido: empuja tu peón de f4 a f3 para demoler el enroque blanco.",
                    "hintArrow": {
                      "from": "f4",
                      "to": "f3",
                      "brush": "green"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "pawn-s15",
        "number": 15,
        "chapterNumber": 4,
        "title": "Grünfeld: el centro móvil de peones bajo presión",
        "summary": "Aprende a gestionar el clásico centro blanco c3-d4-e4 de la Grünfeld: el peón de d4 es a la vez tu mayor fuerza y el blanco de …c5 y el alfil de g7. Descubre cuándo avanzar d5 y cómo defender c3.",
        "lessons": [
          {
            "id": "pawn-s15-t1",
            "sectionId": "pawn-s15",
            "kind": "theory",
            "title": "Esqueleto y plan modelo: apoyar el centro y romper con d5",
            "subtitle": "Cómo sostener d4-c3 con piezas antes de movilizar d5 en la Grünfeld",
            "theorySteps": [
              {
                "fen": "6k1/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/6K1 w - - 0 1",
                "orientation": "w",
                "headline": "Esqueleto Grünfeld: centro móvil c3-d4-e4 contra la presión desde la distancia",
                "explanation": "Tras 4.cxd5 Cxd5 5.e4 Cxc3 6.bxc3, las blancas obtienen un centro impresionante (c3-d4-e4) pero sin peón de b, y las negras tienen mayoría de 2 contra 1 en el flanco de dama y la gran diagonal despejada para el alfil de g7. El centro blanco solo vale si puede moverse (d4-d5 bien apoyado); mientras esté quieto, …c5 y Ag7 presionan sin descanso sobre d4 y su cimiento c3.",
                "tip": "Error clásico de club con blancas: empujar d5 demasiado pronto sin torres ni dama detrás, regalando c4 y e5 a los caballos negros y dejando c3 indefenso.",
                "isSkeletonSlide": true,
                "arrows": [
                  {
                    "from": "d4",
                    "to": "d5",
                    "brush": "blue"
                  },
                  {
                    "from": "c7",
                    "to": "c5",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "d4",
                    "brush": "red"
                  },
                  {
                    "square": "c3",
                    "brush": "red"
                  },
                  {
                    "square": "d5",
                    "brush": "green"
                  },
                  {
                    "square": "c4",
                    "brush": "yellow"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "d4",
                    "tone": "red"
                  },
                  {
                    "square": "c3",
                    "tone": "red"
                  },
                  {
                    "square": "d5",
                    "tone": "green"
                  },
                  {
                    "square": "c4",
                    "tone": "yellow"
                  },
                  {
                    "square": "a2",
                    "tone": "purple"
                  }
                ]
              },
              {
                "fen": "r2q1rk1/pp2ppbp/4b1p1/n7/3PP3/3BBP2/P3N1PP/R2Q1RK1 w - - 1 14",
                "orientation": "w",
                "headline": "Plan modelo Grünfeld: coordinar Tc1, Dd2 y Tfd1 antes de lanzar d5",
                "explanation": "Las negras ya abrieron la columna c con …cxd4 y ocuparon a5/e6 mirando c4. Observa cómo las blancas NO empujan d5 a ciegas: primero colocan la torre en c1, la dama en d2 y la otra torre en d1 para que, cuando d4 avance a d5, todo el ejército respalde el centro móvil y proteja el peón de a2/d5. Las negras conservan su alfil de g7 y buscan cambiar damas si el centro blanco se atasca.",
                "tip": "Con negras, nunca captures …cxd4 demasiado pronto sin piezas listas en la columna c y la diagonal g7; solo ayudarías a las blancas a abrir líneas para sus alfiles.",
                "lastMove": [
                  "g4",
                  "e6"
                ],
                "arrows": [
                  {
                    "from": "a1",
                    "to": "c1",
                    "brush": "green"
                  },
                  {
                    "from": "d1",
                    "to": "d2",
                    "brush": "blue"
                  },
                  {
                    "from": "d4",
                    "to": "d5",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "d4",
                    "brush": "blue"
                  },
                  {
                    "square": "d5",
                    "brush": "green"
                  },
                  {
                    "square": "c4",
                    "brush": "red"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "d5",
                    "tone": "green"
                  },
                  {
                    "square": "c4",
                    "tone": "red"
                  }
                ],
                "demoMoves": [
                  {
                    "uci": "a1c1",
                    "caption": "14.Tc1!: primero disputas la columna c abierta y defiendes indirectamente c4. Preparar vale tanto como romper.",
                    "arrows": [
                      {
                        "from": "c1",
                        "to": "c5",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "c1",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "uci": "e6a2",
                    "caption": "14…Axa2: las negras comen el peón lateral confiando en su mayoría, pero alejan su alfil del centro.",
                    "arrows": [
                      {
                        "from": "d4",
                        "to": "d5",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "a2",
                        "brush": "yellow"
                      }
                    ]
                  },
                  {
                    "uci": "d1a4",
                    "caption": "15.Da4!: atacas al alfil de a2 y el caballo de a5, manteniendo el centro intacto para avanzar d5 con fuerza.",
                    "arrows": [
                      {
                        "from": "a4",
                        "to": "a2",
                        "brush": "green"
                      },
                      {
                        "from": "a4",
                        "to": "a5",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "a4",
                        "brush": "green"
                      },
                      {
                        "square": "a2",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "uci": "a2e6",
                    "caption": "15…Ae6: el alfil vuelve a vigilar d5, y ahora tras 16.d5! Ad7 17.Da3 las blancas imponen su avalancha central con piezas activas.",
                    "arrows": [
                      {
                        "from": "d4",
                        "to": "d5",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "d5",
                        "brush": "green"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "pawn-s15-p1",
            "sectionId": "pawn-s15",
            "kind": "practice",
            "title": "Práctica guiada: golpear con …c5, romper con d5 y ocupar c4",
            "subtitle": "Equilibra la fuerza del centro móvil blanco contra el contrajuego hipermoderno negro",
            "exercises": [
              {
                "id": "pawn-s15-e1",
                "fen": "rnbqk2r/ppp1ppbp/6p1/8/2BPP3/2P5/P4PPP/R1BQK1NR b KQkq - 2 7",
                "orientation": "b",
                "prompt": "Las blancas acaban de formar el centro móvil c3-d4-e4 y desarrollaron Ac4. Golpea inmediatamente el centro blanco antes de que se consolide.",
                "lastMove": [
                  "f1",
                  "c4"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "c7c5"
                    ],
                    "opponentReplyUci": "g1e2",
                    "praise": "¡…c5! La ruptura obligatoria de la Grünfeld: atacas d4 de inmediato y abres la diagonal del alfil de g7.",
                    "commonMistakes": {
                      "e8g8": "…O-O permite Ce2, O-O y c4/Ae3 consolidando el centro sin presión inmediata; …c5 golpea primero.",
                      "b7b6": "…b6 deja el centro blanco intacto y expone la diagonal a8-h1.",
                      "b8c6": "…Cc6 antes de …c5 bloquea tu propio peón de ruptura."
                    },
                    "whyNotHint": "Ataca directamente el peón de d4 con tu peón de c para abrir la gran diagonal al alfil de g7.",
                    "hintArrow": {
                      "from": "c7",
                      "to": "c5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "c7",
                        "brush": "green"
                      },
                      {
                        "square": "d4",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "b8c6",
                      "e8g8"
                    ],
                    "praise": "¡Perfecto! Acumulas presión de piezas sobre d4 (sin capturar …cxd4 prematuramente) obligando a las blancas a defender su centro.",
                    "commonMistakes": {
                      "c5d4": "…cxd4? demasiado pronto permite cxd4 dejando un centro blanco sano y diagonales abiertas para sus alfiles."
                    },
                    "whyNotHint": "Mantén la tensión en d4 y suma el caballo de b8 (o enroca) para aumentar la presión sobre el centro.",
                    "hintArrow": {
                      "from": "b8",
                      "to": "c6",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s15-e2",
                "fen": "2r2rk1/pb1qppbp/1p4p1/n7/3PP3/3BB3/P2QNPPP/2RR2K1 w - - 3 16",
                "orientation": "w",
                "prompt": "Has completado la preparación modelo: Dd2, Tc1, Tfd1 y Ae3 respaldan tu centro. Es el momento exacto de poner en marcha el centro móvil.",
                "lastMove": [
                  "d8",
                  "d7"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "d4d5"
                    ],
                    "opponentReplyUci": "c8c1",
                    "praise": "¡d5! Con todas las piezas detrás, el avance gana espacio, corta al alfil de b7 y prepara el ataque en el centro y el rey.",
                    "commonMistakes": {
                      "f2f3": "f3 es innecesariamente lenta cuando ya tienes todo listo para d5.",
                      "h2h3": "h3 regala tiempo para que las negras cambien en c1 y bloqueen con …e6.",
                      "e3h6": "Ah6 es interesante, pero d5 aprovecha el momento exacto para fijar tu ventaja central."
                    },
                    "whyNotHint": "Moviliza tu peón central de d4 ahora que tus torres y dama lo respaldan.",
                    "hintArrow": {
                      "from": "d4",
                      "to": "d5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "d4",
                        "brush": "green"
                      },
                      {
                        "square": "d5",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "d1c1"
                    ],
                    "praise": "¡Txc1! Mantienes el control de la columna c abierta y tu peón de d5 restringe a todo el ejército negro.",
                    "commonMistakes": {
                      "e2c1": "Cxc1? aleja el caballo del juego pasivamente y deja la torre de f1 sin actividad."
                    },
                    "whyNotHint": "Recaptura en c1 con la torre para adueñarte de la columna abierta.",
                    "hintArrow": {
                      "from": "d1",
                      "to": "c1",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s15-e3",
                "fen": "r2q1rk1/pp2ppbp/2n3p1/2p5/2BPP1b1/2P1BP2/P3N1PP/R2Q1RK1 b - - 0 11",
                "orientation": "b",
                "prompt": "Las blancas han jugado f3 para expulsar tu alfil de g4, pero dejaron débil la casilla c4 y su alfil de c4 expuesto. Ejecuta el contragolpe típico negro para conquistar c4 y presionar el centro.",
                "lastMove": [
                  "f2",
                  "f3"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "c6a5"
                    ],
                    "opponentReplyUci": "c4d3",
                    "praise": "¡…Ca5! Atacas el alfil de c4 con ganancia de tiempo y te diriges a la casilla fuerte c4, debilitando la defensa blanca de d4.",
                    "commonMistakes": {
                      "g4d7": "…Ad7 retrocede pasivamente sin explotar la debilidad que dejó f3.",
                      "g4c8": "…Ac8 devuelve el alfil a casa regalando un tiempo entero.",
                      "c5d4": "…cxd4? antes de …Ca5 deja que las blancas recapturen cxd4 y salven su alfil sin perder tiempos."
                    },
                    "whyNotHint": "Ataca el alfil blanco de c4 con tu caballo de c6 ganando un tiempo crucial.",
                    "hintArrow": {
                      "from": "c6",
                      "to": "a5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "c6",
                        "brush": "green"
                      },
                      {
                        "square": "c4",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "c5d4"
                    ],
                    "praise": "¡…cxd4! Ahora sí abres la columna c y la diagonal del alfil de g7 justo cuando el alfil blanco ya fue desviado a d3.",
                    "commonMistakes": {
                      "g4e6": "…Ae6 sin tomar primero permite d5! atacando tu alfil y encerrando el juego."
                    },
                    "whyNotHint": "Resuelve ahora la tensión central capturando en d4 antes de que las blancas puedan avanzar d5.",
                    "hintArrow": {
                      "from": "c5",
                      "to": "d4",
                      "brush": "green"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "pawn-s16",
        "number": 16,
        "chapterNumber": 4,
        "title": "Inglesa: la garra de Botvinnik y el Erizo",
        "summary": "Domina las dos estructuras emblemáticas de 1.c4: el triángulo blanco c4-d3-e4 que controla d5 para romper en los flancos (f4 o b4), y el Erizo negro (a6-b6-d6-e6), que resiste con paciencia hasta estallar con …d5 o …b5.",
        "lessons": [
          {
            "id": "pawn-s16-t1",
            "sectionId": "pawn-s16",
            "kind": "theory",
            "title": "Esqueleto y plan modelo: la garra de Botvinnik y sus rupturas",
            "subtitle": "Cómo apretar con c4-d3-e4 y preparar la expansión de flanco sin impaciencia",
            "theorySteps": [
              {
                "fen": "6k1/5ppp/pp1pp3/8/2P1P3/3P2P1/PP3P1P/6K1 w - - 0 1",
                "orientation": "w",
                "headline": "Esqueleto Inglesa: la garra c4-d3-e4 contra las púas del Erizo",
                "explanation": "La garra de Botvinnik (c4-d3-e4 junto al fianchetto en g2) ejerce un dominio total sobre d5 y f5; a cambio cede la casilla d4, pero rompe desde los flancos con f2-f4 o b2-b4. Frente a ella, el Erizo negro (a6-b6-d6-e6) acepta menos espacio a cambio de una fortaleza sin debilidades que vigila toda la quinta fila y espera el momento exacto para liberar toda su energía con …d6-d5 o …b6-b5.",
                "tip": "La regla de oro en ambas estructuras es la paciencia: avanzar c5 o e5 por impaciencia contra el Erizo regala el centro; romper …d5 o …b5 sin todas las piezas desplegadas abre líneas al rival.",
                "isSkeletonSlide": true,
                "arrows": [
                  {
                    "from": "f2",
                    "to": "f4",
                    "brush": "blue"
                  },
                  {
                    "from": "b2",
                    "to": "b4",
                    "brush": "blue"
                  },
                  {
                    "from": "d6",
                    "to": "d5",
                    "brush": "yellow"
                  },
                  {
                    "from": "b6",
                    "to": "b5",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "d5",
                    "brush": "green"
                  },
                  {
                    "square": "c4",
                    "brush": "blue"
                  },
                  {
                    "square": "e4",
                    "brush": "blue"
                  },
                  {
                    "square": "d6",
                    "brush": "red"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "d5",
                    "tone": "green"
                  },
                  {
                    "square": "f5",
                    "tone": "green"
                  },
                  {
                    "square": "d4",
                    "tone": "yellow"
                  },
                  {
                    "square": "b5",
                    "tone": "purple"
                  },
                  {
                    "square": "d6",
                    "tone": "red"
                  }
                ]
              },
              {
                "fen": "r2q1rk1/ppp1n1bp/2npb1p1/3Npp2/2P1P3/3P2P1/PP2NPBP/R1BQ1RK1 w - - 2 10",
                "orientation": "w",
                "headline": "Plan modelo de la garra de Botvinnik: expansión en el flanco de dama con Tb1-a3-b4",
                "explanation": "Con la garra c4-d3-e4 intacta y el caballo instalado en d5, las blancas no tocan el centro: preparan la ruptura de flanco b4 con Tb1 y a3, apoyadas por el poderoso alfil de g2 que barre la gran diagonal. Conserva tu alfil de g2 y evita cambiar piezas sin ganar una casilla; si las negras se lanzan en el flanco de rey con …f5, tu contrajuego en el flanco de dama llega con fuerza.",
                "tip": "En la Inglesa con garra, tus rupturas naturales son b4 (apoyada por Tb1 y a3) o f4 (con el caballo en e2), siempre con piezas detrás.",
                "lastMove": [
                  "c8",
                  "e6"
                ],
                "arrows": [
                  {
                    "from": "a1",
                    "to": "b1",
                    "brush": "green"
                  },
                  {
                    "from": "a2",
                    "to": "a3",
                    "brush": "blue"
                  },
                  {
                    "from": "g2",
                    "to": "b7",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "d5",
                    "brush": "green"
                  },
                  {
                    "square": "b4",
                    "brush": "blue"
                  },
                  {
                    "square": "g2",
                    "brush": "green"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "b4",
                    "tone": "blue"
                  },
                  {
                    "square": "d5",
                    "tone": "green"
                  }
                ],
                "demoMoves": [
                  {
                    "uci": "a1b1",
                    "caption": "10.Tb1!: preparas la expansión b4 poniendo la torre detrás del peón y saliendo de la gran diagonal de Ag7.",
                    "arrows": [
                      {
                        "from": "b2",
                        "to": "b4",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "b1",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "uci": "d8d7",
                    "caption": "10…Dd7: las negras conectan torres y preparan …Ah3 para intentar cambiar tu valioso alfil de g2.",
                    "arrows": [
                      {
                        "from": "e6",
                        "to": "h3",
                        "brush": "yellow"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "d7",
                        "brush": "yellow"
                      }
                    ]
                  },
                  {
                    "uci": "b2b4",
                    "caption": "11.b4!: la ruptura de flanco gana espacio, amenaza b5 expulsando al caballo de c6 y activa la gran diagonal de Ag2.",
                    "arrows": [
                      {
                        "from": "b4",
                        "to": "b5",
                        "brush": "green"
                      },
                      {
                        "from": "g2",
                        "to": "c6",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "b4",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "uci": "a8e8",
                    "caption": "11…Tae8: las negras refuerzan el centro para preparar …Cd8 y …c6, pero con 12.b5 las blancas ya dominan el flanco de dama y la casilla d5.",
                    "arrows": [
                      {
                        "from": "b4",
                        "to": "b5",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "b5",
                        "brush": "blue"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "pawn-s16-p1",
            "sectionId": "pawn-s16",
            "kind": "practice",
            "title": "Práctica guiada: romper con f4 en la garra y estallar con …d5 / …b5 en el Erizo",
            "subtitle": "Temporiza las rupturas exactas de la Inglesa y el Erizo",
            "exercises": [
              {
                "id": "pawn-s16-e1",
                "fen": "r4rk1/pppqnpbp/2np2p1/4p3/2P1P3/2NPB1Pb/PP1QNPBP/R4RK1 w - - 7 11",
                "orientation": "w",
                "prompt": "Has completado la garra de Botvinnik (c4-d3-e4) y tus piezas están coordinadas. No regales tu alfil de g2 sin compensación: prepara el ataque de flanco o conserva el alfil y lanza f4.",
                "lastMove": [
                  "e6",
                  "h3"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "f2f4"
                    ],
                    "opponentReplyUci": "h3g2",
                    "praise": "¡f4! Activas la ruptura del flanco de rey con tus piezas listas detrás de la garra, abriendo la columna f y atacando e5.",
                    "commonMistakes": {
                      "c4c5": "c5? por impaciencia rompe tu propia garra y entrega d5 a las negras.",
                      "d3d4": "d4? demasiado pronto permite …exd4 Cxd4 …Axg2 Rxg2 y pierdes tensión sin necesidad."
                    },
                    "whyNotHint": "Ejecuta la ruptura de flanco de rey de la garra de Botvinnik con el peón de f2.",
                    "hintArrow": {
                      "from": "f2",
                      "to": "f4",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "f2",
                        "brush": "green"
                      },
                      {
                        "square": "e5",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "g1g2"
                    ],
                    "praise": "¡Rxg2! El rey queda seguro, la columna f se prepara para abrirse tras f5 o fxe5 y tu ventaja de espacio crece.",
                    "commonMistakes": {
                      "f1f2": "¡No dejes el alfil de g2 gratis! Recaptura con el rey."
                    },
                    "whyNotHint": "Recaptura el alfil negro en g2 con tu rey.",
                    "hintArrow": {
                      "from": "g1",
                      "to": "g2",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s16-e2",
                "fen": "1qr1rbk1/1b1n1ppp/pp1ppn2/8/2PNP3/1PN1Q1PP/PB3PBK/2RR4 b - - 6 17",
                "orientation": "b",
                "prompt": "Erizo clásico completamente armado (…a6, …b6, …d6, …e6, …Ab7, …Db8, …Tc8, …Te8, …Af8). Las blancas acaban de jugar Rh2 relajando el control sobre d5. ¡Es la hora de estallar!",
                "lastMove": [
                  "g1",
                  "h2"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "d6d5"
                    ],
                    "opponentReplyUci": "e4d5",
                    "praise": "¡…d5! La ruptura liberadora soñada del Erizo: con todas tus piezas desplegadas detrás de las púas, el centro blanco se resquebraja.",
                    "commonMistakes": {
                      "h7h6": "…h6 espera sin motivo cuando la ruptura …d5 ya está lista y es totalmente ventajosa.",
                      "g7g6": "…g6 debilita d6 y f6 sin liberar tu posición.",
                      "b7a8": "…Aa8 es demasiado pasiva cuando …d5 iguala y toma la iniciativa."
                    },
                    "whyNotHint": "Dispara la ruptura central del Erizo aprovechando que tu torre de e8, alfil de b7 y caballo de f6 la apoyan.",
                    "hintArrow": {
                      "from": "d6",
                      "to": "d5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "d6",
                        "brush": "green"
                      },
                      {
                        "square": "d5",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "e6d5"
                    ],
                    "praise": "¡…exd5! Abres la columna e para tu torre, activas el alfil de b7 y ahora tus piezas antes comprimidas invaden el tablero.",
                    "commonMistakes": {
                      "f6d5": "…Cxd5 permite Cxd5 …exd5 y cede la diagonal larga."
                    },
                    "whyNotHint": "Recaptura con el peón de e para abrir la columna e y atacar la dama/piezas blancas.",
                    "hintArrow": {
                      "from": "e6",
                      "to": "d5",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s16-e3",
                "fen": "1qr1r1k1/1b1nbppp/pp1ppn2/8/2PNP3/1PN1QPP1/PB4BP/2RR2K1 b - - 0 16",
                "orientation": "b",
                "prompt": "Las blancas han jugado f3 consolidando e4 y vigilando d5, pero descuidaron la defensa de c4 y la casilla b5. Lanza la segunda ruptura característica del Erizo.",
                "lastMove": [
                  "f2",
                  "f3"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "b6b5"
                    ],
                    "opponentReplyUci": "c4b5",
                    "praise": "¡…b5! Si las blancas bloquean …d5, el Erizo muerde por el flanco de dama atacando c4 y socavando el centro blanco.",
                    "commonMistakes": {
                      "h7h6": "…h6 permite a las blancas completar a3 y frenar …b5 para siempre.",
                      "b8a8": "…Da8 es muy pasiva comparada con la ruptura activa …b5.",
                      "d6d5": "…d5 ahora choca con cxd5 …exd5 y el caballo de d4 más c4 presionan demasiado; …b5 es mucho más limpia."
                    },
                    "whyNotHint": "Empuja la púa del flanco de dama para golpear el peón blanco de c4.",
                    "hintArrow": {
                      "from": "b6",
                      "to": "b5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "b6",
                        "brush": "green"
                      },
                      {
                        "square": "c4",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "a6b5"
                    ],
                    "praise": "¡…axb5! El peón de c4 desapareció, tu torre de c8 y dama de b8 cobran vida y la columna a/b te da un contrajuego excelente.",
                    "commonMistakes": {
                      "d6d5": "…d5? deja un peón de menos limpio sin compensación."
                    },
                    "whyNotHint": "Recaptura en b5 con tu peón de a para abrir líneas y mantener el peón de b5 activo.",
                    "hintArrow": {
                      "from": "a6",
                      "to": "b5",
                      "brush": "green"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "pawn-s17",
        "number": 17,
        "chapterNumber": 4,
        "title": "Stonewall (la muralla, casilla e5 y alfil malo)",
        "summary": "Aprende los dos secretos absolutos de la Muralla Stonewall (c6-d5-e6-f5): el bando defensor ocupa e5 y cambia los alfiles buenos para dejar al rival con su alfil malo; el bando de la muralla ataca el rey y busca cambiar su alfil encerrado.",
        "lessons": [
          {
            "id": "pawn-s17-t1",
            "sectionId": "pawn-s17",
            "kind": "theory",
            "title": "Esqueleto y plan modelo: la casilla e5 y el cambio de alfiles buenos",
            "subtitle": "Cómo desarmar la Stonewall negra cambiando el alfil de d6 con Aa3",
            "theorySteps": [
              {
                "fen": "6k1/pp4pp/2p1p3/3p1p2/2PP4/6P1/PP2PP1P/6K1 w - - 0 1",
                "orientation": "w",
                "headline": "Esqueleto Stonewall: muro c6-d5-e6-f5, agujero e5 y alfil malo de c8",
                "explanation": "La muralla negra c6-d5-e6-f5 controla con hierro la casilla e4 para un caballo negro y respalda un ataque en el flanco de rey. El precio es doble y permanente: la casilla e5 queda como un agujero eterno para un caballo blanco, y el alfil negro de c8 queda encerrado detrás de sus propios peones en casillas claras. Las blancas atacan la muralla con cxd5, b4-b5 y Ce5.",
                "tip": "Regla de oro de la Stonewall: el bando contra la muralla quiere cambiar el alfil bueno rival (Ad6) con Aa3 para llegar a un final de caballo bueno en e5 contra alfil malo de c8.",
                "isSkeletonSlide": true,
                "arrows": [
                  {
                    "from": "c4",
                    "to": "d5",
                    "brush": "blue"
                  },
                  {
                    "from": "b2",
                    "to": "b4",
                    "brush": "blue"
                  },
                  {
                    "from": "f5",
                    "to": "f4",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "e5",
                    "brush": "green"
                  },
                  {
                    "square": "e4",
                    "brush": "yellow"
                  },
                  {
                    "square": "d5",
                    "brush": "red"
                  },
                  {
                    "square": "c8",
                    "brush": "red"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "e5",
                    "tone": "green"
                  },
                  {
                    "square": "e4",
                    "tone": "yellow"
                  },
                  {
                    "square": "c6",
                    "tone": "red"
                  },
                  {
                    "square": "c5",
                    "tone": "blue"
                  }
                ]
              },
              {
                "fen": "rnbq1rk1/pp4pp/2pbpn2/3p1p2/2PP4/1P3NP1/P3PPBP/RNBQ1RK1 w - - 1 8",
                "orientation": "w",
                "headline": "Plan modelo anti-Stonewall: Aa3 para cambiar el alfil bueno y conquistar e5",
                "explanation": "El alfil negro de d6 es la joya atacante de la Stonewall (apunta a h2 y vigila e5), mientras el de c8 es un peón grande encerrado. Con 8.Aa3! las blancas obligan a cambiar los alfiles de casillas oscuras/claras buenos (Ad6 por Aa3), dejando a las negras solo con su alfil malo de c8. Después, un caballo blanco se instalará en e5 y las blancas dominarán toda la partida.",
                "tip": "Como defensor contra la Stonewall, jamás cambies tu alfil bueno por el alfil malo de c8 sin compensación enorme: ¡su alfil malo es tu mejor aliado!",
                "lastMove": [
                  "e8",
                  "g8"
                ],
                "arrows": [
                  {
                    "from": "c1",
                    "to": "a3",
                    "brush": "green"
                  },
                  {
                    "from": "f3",
                    "to": "e5",
                    "brush": "blue"
                  },
                  {
                    "from": "d6",
                    "to": "a3",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "a3",
                    "brush": "green"
                  },
                  {
                    "square": "d6",
                    "brush": "red"
                  },
                  {
                    "square": "e5",
                    "brush": "blue"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "e5",
                    "tone": "green"
                  },
                  {
                    "square": "c8",
                    "tone": "red"
                  }
                ],
                "demoMoves": [
                  {
                    "uci": "c1a3",
                    "caption": "8.Aa3!: la jugada posicional más famosa contra la Stonewall. Cambia el único alfil activo negro y deja a las negras con su alfil malo de c8.",
                    "arrows": [
                      {
                        "from": "a3",
                        "to": "d6",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "a3",
                        "brush": "green"
                      },
                      {
                        "square": "d6",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "uci": "d6a3",
                    "caption": "8…Axa3: si las negras evitan el cambio retirando …Ae7, ceden el control de e5 y la diagonal a3-f8.",
                    "arrows": [
                      {
                        "from": "b1",
                        "to": "a3",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "a3",
                        "brush": "yellow"
                      }
                    ]
                  },
                  {
                    "uci": "b1a3",
                    "caption": "9.Cxa3: el caballo volverá pronto vía c2-e1-d3 o c2-e3 hacia e5. El alfil bueno negro ha desaparecido.",
                    "arrows": [
                      {
                        "from": "f3",
                        "to": "e5",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "a3",
                        "brush": "green"
                      },
                      {
                        "square": "e5",
                        "brush": "blue"
                      }
                    ]
                  },
                  {
                    "uci": "d8e7",
                    "caption": "9…De7: la dama ataca el caballo de a3, pero tras 10.Cc2 y 11.Ce5 las blancas dominan e5 y todas las casillas claras mientras el alfil de c8 sigue atrapado.",
                    "arrows": [
                      {
                        "from": "a3",
                        "to": "c2",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "e5",
                        "brush": "green"
                      },
                      {
                        "square": "c8",
                        "brush": "red"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "pawn-s17-p1",
            "sectionId": "pawn-s17",
            "kind": "practice",
            "title": "Práctica guiada: cambiar alfiles buenos, ocupar e5 y activar el alfil malo",
            "subtitle": "Domina las decisiones estratégicas clave de la Stonewall con ambos colores",
            "exercises": [
              {
                "id": "pawn-s17-e1",
                "fen": "rnbqk2r/pp4pp/2pbpn2/3p1p2/2PP4/1P3NP1/P3PPBP/RNBQ1RK1 w kq - 1 8",
                "orientation": "w",
                "prompt": "Las negras han construido la muralla Stonewall con …Ad6. Ejecuta el cambio estratégico de alfiles que deja al rival atrapado con su alfil malo de c8.",
                "lastMove": [
                  "f8",
                  "d6"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "c1a3"
                    ],
                    "opponentReplyUci": "d6a3",
                    "praise": "¡Aa3! Fuerzas el cambio directo del alfil bueno negro de d6; el alfil malo de c8 quedará encerrado detrás de la muralla.",
                    "commonMistakes": {
                      "c4c5": "c5? cierra el flanco de dama y permite …Ac7 seguido de …e5 o …Ce4 sin contrajuego blanco en la columna c.",
                      "b1c3": "Cc3 es jugable, pero retrasar Aa3 permite …b6 y …Ab7 activando el alfil malo negro.",
                      "f3e5": "Ce5 ahora permite …Axe5 dxe5 …Cg4 ganando el peón."
                    },
                    "whyNotHint": "Desarrolla tu alfil de c1 a la diagonal a3-f8 para eliminar el alfil bueno de d6.",
                    "hintArrow": {
                      "from": "c1",
                      "to": "a3",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "c1",
                        "brush": "green"
                      },
                      {
                        "square": "d6",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "b1a3"
                    ],
                    "praise": "¡Cxa3! El alfil bueno negro ya no existe y ahora prepararás Ce5 y Cc2-d3 con clara ventaja estructural.",
                    "commonMistakes": {
                      "d1c1": "¡No dejes el alfil de a3 sin capturar! Recaptura con el caballo."
                    },
                    "whyNotHint": "Recaptura en a3 con el caballo de b1.",
                    "hintArrow": {
                      "from": "b1",
                      "to": "a3",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s17-e2",
                "fen": "r1b2rk1/pp1nq1pp/2pbpn2/3p1p2/2PP4/1P3NP1/PBQ1PPBP/RN3RK1 w - - 3 10",
                "orientation": "w",
                "prompt": "Tu caballo de f3 mira el agujero permanente de la Stonewall. Ocupa e5 y refuerza el dominio cuando las negras intenten disputarlo.",
                "lastMove": [
                  "b8",
                  "d7"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "f3e5"
                    ],
                    "opponentReplyUci": "f6e4",
                    "praise": "¡Ce5! Tu caballo se clava en el corazón de la posición negra; ningún peón podrá echarlo jamás.",
                    "commonMistakes": {
                      "c4c5": "c5? libera la tensión de d5 y deja al alfil de d6 escapar a c7 para preparar …e5.",
                      "a2a3": "a3 es lenta cuando ya puedes ocupar el puesto avanzado e5."
                    },
                    "whyNotHint": "Instala tu caballo de f3 en el agujero eterno que dejó la muralla c6-d5-e6-f5.",
                    "hintArrow": {
                      "from": "f3",
                      "to": "e5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "f3",
                        "brush": "green"
                      },
                      {
                        "square": "e5",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "e5d3",
                      "f2f3",
                      "b1d2"
                    ],
                    "praise": "¡Excelente criterio! Con f3 expulsas al caballo de e4, o con Cd2/Cd3 refuerzas el control central sin ceder e5.",
                    "commonMistakes": {
                      "e5d7": "Cxd7? cambia tu glorioso caballo de e5 por un caballo pasivo de d7."
                    },
                    "whyNotHint": "Desaloja al caballo negro de e4 con f3 o desarrolla Cd2 manteniendo el dominio de e5.",
                    "hintArrow": {
                      "from": "e5",
                      "to": "d3",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s17-e3",
                "fen": "rnb2rk1/pp2q1pp/2pbpn2/3p1p2/2PP4/2N2NP1/PPQ1PPBP/R1BR2K1 b - - 5 9",
                "orientation": "b",
                "prompt": "Juegas la Stonewall con negras. Tus piezas necesitan actividad antes de que las blancas ocupen e5 y abran el flanco de dama. Ejecuta el plan clásico negro: ocupa e4 o resuelve tu alfil malo de c8.",
                "lastMove": [
                  "f1",
                  "d1"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "f6e4",
                      "b7b6"
                    ],
                    "opponentReplyUci": "a1b1",
                    "praise": "¡Bien jugado! Ya sea plantando …Ce4 en el puesto avanzado de la muralla o preparando …Ab7/…Aa6 con …b6, evitas quedar pasivo.",
                    "commonMistakes": {
                      "d5c4": "…dxc4? deshace tu propia muralla, entrega el centro y activa el alfil de g2.",
                      "h7h6": "…h6 es pasiva y desperdicia un tiempo vital en la Stonewall."
                    },
                    "whyNotHint": "Usa el puesto avanzado que crea tu muralla (e4) o prepara la salida de tu alfil de c8 con …b6.",
                    "hintArrow": {
                      "from": "f6",
                      "to": "e4",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "f6",
                        "brush": "green"
                      },
                      {
                        "square": "e4",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "b8d7",
                      "b7b6",
                      "f8f6"
                    ],
                    "praise": "¡Gran coordinación! Con …Cd7 (reforzando e4 y preparando …Tf6-h6) o …b6 (liberando el alfil de c8), la muralla cobra vida ofensiva.",
                    "commonMistakes": {
                      "e4c3": "…Cxc3? sin motivo cambia tu mejor pieza y refuerza el centro blanco."
                    },
                    "whyNotHint": "Apoya tu ataque y libera el desarrollo con …Cd7, …b6 o el paso de torre …Tf6.",
                    "hintArrow": {
                      "from": "b8",
                      "to": "d7",
                      "brush": "green"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "pawn-s18",
        "number": 18,
        "chapterNumber": 4,
        "title": "Leningrado (centro negro móvil y ruptura …e5)",
        "summary": "Domina la variante más dinámica de la Holandesa: las negras combinan …f5 con el fianchetto de g7 y preparan la ruptura …e5 con …De8 y …c6, mientras las blancas responden con d5 (creando el hueco e6) o b4-b5.",
        "lessons": [
          {
            "id": "pawn-s18-t1",
            "sectionId": "pawn-s18",
            "kind": "theory",
            "title": "Esqueleto y plan modelo: preparar …e5 y crear el centro móvil negro",
            "subtitle": "Cómo coordinar De8, Ag7 y …c6 para golpear el centro con …e5",
            "theorySteps": [
              {
                "fen": "6k1/pp2p2p/2pp2p1/5p2/2PP4/6P1/PP2PP1P/6K1 b - - 0 1",
                "orientation": "b",
                "headline": "Esqueleto Leningrado: fianchetto …g6, peón en f5 y proyecto …e5",
                "explanation": "En la Holandesa Leningrado las negras no levantan un muro rígido en d5: dejan su peón en d6 y fianchetan el alfil en g7 para preparar la ruptura central …e7-e5. Si …e5 se consolida, las negras consiguen un centro móvil e5-f5 (o la cuña …e4) con la gran diagonal abierta. Las blancas luchan contra ello cerrando a tiempo con d5 (dejando débil e6) o expandiéndose con b4-b5 en el flanco de dama.",
                "tip": "No juegues …e5 sin apoyo de …De8, …Cc6/…Ca6 o …c6: tras dxe5 las blancas presionarían d6 y debilitarían la casilla e6.",
                "isSkeletonSlide": true,
                "arrows": [
                  {
                    "from": "e7",
                    "to": "e5",
                    "brush": "yellow"
                  },
                  {
                    "from": "d4",
                    "to": "d5",
                    "brush": "blue"
                  },
                  {
                    "from": "b2",
                    "to": "b4",
                    "brush": "blue"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "e5",
                    "brush": "green"
                  },
                  {
                    "square": "f5",
                    "brush": "yellow"
                  },
                  {
                    "square": "e6",
                    "brush": "red"
                  },
                  {
                    "square": "d5",
                    "brush": "blue"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "e5",
                    "tone": "green"
                  },
                  {
                    "square": "e4",
                    "tone": "green"
                  },
                  {
                    "square": "e6",
                    "tone": "red"
                  },
                  {
                    "square": "d5",
                    "tone": "blue"
                  }
                ]
              },
              {
                "fen": "r1b1qrk1/pp2p1bp/n1pp1np1/5p2/2PP4/1PN2NP1/PB2PPBP/R2QR1K1 b - - 1 10",
                "orientation": "b",
                "headline": "Plan modelo Leningrado: …e5 bien preparada y la cuña …e4",
                "explanation": "Las negras completaron la preparación modelo: …De8 mira e5 y h5, …Ag7 apunta a d4, …c6 sostiene d5 y …Ca6 evita bloquear el alfil de c8. Ahora …e5! estalla en el centro. Si las blancas cambian dxe5 dxe5 y juegan e4, las negras cierran con …f4 o activan piezas sobre las casillas negras. Conserva tu alfil de g7: sin él, el centro móvil e5-f5 pierde su columna vertebral.",
                "tip": "Error de club con blancas: ignorar …e5 y seguir lento en el flanco de dama; si el peón negro llega a e4 expulsando Cf3, el rey blanco queda paralizado.",
                "lastMove": [
                  "f1",
                  "e1"
                ],
                "arrows": [
                  {
                    "from": "e7",
                    "to": "e5",
                    "brush": "green"
                  },
                  {
                    "from": "e8",
                    "to": "e5",
                    "brush": "blue"
                  },
                  {
                    "from": "g7",
                    "to": "d4",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "e5",
                    "brush": "green"
                  },
                  {
                    "square": "f5",
                    "brush": "green"
                  },
                  {
                    "square": "d4",
                    "brush": "red"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "e5",
                    "tone": "green"
                  },
                  {
                    "square": "e4",
                    "tone": "blue"
                  }
                ],
                "demoMoves": [
                  {
                    "uci": "e7e5",
                    "caption": "10…e5!: la ruptura alma de la Leningrado, apoyada por De8, Cf6 y el alfil de g7. Amenaza …e4 ganando espacio.",
                    "arrows": [
                      {
                        "from": "e5",
                        "to": "d4",
                        "brush": "green"
                      },
                      {
                        "from": "e5",
                        "to": "e4",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "e5",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "uci": "d4e5",
                    "caption": "11.dxe5: las blancas abren la columna d para evitar que …e4 encierre a su caballo de f3.",
                    "arrows": [
                      {
                        "from": "d6",
                        "to": "e5",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "e5",
                        "brush": "yellow"
                      }
                    ]
                  },
                  {
                    "uci": "d6e5",
                    "caption": "11…dxe5: nace el centro móvil negro e5-f5, controlando d4 y f4, mientras el caballo de a6 ya mira c5.",
                    "arrows": [
                      {
                        "from": "e5",
                        "to": "e4",
                        "brush": "green"
                      },
                      {
                        "from": "a6",
                        "to": "c5",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "e5",
                        "brush": "green"
                      },
                      {
                        "square": "f5",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "uci": "e2e4",
                    "caption": "12.e4: las blancas golpean el centro antes de que avance …e4, pero tras 12…f4! o 12…fxe4 13.Cxe4 Cxe4 14.Txe4 Af5 las negras obtienen excelente actividad.",
                    "arrows": [
                      {
                        "from": "f5",
                        "to": "f4",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "e4",
                        "brush": "yellow"
                      },
                      {
                        "square": "f4",
                        "brush": "green"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "pawn-s18-p1",
            "sectionId": "pawn-s18",
            "kind": "practice",
            "title": "Práctica guiada: ruptura …e5, cierre blanco d5 y contrajuego b4",
            "subtitle": "Decide cuándo romper con …e5 y cómo castigar su retraso con blancas",
            "exercises": [
              {
                "id": "pawn-s18-e1",
                "fen": "rnb1qrk1/pp2p1bp/2pp1np1/5p2/2PP4/2N2NP1/PP2PPBP/1RBQR1K1 b - - 1 9",
                "orientation": "b",
                "prompt": "Has colocado …De8, …Ag7, …Cf6 y …c6, y las blancas acaban de jugar Tb1 preparando b4. Es el momento justo para la ruptura central de la Leningrado.",
                "lastMove": [
                  "a1",
                  "b1"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "e7e5"
                    ],
                    "opponentReplyUci": "e2e4",
                    "praise": "¡…e5! Golpeas el centro justo cuando las blancas se distrajeron en el flanco de dama.",
                    "commonMistakes": {
                      "a7a5": "…a5 frena b4 pero renuncia a tu plan principal cuando …e5 ya es totalmente jugable.",
                      "h7h6": "…h6 regala tiempo gratis para que las blancas jueguen e4 primero y te impidan …e5.",
                      "e8f7": "…Df7 abandona el apoyo a la casilla e5."
                    },
                    "whyNotHint": "Lanza la ruptura central apoyada por tu dama en e8 y caballo en f6.",
                    "hintArrow": {
                      "from": "e7",
                      "to": "e5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "e7",
                        "brush": "green"
                      },
                      {
                        "square": "e5",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "f5e4",
                      "e5d4"
                    ],
                    "praise": "¡Muy bien! Abres líneas a favor de tus piezas activas (Ag7, Cf6, Tf8) antes de que las blancas puedan cerrar el tablero.",
                    "commonMistakes": {
                      "f5f4": "…f4 aquí permite gxf4 abriendo el centro con las piezas negras del flanco de dama aún sin desarrollar."
                    },
                    "whyNotHint": "Resuelve la tensión central capturando en e4 o d4 para activar tu alfil de g7 y tu torre.",
                    "hintArrow": {
                      "from": "f5",
                      "to": "e4",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s18-e2",
                "fen": "r1bq1rk1/ppp1p1bp/2np1np1/5p2/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w - - 2 8",
                "orientation": "w",
                "prompt": "Las negras jugaron …Cc6 antes de …c6 para forzar …e5 rápido. Adelántate cerrando el centro con ganancia de tiempo para debilitar e6 y quitarle espacio.",
                "lastMove": [
                  "b8",
                  "c6"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "d4d5"
                    ],
                    "opponentReplyUci": "c6e5",
                    "praise": "¡d5! Atacas al caballo de c6 con ganancia de tiempo, impides un …e5 cómodo y dejas debilitada la casilla e6.",
                    "commonMistakes": {
                      "b2b3": "b3 permite …e5 sin oposición, logrando las negras su estructura soñada.",
                      "f1e1": "Te1 también deja que …e5 llegue con total comodidad."
                    },
                    "whyNotHint": "Avanza tu peón de d4 ganando un tiempo sobre el caballo negro de c6.",
                    "hintArrow": {
                      "from": "d4",
                      "to": "d5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "d4",
                        "brush": "green"
                      },
                      {
                        "square": "c6",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "f3e5",
                      "d1b3"
                    ],
                    "praise": "¡Excelente! Tras Cxe5 dxe5, el peón negro queda doblado o aislado y la casilla c5/e6 es tuya (y Db3 también mantiene presión fuerte).",
                    "commonMistakes": {
                      "f3d4": "Cd4? deja el peón de c4 colgando tras …Cxc4."
                    },
                    "whyNotHint": "Cambia el caballo en e5 para dañar la estructura negra (dejando un peón doblado en la columna e) o defiende c4 activamente.",
                    "hintArrow": {
                      "from": "f3",
                      "to": "e5",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s18-e3",
                "fen": "r1bq1rk1/1p2p1bp/n1pp1np1/p4p2/2PP4/P1N2NP1/1P2PPBP/1RBQ1RK1 w - - 1 10",
                "orientation": "w",
                "prompt": "Las negras gastaron tiempos con …a5 y …Ca6 retrasando …e5. Ya preparaste Tb1 y a3: lanza la ruptura blanca en el flanco de dama para abrir líneas antes de que las negras reaccionen.",
                "lastMove": [
                  "b8",
                  "a6"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "b2b4"
                    ],
                    "opponentReplyUci": "a5b4",
                    "praise": "¡b4! La expansión temática en el flanco de dama abre la columna a y b y presiona sobre el caballo de a6 y c6.",
                    "commonMistakes": {
                      "d4d5": "d5 aquí permite …c5 o …e5 con posición cómoda para las negras.",
                      "h2h3": "h3 es demasiado lenta cuando b4 ya está completamente preparada."
                    },
                    "whyNotHint": "Ejecuta la ruptura de flanco que acabas de preparar con Tb1 y a3.",
                    "hintArrow": {
                      "from": "b2",
                      "to": "b4",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "b2",
                        "brush": "green"
                      },
                      {
                        "square": "a5",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "a3b4"
                    ],
                    "praise": "¡axb4! Ganas espacio, amenazas b5 rompiendo c6 y tus piezas tienen iniciativa en ambos flancos.",
                    "commonMistakes": {
                      "b1b4": "Txb4? permite …Cxb4 entregando calidad gratis."
                    },
                    "whyNotHint": "Recaptura en b4 con el peón de a para mantener la amenaza b5.",
                    "hintArrow": {
                      "from": "a3",
                      "to": "b4",
                      "brush": "green"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "pawn-s19",
        "number": 19,
        "chapterNumber": 4,
        "title": "La Garra de Maróczy (c4 y e4 contra la casilla d5)",
        "summary": "Aprende a apretar sin prisa con la tenaza c4-e4 que niega …d5 y …b5, consolidando con f3 y b3 y conservando los caballos; y descubre cómo romper la garra desde negras con …b5 o …d5 bien preparados.",
        "lessons": [
          {
            "id": "pawn-s19-t1",
            "sectionId": "pawn-s19",
            "kind": "theory",
            "title": "Esqueleto y plan modelo: la tenaza c4-e4 y la consolidación sin prisa",
            "subtitle": "Cómo sofocar el contrajuego negro en el Dragón Acelerado con f3 y b3",
            "theorySteps": [
              {
                "fen": "6k1/pp2pp1p/3p2p1/8/2P1P3/8/PP3PPP/6K1 w - - 0 1",
                "orientation": "w",
                "headline": "Esqueleto Garra de Maróczy: c4 y e4 atenazando la casilla d5",
                "explanation": "Los peones blancos de c4 y e4 forman una tenaza que vigila d5 por partida doble e impide las dos rupturas liberadoras negras: …d5 y …b5. Las blancas tienen ventaja de espacio duradera y aprietan sin prisa (consolidando con f3 y b3, instalando un caballo en d5 y evitando cambiar piezas innecesariamente). Las negras solo respiran si preparan …b5 o …d5 con todas sus piezas coordinadas.",
                "tip": "Error típico con blancas: avanzar c5 o e5 por impaciencia, deshaciendo tu propia garra. La garra gana asfixiando, no corriendo.",
                "isSkeletonSlide": true,
                "arrows": [
                  {
                    "from": "f2",
                    "to": "f4",
                    "brush": "blue"
                  },
                  {
                    "from": "b7",
                    "to": "b5",
                    "brush": "yellow"
                  },
                  {
                    "from": "d6",
                    "to": "d5",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "d5",
                    "brush": "green"
                  },
                  {
                    "square": "c4",
                    "brush": "blue"
                  },
                  {
                    "square": "e4",
                    "brush": "blue"
                  },
                  {
                    "square": "d6",
                    "brush": "red"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "d5",
                    "tone": "green"
                  },
                  {
                    "square": "d6",
                    "tone": "red"
                  },
                  {
                    "square": "c5",
                    "tone": "yellow"
                  },
                  {
                    "square": "e5",
                    "tone": "yellow"
                  }
                ]
              },
              {
                "fen": "r2q1rk1/pp2ppbp/2bp1np1/8/2PBP3/2N5/PP1QBPPP/R4RK1 w - - 1 12",
                "orientation": "w",
                "headline": "Plan modelo de la Garra: blindar e4 con f3 y frenar …a4 con b3",
                "explanation": "Las negras cambiaron un par de caballos (algo que les alivia el espacio) y colocaron …Ac6 atacando e4. Observa la receta magistral de las blancas: 1) f3 blinda el peón de e4 para siempre y evita …Cg4; 2) cuando las negras empujen …a5 intentando molestar en el flanco de dama, b3 consolida toda la estructura; 3) luego vienen Tfd1/Tac1 y el plan paciente hacia d5 o f4.",
                "tip": "Con la garra, conserva los caballos y busca cambiar el alfil negro de g7; contra la garra, conserva el alfil de g7 a toda costa y cambia el caballo que intente instalarse en d5.",
                "lastMove": [
                  "d7",
                  "c6"
                ],
                "arrows": [
                  {
                    "from": "f2",
                    "to": "f3",
                    "brush": "green"
                  },
                  {
                    "from": "b2",
                    "to": "b3",
                    "brush": "blue"
                  },
                  {
                    "from": "c6",
                    "to": "e4",
                    "brush": "red"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "e4",
                    "brush": "yellow"
                  },
                  {
                    "square": "c4",
                    "brush": "blue"
                  },
                  {
                    "square": "d5",
                    "brush": "green"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "d5",
                    "tone": "green"
                  },
                  {
                    "square": "e4",
                    "tone": "blue"
                  }
                ],
                "demoMoves": [
                  {
                    "uci": "f2f3",
                    "caption": "12.f3!: blinda el peón de e4 definitivamente y corta cualquier salto …Cg4. La garra queda de acero.",
                    "arrows": [
                      {
                        "from": "f3",
                        "to": "e4",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "f3",
                        "brush": "green"
                      },
                      {
                        "square": "e4",
                        "brush": "blue"
                      }
                    ]
                  },
                  {
                    "uci": "a7a5",
                    "caption": "12…a5: las negras buscan frenar b4 y preparan …Cd7-c5 para activar un caballo hacia el centro.",
                    "arrows": [
                      {
                        "from": "f6",
                        "to": "d7",
                        "brush": "yellow"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "a5",
                        "brush": "yellow"
                      }
                    ]
                  },
                  {
                    "uci": "b2b3",
                    "caption": "13.b3!: defiende c4 con peón, cierra el paso a …a4 y libera a la dama y torres para presionar el centro.",
                    "arrows": [
                      {
                        "from": "b3",
                        "to": "c4",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "b3",
                        "brush": "green"
                      },
                      {
                        "square": "c4",
                        "brush": "blue"
                      }
                    ]
                  },
                  {
                    "uci": "f6d7",
                    "caption": "13…Cd7: el caballo busca …Cc5 y …Ae5, pero tras 14.Ae3 las blancas evitan cambiar su gran alfil de casillas oscuras y siguen apretando sin prisa.",
                    "arrows": [
                      {
                        "from": "d4",
                        "to": "e3",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "d7",
                        "brush": "yellow"
                      },
                      {
                        "square": "d5",
                        "brush": "green"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "pawn-s19-p1",
            "sectionId": "pawn-s19",
            "kind": "practice",
            "title": "Práctica guiada: consolidar la Garra, dominar d5 y romper con …b5",
            "subtitle": "Aprende a sofocar con blancas y a escapar de la tenaza con negras",
            "exercises": [
              {
                "id": "pawn-s19-e1",
                "fen": "2rq1rk1/pp1bppbp/2np1np1/8/2PNP3/2N1B3/PP1QBPPP/R4RK1 w - - 4 11",
                "orientation": "w",
                "prompt": "Las negras presionan la columna c y amenazan …Cxd4 seguido de …Ac6 atacando e4. Consolida la Garra de Maróczy con paciencia.",
                "lastMove": [
                  "a8",
                  "c8"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "f2f3",
                      "a1c1"
                    ],
                    "opponentReplyUci": "c6d4",
                    "praise": "¡Excelente consolidación! Con f3 (o Tac1) aseguras tu estructura c4-e4 y quitas toda táctica negra en la gran diagonal.",
                    "commonMistakes": {
                      "c4c5": "c5? regala la casilla d5 y deshace tu propia garra por pura impaciencia.",
                      "e4e5": "e5? pierde un peón tras …dxe5 o …Cxe5.",
                      "d4c6": "Cxc6? ayuda a las negras a aliviar su falta de espacio cambiando piezas gratis."
                    },
                    "whyNotHint": "Refuerza el peón de e4 con f3 (o desarrolla Tac1) sin soltar la tenaza c4-e4.",
                    "hintArrow": {
                      "from": "f2",
                      "to": "f3",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "f2",
                        "brush": "green"
                      },
                      {
                        "square": "e4",
                        "brush": "blue"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "e3d4"
                    ],
                    "praise": "¡Axd4! Mantienes el control absoluto de d5 y el dominio espacial de la Garra de Maróczy.",
                    "commonMistakes": {
                      "d2d4": "Dxd4? expone la dama a …Cg4 atacando Dd4 y Ae3 a la vez."
                    },
                    "whyNotHint": "Recaptura en d4 con el alfil para evitar tácticas negras sobre la diagonal larga.",
                    "hintArrow": {
                      "from": "e3",
                      "to": "d4",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s19-e2",
                "fen": "r4rk1/1p2ppbp/1qbp2p1/p1n5/2P1P3/1PN1BP2/P2QB1PP/2R2RK1 w - - 5 16",
                "orientation": "w",
                "prompt": "Tu garra está completamente blindada con f3 y b3. Ahora ocupa la casilla estrella de la estructura con tu caballo y aprieta el campo negro.",
                "lastMove": [
                  "d8",
                  "b6"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "c3d5"
                    ],
                    "opponentReplyUci": "c6d5",
                    "praise": "¡Cd5! Ocupas el corazón de la Garra atacando e7 y forzando a las negras a entregar su alfil de casillas claras.",
                    "commonMistakes": {
                      "f3f4": "f4? sin cuidar e4 permite …Cxe4! ganando un peón.",
                      "e4e5": "e5? entrega la casilla d5 y abre líneas al alfil de g7."
                    },
                    "whyNotHint": "Salta con el caballo de c3 al agujero d5 que tu garra c4-e4 vigila desde el principio.",
                    "hintArrow": {
                      "from": "c3",
                      "to": "d5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "c3",
                        "brush": "green"
                      },
                      {
                        "square": "d5",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "c4d5"
                    ],
                    "praise": "¡cxd5! Abres la columna c para tu torre, conservas la pareja de alfiles y dejas a las negras comprimidas en el flanco de dama.",
                    "commonMistakes": {
                      "e4d5": "exd5 es jugable, pero cxd5 abre la columna c para tu torre de c1 y fija una ventaja duradera."
                    },
                    "whyNotHint": "Recaptura con el peón de c para abrir la columna c a tu torre de c1.",
                    "hintArrow": {
                      "from": "c4",
                      "to": "d5",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s19-e3",
                "fen": "1r3rk1/1p2ppbp/p1bp1np1/q7/2PBP3/2N2P2/PP1QB1PP/2RR3K b - - 5 15",
                "orientation": "b",
                "prompt": "Las blancas olvidaron jugar b3 o a4 para frenar el flanco de dama. Has coordinado …a6, …Tb8, …Da5 y …Ag7: ejecuta la ruptura liberadora contra la Garra.",
                "lastMove": [
                  "g1",
                  "h1"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "b7b5"
                    ],
                    "opponentReplyUci": "c4b5",
                    "praise": "¡…b5! La ruptura preparada rompe la tenaza c4-e4, activa tu torre de b8 y tu dama y despeja la diagonal del alfil de g7.",
                    "commonMistakes": {
                      "f8c8": "…Tfc8 pierde el momento exacto antes de que las blancas jueguen b3 o Cd5.",
                      "h7h6": "…h6 no alivia tu falta de espacio y deja a las blancas consolidar gratis.",
                      "e7e6": "…e6 deja débil d6 sin liberar tus piezas."
                    },
                    "whyNotHint": "Golpea el peón blanco de c4 aprovechando que …a6, …Tb8 y …Da5 apoyan el avance.",
                    "hintArrow": {
                      "from": "b7",
                      "to": "b5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "b7",
                        "brush": "green"
                      },
                      {
                        "square": "c4",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "c6b5"
                    ],
                    "praise": "¡…Axb5! Mantienes el control táctico de d5 evitando el golpe blanco Cd5 (que atacaría dama y e7), mientras la columna b y tu alfil de g7 cobran vida.",
                    "commonMistakes": {
                      "a6b5": "¡Cuidado con la táctica! …axb5 permite Cd5 atacando a la vez tu dama de a5 y el peón de e7; recaptura con el alfil en b5."
                    },
                    "whyNotHint": "Recaptura en b5 con el alfil de c6 para evitar el salto táctico Cd5 del blanco.",
                    "hintArrow": {
                      "from": "c6",
                      "to": "b5",
                      "brush": "green"
                    }
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "number": 5,
    "title": "Temas universales y maestría práctica",
    "levelLabel": "Maestría",
    "accentColor": "#DC2626",
    "bannerGradient": "from-[#B91C1C] to-[#EF4444]",
    "sections": [
      {
        "id": "pawn-s20",
        "number": 20,
        "chapterNumber": 5,
        "title": "Peones doblados: debilidad o fuerza según el vecindario",
        "summary": "Destierra el mito de que todo peón doblado es malo: aprende a valorar su compensación (pareja de alfiles, columna semiabierta y sostén central) y cómo atacar o defender el peón delantero.",
        "lessons": [
          {
            "id": "pawn-s20-t1",
            "sectionId": "pawn-s20",
            "kind": "theory",
            "title": "Esqueleto y plan modelo: peones doblados c3-c4 en la Nimzoindia",
            "subtitle": "Por qué el centro y los alfiles hablan antes de que caiga c4",
            "theorySteps": [
              {
                "fen": "6k1/p4ppp/1p1pp3/2p5/2PPP3/P1P5/5PPP/6K1 w - - 0 1",
                "orientation": "w",
                "headline": "Esqueleto de peones doblados: debilidad en c4 frente a centro y columna b",
                "explanation": "En la Nimzoindia Sämisch las blancas aceptan peones doblados en c3-c4 a cambio de la pareja de alfiles, la columna b semiabierta y un centro potente (c3 sostiene d4 y c4 vigila d5). El peón delantero (c4) es el blanco fijo porque c3 no puede defenderlo; por eso las negras fijan con …c5 y atacan c4 con piezas (…Aa6, …Ca5), mientras las blancas abren el centro con f4 y e5 antes de que el defecto importe.",
                "tip": "No juzgues el peón doblado aislado: juzga su vecindario. Quien lo tiene abre el centro y conserva alfiles y damas; quien lo ataca fija, cambia piezas y captura c4 al final, no al principio.",
                "isSkeletonSlide": true,
                "arrows": [
                  {
                    "from": "e4",
                    "to": "e5",
                    "brush": "blue"
                  },
                  {
                    "from": "f2",
                    "to": "f4",
                    "brush": "blue"
                  },
                  {
                    "from": "c5",
                    "to": "d4",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "c4",
                    "brush": "red"
                  },
                  {
                    "square": "c3",
                    "brush": "yellow"
                  },
                  {
                    "square": "d5",
                    "brush": "green"
                  },
                  {
                    "square": "b1",
                    "brush": "blue"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "c4",
                    "tone": "red"
                  },
                  {
                    "square": "c5",
                    "tone": "yellow"
                  },
                  {
                    "square": "d5",
                    "tone": "green"
                  },
                  {
                    "square": "b3",
                    "tone": "blue"
                  },
                  {
                    "square": "b4",
                    "tone": "blue"
                  }
                ]
              },
              {
                "fen": "r2q1rk1/p4ppp/bpnppn2/2p5/2PPP3/P1PB4/4NPPP/R1BQ1RK1 w - - 2 11",
                "orientation": "w",
                "headline": "Plan modelo: hacer hablar al centro con f4 y e5 antes de que caiga c4",
                "explanation": "El alfil negro de a6 ya ataca c4 y viene …Ca5. El gran error de club con blancas sería atar todas tus piezas a defender c4 de forma pasiva: mientras Ad3 baste para sostenerlo, ¡gasta tus tiempos en f4 y e5! Abrir el centro revaloriza tu pareja de alfiles y crea amenazas sobre el rey negro. Con negras, no te apresures a comer c4 mientras el centro esté abierto: fija, cambia piezas y cobra después.",
                "tip": "Error típico de club atacando doblados: capturar c4 en cuanto es legal, abriendo líneas para los dos alfiles blancos y quedándote sin objetivo.",
                "lastMove": [
                  "c8",
                  "a6"
                ],
                "arrows": [
                  {
                    "from": "f2",
                    "to": "f4",
                    "brush": "green"
                  },
                  {
                    "from": "e4",
                    "to": "e5",
                    "brush": "blue"
                  },
                  {
                    "from": "a6",
                    "to": "c4",
                    "brush": "red"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "c4",
                    "brush": "red"
                  },
                  {
                    "square": "f4",
                    "brush": "green"
                  },
                  {
                    "square": "e5",
                    "brush": "blue"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "c4",
                    "tone": "red"
                  },
                  {
                    "square": "e5",
                    "tone": "green"
                  }
                ],
                "demoMoves": [
                  {
                    "uci": "f2f4",
                    "caption": "11.f4!: no malgastas jugadas defendiendo c4; preparas e5 y f5 donde tu pareja de alfiles manda.",
                    "arrows": [
                      {
                        "from": "e4",
                        "to": "e5",
                        "brush": "green"
                      },
                      {
                        "from": "f4",
                        "to": "f5",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "f4",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "uci": "c6a5",
                    "caption": "11…Ca5: segundo atacante sobre el peón delantero de c4. Receta negra perfecta: fijar y acumular presión.",
                    "arrows": [
                      {
                        "from": "a5",
                        "to": "c4",
                        "brush": "red"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "a5",
                        "brush": "yellow"
                      },
                      {
                        "square": "c4",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "uci": "e4e5",
                    "caption": "12.e5!: la ruptura central llega antes de que c4 importe. Ataca Cf6, abre la diagonal de Ad3 y exige respuesta inmediata.",
                    "arrows": [
                      {
                        "from": "e5",
                        "to": "f6",
                        "brush": "green"
                      },
                      {
                        "from": "d3",
                        "to": "h7",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "e5",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "uci": "f6d7",
                    "caption": "12…Cd7: el caballo retrocede sin abrir la columna f; tras 13.f5 o 13.Cg3 las blancas generan un fortísimo ataque al rey que compensa de sobra el doblado.",
                    "arrows": [
                      {
                        "from": "e2",
                        "to": "g3",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "d7",
                        "brush": "yellow"
                      },
                      {
                        "square": "h7",
                        "brush": "red"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "pawn-s20-p1",
            "sectionId": "pawn-s20",
            "kind": "practice",
            "title": "Práctica guiada: fijar el doblado, atacar por el centro y desdoblar",
            "subtitle": "Comprueba en tres posiciones reales cuándo un doblado es blanco fijo o pilar dinámico",
            "exercises": [
              {
                "id": "pawn-s20-e1",
                "fen": "r1bq1rk1/p4ppp/1pnppn2/2p5/2PPP3/P1PB4/4NPPP/R1BQ1RK1 b - - 0 10",
                "orientation": "b",
                "prompt": "Ya fijaste el peón doblado blanco con …c5. Ejecuta la maniobra clásica en dos tiempos para sitiar el peón delantero c4 sin abrir líneas a los alfiles blancos.",
                "lastMove": [
                  "e3",
                  "e4"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "c8a6"
                    ],
                    "opponentReplyUci": "e2g3",
                    "praise": "¡…Aa6! Precisión quirúrgica: atacas el peón delantero c4, que el peón de atrás (c3) nunca podrá defender.",
                    "commonMistakes": {
                      "c5d4": "…cxd4? desdobla los peones blancos y les regala un centro sano y pareja de alfiles.",
                      "e6e5": "…e5 permite d5 cerrando pero sin presionar todavía la gran debilidad de c4.",
                      "f8e8": "…Te8 pierde tiempo antes de colocar tus piezas sobre el objetivo fijo c4."
                    },
                    "whyNotHint": "Apunta directamente al peón delantero c4 desarrollando tu alfil de casillas claras a a6.",
                    "hintArrow": {
                      "from": "c8",
                      "to": "a6",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "c8",
                        "brush": "green"
                      },
                      {
                        "square": "c4",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "c6a5"
                    ],
                    "praise": "¡…Ca5! Doble presión sobre c4: mantienes el cerco sobre el peón doblado mientras evitas abrir diagonales prematuras.",
                    "commonMistakes": {
                      "c5d4": "…cxd4? deshace el defecto blanco y le entrega el centro."
                    },
                    "whyNotHint": "Suma la segunda pieza atacante sobre c4 llevando el caballo de c6 al borde.",
                    "hintArrow": {
                      "from": "c6",
                      "to": "a5",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s20-e2",
                "fen": "r2q1rk1/p2n2pp/bp1pp3/n1p1Pp2/2PP1P2/P1PB2N1/6PP/R1BQ1RK1 w - f6 0 14",
                "orientation": "w",
                "prompt": "Tienes peones doblados en c3-c4, pero tu ataque central está en marcha y las negras acaban de responder …f5 para frenarte. Abre líneas para tu pareja de alfiles.",
                "lastMove": [
                  "f7",
                  "f5"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "e5f6"
                    ],
                    "opponentReplyUci": "d7f6",
                    "praise": "¡exf6! (al paso): abres la diagonal del alfil de d3 hacia h7 y la columna e, manteniendo la iniciativa por delante de c4.",
                    "commonMistakes": {
                      "d1e2": "De2 es defensiva y deja que las negras consoliden con …Tc8 y coman c4 tranquilamente.",
                      "d4d5": "d5? bloquea el centro y reduce la fuerza de tus propios alfiles."
                    },
                    "whyNotHint": "Aprovecha la captura al paso en f6 para abrir líneas al rey negro y a tus alfiles.",
                    "hintArrow": {
                      "from": "e5",
                      "to": "f6",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "e5",
                        "brush": "green"
                      },
                      {
                        "square": "f6",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "f4f5",
                      "d1e2"
                    ],
                    "praise": "¡Magistral! Con f5 (o De2) atacas e6 y mantienes vivo el incendio en el centro: el doblado de c4 ya es secundario.",
                    "commonMistakes": {
                      "d3h7": "Axh7+? pierde pieza sin compensación tras …Rxh7."
                    },
                    "whyNotHint": "Sigue golpeando el centro negro con f5 o activa la dama a e2 mirando e6.",
                    "hintArrow": {
                      "from": "f4",
                      "to": "f5",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s20-e3",
                "fen": "r1bq1rk1/p2pppbp/2p3pn/8/3PP3/5N2/PP3PPP/RNBQR1K1 b - - 0 9",
                "orientation": "b",
                "prompt": "Siciliana Rossolimo: aceptaste peones doblados en c6-c7, pero recibiste la columna b semiabierta, pareja de alfiles y un peón extra apoyando el centro. Usa tu peón doblado de c6 como pilar para romper.",
                "lastMove": [
                  "c3",
                  "d4"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "d7d5"
                    ],
                    "opponentReplyUci": "e4e5",
                    "praise": "¡…d5! Tu peón doblado de c6 sostiene la ruptura central y convierte una aparente debilidad en un pilar de granito.",
                    "commonMistakes": {
                      "d7d6": "…d6 deja que las blancas consoliden el centro con Cc3 y h3; …d5 golpea de inmediato.",
                      "a7a5": "…a5 ignora la lucha central mientras las blancas dominan d4 y e4."
                    },
                    "whyNotHint": "Aprovecha que tu peón doblado de c6 vigila d5 para desafiar el centro blanco.",
                    "hintArrow": {
                      "from": "d7",
                      "to": "d5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "d7",
                        "brush": "green"
                      },
                      {
                        "square": "c6",
                        "brush": "blue"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "c8g4",
                      "f7f6",
                      "d8b6"
                    ],
                    "praise": "¡Excelente juego dinámico! Ya sea clavando con …Ag4, minando la cadena con …f6 o usando la columna b semiabierta con …Db6, tus peones doblados son pura fuerza.",
                    "commonMistakes": {
                      "c6c5": "…c5? regala el peón tras dxc5."
                    },
                    "whyNotHint": "Aprovecha la columna b (…Db6), clava el caballo defensor (…Ag4) o mina la cadena con …f6.",
                    "hintArrow": {
                      "from": "c8",
                      "to": "g4",
                      "brush": "green"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "pawn-s21",
        "number": 21,
        "chapterNumber": 5,
        "title": "Mayoría en el flanco de dama: el final ganado en el medio juego",
        "summary": "Aprende a contar mayorías desde el medio juego: 3 contra 2 lejos de los reyes produce un peón pasado lejano decisivo. Avanza tu mayoría en falange (b4-a4-b5-c4) cambiando piezas, y aprende a bloquearla si juegas en contra.",
        "lessons": [
          {
            "id": "pawn-s21-t1",
            "sectionId": "pawn-s21",
            "kind": "theory",
            "title": "Esqueleto y plan modelo: la falange 3 contra 2 en el flanco de dama",
            "subtitle": "Cómo crear un peón pasado lejano sin dejar debilidades por el camino",
            "theorySteps": [
              {
                "fen": "6k1/pp3ppp/4p3/3p4/3P4/2P5/PP3PPP/6K1 w - - 0 1",
                "orientation": "w",
                "headline": "Esqueleto de mayoría en el flanco de dama: 3 contra 2 lejos del rey",
                "explanation": "Cuenta los peones a la izquierda de la columna d: las blancas tienen 3 (a2-b2-c3) contra 2 negros (a7-b7), lejos de ambos reyes enrocados en g1 y g8. Si se cambian piezas, esa mayoría creará un peón pasado lejano que obligará al rey negro a abandonar su enroque. Las blancas la avanzan en falange (b4, a4, b5 y luego c4); las negras deben bloquearla o romper el centro con …e5 antes de llegar al final.",
                "tip": "Avanza siempre primero el peón candidato (o respaldado en falange b4 + a4 antes de b5/c4). Empujar c4 prematuramente suele dejar aislado tu peón de d4.",
                "isSkeletonSlide": true,
                "arrows": [
                  {
                    "from": "b2",
                    "to": "b4",
                    "brush": "blue"
                  },
                  {
                    "from": "a2",
                    "to": "a4",
                    "brush": "blue"
                  },
                  {
                    "from": "e6",
                    "to": "e5",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "a2",
                    "brush": "green"
                  },
                  {
                    "square": "b2",
                    "brush": "green"
                  },
                  {
                    "square": "c3",
                    "brush": "green"
                  },
                  {
                    "square": "b6",
                    "brush": "red"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "b4",
                    "tone": "blue"
                  },
                  {
                    "square": "b5",
                    "tone": "blue"
                  },
                  {
                    "square": "c5",
                    "tone": "green"
                  },
                  {
                    "square": "c4",
                    "tone": "yellow"
                  },
                  {
                    "square": "b6",
                    "tone": "red"
                  }
                ]
              },
              {
                "fen": "r2r2k1/pp2qppp/2n1p3/3pP3/3P4/2P2N2/PP1Q1PPP/R3R1K1 w - - 0 16",
                "orientation": "w",
                "headline": "Plan modelo: movilizar la mayoría en falange b4-a4-b5 hacia el final ganador",
                "explanation": "Con el centro bloqueado (d4-e5 contra d5-e6), la mayoría blanca de 3 contra 2 en el flanco de dama es un tesoro estratégico. Observa el orden exacto: primero b4 ganando espacio, luego a4 apoyando en falange y después b5 expulsando al caballo de c6 y preparando c4 o un peón pasado lejano. Con mayoría sana, cada cambio de damas o piezas te acerca a la victoria; con negras, debes evitar simplificaciones pasivas.",
                "tip": "Error típico de club con negras: cambiar damas y torres «para llegar a un final tranquilo» sin contar los peones por flancos… ¡y descubrir que el final está perdido!",
                "arrows": [
                  {
                    "from": "b2",
                    "to": "b4",
                    "brush": "green"
                  },
                  {
                    "from": "a2",
                    "to": "a4",
                    "brush": "blue"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "b2",
                    "brush": "green"
                  },
                  {
                    "square": "a2",
                    "brush": "green"
                  },
                  {
                    "square": "c3",
                    "brush": "green"
                  },
                  {
                    "square": "c6",
                    "brush": "red"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "b4",
                    "tone": "green"
                  },
                  {
                    "square": "b5",
                    "tone": "blue"
                  }
                ],
                "demoMoves": [
                  {
                    "uci": "b2b4",
                    "caption": "16.b4!: la mayoría arranca en orden, ganando espacio y preparando a4-b5 sin debilitar d4.",
                    "arrows": [
                      {
                        "from": "a2",
                        "to": "a4",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "b4",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "uci": "a7a6",
                    "caption": "16…a6: las negras intentan frenar b5, pero ahora b6 queda como gancho y las blancas respaldan con a4.",
                    "arrows": [
                      {
                        "from": "a2",
                        "to": "a4",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "a6",
                        "brush": "yellow"
                      },
                      {
                        "square": "b6",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "uci": "a2a4",
                    "caption": "17.a4!: la falange avanza unida. Ahora b5 ya es imparable porque está apoyada por a4 y la torre de a1.",
                    "arrows": [
                      {
                        "from": "b4",
                        "to": "b5",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "a4",
                        "brush": "green"
                      },
                      {
                        "square": "b5",
                        "brush": "blue"
                      }
                    ]
                  },
                  {
                    "uci": "d8c8",
                    "caption": "17…Tdc8: las negras tratan de vigilar la columna c, pero tras 18.b5! axb5 19.axb5 las blancas desalojan al caballo y su peón de b5/c4 decide el final.",
                    "arrows": [
                      {
                        "from": "b4",
                        "to": "b5",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "b5",
                        "brush": "green"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "pawn-s21-p1",
            "sectionId": "pawn-s21",
            "kind": "practice",
            "title": "Práctica guiada: avanzar la falange, crear el pasado y bloquearla",
            "subtitle": "Conviértete en un especialista tanto explotando como frenando mayorías de dama",
            "exercises": [
              {
                "id": "pawn-s21-e1",
                "fen": "2r2rk1/pp2bppp/4p3/3pP3/3P4/2PB1N2/PP3PPP/R3R1K1 w - - 0 18",
                "orientation": "w",
                "prompt": "Las damas ya salieron del tablero y tienes una mayoría sana de 3 contra 2 en el flanco de dama (a2-b2-c3 contra a7-b7). Ponla en marcha en falange sin aislar d4.",
                "steps": [
                  {
                    "acceptedUcis": [
                      "b2b4"
                    ],
                    "opponentReplyUci": "c8c7",
                    "praise": "¡b4! Empiezas a mover tu mayoría con firmeza, ganando espacio y evitando el error de jugar c4 prematuro.",
                    "commonMistakes": {
                      "c3c4": "c4? demasiado pronto permite …dxc4 Axc4 …Txc4 o deja d4 aislado.",
                      "a1c1": "Tac1 es pasiva; en un final sin damas tu mayoría de dama debe avanzar ya.",
                      "h2h3": "h3 pierde tiempo en el flanco donde tu ventaja no está."
                    },
                    "whyNotHint": "Inicia el avance de la mayoría con el peón de b para apoyar luego con a4 y b5.",
                    "hintArrow": {
                      "from": "b2",
                      "to": "b4",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "b2",
                        "brush": "green"
                      },
                      {
                        "square": "b4",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "a2a4",
                      "e1c1"
                    ],
                    "praise": "¡Perfecto! Con a4 (o Tec1 defendiendo c3 antes de seguir) avanzas en bloque preparando b5 y el futuro peón pasado.",
                    "commonMistakes": {
                      "b4b5": "b5? sin defender c3 permite …Txc3! ganando un peón."
                    },
                    "whyNotHint": "Defiende c3 con la torre o respalda la falange avanzando a4 (cuidado con …Txc3 si empujas b5 ya).",
                    "hintArrow": {
                      "from": "a2",
                      "to": "a4",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s21-e2",
                "fen": "2r3k1/1p3ppp/p3p3/3pP3/PP1P4/2P2N2/5PPP/R5K1 w - - 0 24",
                "orientation": "w",
                "prompt": "Tu falange ya llegó a a4-b4-c3 contra a6-b7, pero las negras amenazan …Txc3. Ejecuta el avance preciso que defiende c3 o rompe creando un peón pasado lejano.",
                "steps": [
                  {
                    "acceptedUcis": [
                      "a1a3"
                    ],
                    "opponentReplyUci": "g8f8",
                    "praise": "¡Ta3! Proteges el peón base de c3 sin atar el caballo, dejando completamente lista la ruptura b5.",
                    "commonMistakes": {
                      "b4b5": "b5? ahora mismo cuelga el peón de c3 tras …Txc3.",
                      "a1c1": "Tc1 también defiende c3, aunque Ta3 mantiene la torre más activa detrás de la futura ruptura.",
                      "f3d2": "Cd2? deja c3 colgado por …Txc3."
                    },
                    "whyNotHint": "Antes de romper con b5, protege tu peón base de c3 manteniendo la torre activa en tercera fila.",
                    "hintArrow": {
                      "from": "a1",
                      "to": "a3",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "a1",
                        "brush": "green"
                      },
                      {
                        "square": "c3",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "b4b5"
                    ],
                    "praise": "¡b5! Ahora sí: tras …axb5 axb5 tu mayoría de dama genera un peón pasado lejano imparable mientras el rey negro llega tarde.",
                    "commonMistakes": {
                      "g1f1": "Rf1 es innecesariamente lenta cuando b5 ya deshace el flanco negro."
                    },
                    "whyNotHint": "Ahora que c3 está seguro, rompe la minoría negra con b5.",
                    "hintArrow": {
                      "from": "b4",
                      "to": "b5",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s21-e3",
                "fen": "r4rk1/pp2qppp/4p3/n2p4/3P4/2PB1N2/PP2QPPP/R3R1K1 b - - 0 16",
                "orientation": "b",
                "prompt": "Juegas con negras frente a la mayoría blanca 3 contra 2 en el flanco de dama. Antes de que lancen b4 y te aplasten en el final, instala el bloqueador perfecto en las casillas claras.",
                "steps": [
                  {
                    "acceptedUcis": [
                      "a5c4"
                    ],
                    "opponentReplyUci": "b2b3",
                    "praise": "¡…Cc4! Un caballo bloqueador en c4 frena en seco el avance b4-c4, ataca b2 y obliga a las blancas a debilitar c3 con b3.",
                    "commonMistakes": {
                      "a5c6": "…Cc6? retira el caballo hacia atrás en vez de bloquear la mayoría blanca en c4.",
                      "f8c8": "…Tfc8 permite b4! expulsando tu caballo de a5 y lanzando la mayoría gratis.",
                      "b7b6": "…b6 deja que las blancas jueguen b4 y ganen espacio sin bloqueo."
                    },
                    "whyNotHint": "Salta con tu caballo de a5 a la casilla de bloqueo delante de los peones de la mayoría blanca.",
                    "hintArrow": {
                      "from": "a5",
                      "to": "c4",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "a5",
                        "brush": "green"
                      },
                      {
                        "square": "c4",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "c4d6"
                    ],
                    "praise": "¡…Cd6! El caballo se recoloca hacia e4 o f5 y, gracias a que provocaste b3, el peón de c3 quedó retrasado y la mayoría blanca ya no fluye con libertad.",
                    "commonMistakes": {
                      "c4a3": "…Ca3? deja el caballo atrapado y fuera de juego.",
                      "c4b6": "…Cb6 aleja el caballo del centro cuando d6 controla e4 y f5."
                    },
                    "whyNotHint": "Retira el caballo a una casilla central desde donde vigile e4 y f5.",
                    "hintArrow": {
                      "from": "c4",
                      "to": "d6",
                      "brush": "green"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "pawn-s22",
        "number": 22,
        "chapterNumber": 5,
        "title": "Elegir plan, preparar rupturas, cambios de piezas y errores de club",
        "summary": "Síntesis práctica de todo el curso: nombra tu ventaja (ataque, presión o final), prepara cada ruptura con apoyos, usa los cambios de piezas con criterio estructural y castiga los errores típicos de club.",
        "lessons": [
          {
            "id": "pawn-s22-t1",
            "sectionId": "pawn-s22",
            "kind": "theory",
            "title": "Esqueleto de síntesis y castigo modelo a un avance sin apoyo",
            "subtitle": "Las tres preguntas antes de mover y cómo castigar f5 prematuro jugada a jugada",
            "theorySteps": [
              {
                "fen": "6k1/pp3ppp/4p3/2ppP3/3P1P2/2P5/PP4PP/6K1 w - - 0 1",
                "orientation": "w",
                "headline": "Esqueleto de síntesis: las 3 preguntas ante cualquier estructura",
                "explanation": "Antes de mover, hazte las 3 preguntas del curso: 1) ¿Dónde está mi ventaja? (espacio y piezas al rey → ataque; debilidad fija → presión y cambios; mayoría sana → final). 2) ¿Qué ruptura cambia la estructura a mi favor y qué piezas necesito detrás? 3) ¿A quién beneficia cambiar esta pieza o las damas? Aquí, la cadena c3-d4-e5 pide f4-f5 preparada (o presión sobre d4 tras dxc5), mientras las negras atacan la base con …c5 y …f6.",
                "tip": "Si no sabes qué ruptura preparas ni qué pasa si cambias damas, no tienes un plan: solo estás haciendo jugadas sueltas.",
                "isSkeletonSlide": true,
                "arrows": [
                  {
                    "from": "f4",
                    "to": "f5",
                    "brush": "blue"
                  },
                  {
                    "from": "c5",
                    "to": "d4",
                    "brush": "yellow"
                  },
                  {
                    "from": "f7",
                    "to": "f6",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "d4",
                    "brush": "red"
                  },
                  {
                    "square": "e5",
                    "brush": "green"
                  },
                  {
                    "square": "f5",
                    "brush": "blue"
                  },
                  {
                    "square": "c5",
                    "brush": "yellow"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "d4",
                    "tone": "red"
                  },
                  {
                    "square": "e5",
                    "tone": "green"
                  },
                  {
                    "square": "f5",
                    "tone": "blue"
                  },
                  {
                    "square": "f6",
                    "tone": "yellow"
                  }
                ]
              },
              {
                "fen": "rnbq1rk1/pp2ppbp/6p1/2p1PP2/8/2NB1N2/PPP3PP/R1BQK2R b KQ - 0 10",
                "orientation": "b",
                "headline": "Plan modelo: castigar un avance de peón sin apoyo paso a paso",
                "explanation": "Uno de los errores de club más repetidos es lanzar un peón sin desarrollo ni respaldo —aquí las blancas empujaron 10.f5? con el rey aún en e1 y la columna d abierta—. El castigo posicional sigue tres pasos de manual: 1) ganar un tiempo sobre el alfil de d3 con …c4; 2) cambiar damas en d1 con jaque para dejar al rey blanco sin enroque; 3) cobrar el peón de f5 con …Axf5 sin abrir líneas para el rival.",
                "tip": "Catálogo de errores de club que debes evitar (y castigar): avanzar sin apoyo, romper sin piezas detrás, comer el peón doblado demasiado pronto, cambiar damas sin contar mayorías y olvidar la ruptura rival.",
                "arrows": [
                  {
                    "from": "c5",
                    "to": "c4",
                    "brush": "green"
                  },
                  {
                    "from": "d8",
                    "to": "d1",
                    "brush": "blue"
                  },
                  {
                    "from": "c8",
                    "to": "f5",
                    "brush": "yellow"
                  }
                ],
                "highlightSquares": [
                  {
                    "square": "f5",
                    "brush": "red"
                  },
                  {
                    "square": "e1",
                    "brush": "red"
                  },
                  {
                    "square": "c4",
                    "brush": "green"
                  }
                ],
                "zoneSquares": [
                  {
                    "square": "c4",
                    "tone": "green"
                  },
                  {
                    "square": "d1",
                    "tone": "blue"
                  },
                  {
                    "square": "f5",
                    "tone": "red"
                  }
                ],
                "demoMoves": [
                  {
                    "uci": "c5c4",
                    "caption": "10…c4!: primero ganas un tiempo atacando el alfil de d3 en vez de capturar en f5 y abrir líneas para las blancas.",
                    "arrows": [
                      {
                        "from": "c4",
                        "to": "d3",
                        "brush": "green"
                      },
                      {
                        "from": "d8",
                        "to": "d1",
                        "brush": "blue"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "c4",
                        "brush": "green"
                      },
                      {
                        "square": "d3",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "uci": "d3e2",
                    "caption": "11.Ae2: el alfil se repliega y deja despejada la columna d frente a la dama blanca.",
                    "arrows": [
                      {
                        "from": "d8",
                        "to": "d1",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "d1",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "uci": "d8d1",
                    "caption": "11…Dxd1+!: cambio de damas con jaque. Quitas todo contrajuego blanco y el orden exacto deja listo el cobro del peón.",
                    "arrows": [
                      {
                        "from": "e2",
                        "to": "d1",
                        "brush": "yellow"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "d1",
                        "brush": "green"
                      },
                      {
                        "square": "e1",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "uci": "e2d1",
                    "caption": "12.Axd1: el alfil queda pasivo en primera fila; ahora sí llega 12…Axf5! cobrando el peón avanzado, con la cuña en c4 y ventaja clara.",
                    "arrows": [
                      {
                        "from": "c8",
                        "to": "f5",
                        "brush": "green"
                      }
                    ],
                    "highlightSquares": [
                      {
                        "square": "d1",
                        "brush": "red"
                      },
                      {
                        "square": "f5",
                        "brush": "green"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "pawn-s22-p1",
            "sectionId": "pawn-s22",
            "kind": "practice",
            "title": "Práctica guiada: elegir plan, cambiar con criterio y castigar errores de club",
            "subtitle": "Demuestra tu maestría integrando todas las leyes del curso en posiciones reales",
            "exercises": [
              {
                "id": "pawn-s22-e1",
                "fen": "2rqkbnr/pp3ppp/2n1p3/2ppPb2/3P4/5N2/PPPNBPPP/R1BQ1RK1 w k - 4 8",
                "orientation": "w",
                "prompt": "Parte III · Elegir el plan: las negras acaban de sumar presión con …Cc6 sobre tu base d4. En vez de lanzar un ataque precipitado, resuelve la tensión en el momento exacto para conquistar la casilla d4 con un caballo.",
                "lastMove": [
                  "a8",
                  "c8"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "d4c5"
                    ],
                    "opponentReplyUci": "f8c5",
                    "praise": "¡dxc5! Eliges presión posicional: deshaces la amenaza sobre d4 y preparas ganar un tiempo sobre el alfil negro para adueñarte de d4.",
                    "commonMistakes": {
                      "c2c4": "c4? permite …cxd4 y complica tu centro antes de controlar d4.",
                      "f1e1": "Te1 deja que las negras aumenten la presión con …Db6 y …cxd4.",
                      "h2h3": "h3 es pasiva; dxc5 define la estructura a tu favor ahora mismo."
                    },
                    "whyNotHint": "Captura el peón de c5 para despejar la casilla d4 y preparar un salto de caballo ganando un tiempo al alfil.",
                    "hintArrow": {
                      "from": "d4",
                      "to": "c5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "d4",
                        "brush": "green"
                      },
                      {
                        "square": "c5",
                        "brush": "green"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "d2b3"
                    ],
                    "praise": "¡Cb3! Ganas un tiempo atacando el alfil de c5 y tu siguiente jugada será Cbd4, instalando una pieza dominante en el centro.",
                    "commonMistakes": {
                      "c2c3": "c3 no gana tiempo sobre el alfil y permite …Cge7-g6."
                    },
                    "whyNotHint": "Ataca el alfil de c5 con tu caballo de d2 camino de la casilla fuerte d4.",
                    "hintArrow": {
                      "from": "d2",
                      "to": "b3",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s22-e2",
                "fen": "r2q1rk1/pp1nbppp/2p1p3/3pP3/3P1P2/2PB1N2/PP4PP/R1BQ1RK1 w - - 0 11",
                "orientation": "w",
                "prompt": "Parte III · Preparar la ruptura y cambios: tienes la cadena e5-d4-c3 y f4 apuntando al enroque negro. Prepara el asalto apoyando f5 con piezas o abre espacio antes de romper sin apoyo.",
                "steps": [
                  {
                    "acceptedUcis": [
                      "d1c2",
                      "f4f5"
                    ],
                    "opponentReplyUci": "g7g6",
                    "praise": "¡Gran elección! Con Dc2 (apuntando a h7 y provocando …g6) o f5 directo, obligas a las negras a debilitar las casillas oscuras de su enroque.",
                    "commonMistakes": {
                      "d3h7": "Axh7+? aquí el caballo de d7 y la dama defienden bien tras …Rxh7 Cg5+ Axg5; primero prepara o provoca una debilidad.",
                      "a2a3": "a3 mira al flanco donde tu cadena no apunta.",
                      "b2b4": "b4 debilita c3 y pierde el ritmo de tu ataque en el flanco de rey."
                    },
                    "whyNotHint": "Usa tu batería sobre h7 (Dc2) para provocar una debilidad en el enroque o lanza la ruptura temática f5.",
                    "hintArrow": {
                      "from": "d1",
                      "to": "c2",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "d1",
                        "brush": "green"
                      },
                      {
                        "square": "h7",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "f4f5",
                      "g2g4",
                      "f3g5"
                    ],
                    "praise": "¡Ataque modelo! Tras provocar …g6, la ruptura f5/g4 o el salto Cg5 destrozan el enroque debilitado sobre las casillas oscuras.",
                    "commonMistakes": {
                      "c1e3": "Ae3 deja escapar la energía ofensiva justo cuando …g6 acaba de debilitar f6 y h6."
                    },
                    "whyNotHint": "Explota la debilidad recién creada por …g6 lanzando la ruptura f5, avanzando g4 o saltando con Cg5.",
                    "hintArrow": {
                      "from": "f4",
                      "to": "f5",
                      "brush": "green"
                    }
                  }
                ]
              },
              {
                "id": "pawn-s22-e3",
                "fen": "rnbq1rk1/ppp1ppbp/3p1np1/4P3/3P1P2/2N2N2/PPP3PP/R1BQKB1R b KQ - 0 6",
                "orientation": "b",
                "prompt": "Parte III · Castigar un error típico de club: las blancas se precipitaron jugando 7.e5? sin desarrollar su alfil de f1 ni enrocar. Castiga el avance sin apoyo deshaciendo su centro y ocupando la casilla d5.",
                "lastMove": [
                  "e4",
                  "e5"
                ],
                "steps": [
                  {
                    "acceptedUcis": [
                      "d6e5"
                    ],
                    "opponentReplyUci": "f4e5",
                    "praise": "¡…dxe5! Aceptas el reto: obligas a las blancas a comprometer su centro y despejas la casilla d5 para tu caballo.",
                    "commonMistakes": {
                      "f6d7": "…Cfd7 deja intacto el centro blanco y regala espacio gratis.",
                      "f6h5": "…Ch5 aleja el caballo al borde sin explotar el agujero d5.",
                      "f6e8": "…Ce8 es pasiva cuando …dxe5 te entrega el control de d5 y la columna d."
                    },
                    "whyNotHint": "No te retires pasivamente: captura en e5 para abrir la columna d y liberar la casilla d5 para tu caballo.",
                    "hintArrow": {
                      "from": "d6",
                      "to": "e5",
                      "brush": "green"
                    },
                    "highlightSquares": [
                      {
                        "square": "d6",
                        "brush": "green"
                      },
                      {
                        "square": "e5",
                        "brush": "red"
                      }
                    ]
                  },
                  {
                    "acceptedUcis": [
                      "f6d5"
                    ],
                    "praise": "¡…Cd5! Tu caballo se instala en el agujero que dejó el avance prematuro, ataca c3 y desnuda al rey blanco aún en e1.",
                    "commonMistakes": {
                      "f6g4": "…Cg4 deja tu caballo vulnerable a h3 sin ocupar la casilla central d5.",
                      "f6e8": "…Ce8 renuncia a castigar el centro sobreextendido."
                    },
                    "whyNotHint": "Salta con el caballo de f6 directamente a la casilla central abandonada por los peones blancos.",
                    "hintArrow": {
                      "from": "f6",
                      "to": "d5",
                      "brush": "green"
                    }
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
