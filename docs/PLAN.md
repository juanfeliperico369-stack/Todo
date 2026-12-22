# Plan vivo del portafolio

> Se cambia sobre la marcha: es una guía, no una línea recta. Lo que queda atrás se vuelve a poner en la fase que toque, y las ideas nuevas entran aquí. Estados: ✅ Completado · 🔄 En proceso · ⏳ No completado · 🧑 Espera al autor.

## Fase 1 · Estabilizar el registro (22‑dic)
| Pedido | Qué se hizo | Estado |
|---|---|---|
| Verificar cada repositorio sin suponer | `tools/verificar.sh` → [`VERIFICACION.md`](VERIFICACION.md), con los 12 repositorios | ✅ |
| Integrar el trabajo de los otros gestores | Unidos Todo #1 (el prompt del gestor, el registro y las decisiones) y #2 (el alta de Trivia-H) | ✅ |
| Unir las ramas sueltas de otras sesiones | 7 ramas unidas: el protocolo, las skills del ecosistema, Industry Art, Like Music y el cierre de expreso | ✅ |
| Un solo lugar para los datos | `data/portafolio.json` genera la página, el inventario y el zip (`tools/construir.mjs`) | ✅ |
| Inventario, registro, prompts y decisiones al día | `PORTAFOLIO.md`, `REGISTRO.md`, `PROMPTS.md` y `DECISIONES-PENDIENTES.md` | ✅ |
| Skills compartidas con instrucciones por IA | El kit en `Todo` y la skill nueva `gestor-portafolio` ([`SKILLS-IA.md`](SKILLS-IA.md)) | ✅ |
| Página pública más clara | `index.html` regenerado: tarjetas por familia, colores por estado, modo oscuro y botones de 44 px | ✅ |
| Problemas a cada sección | Issues `[gestor]` en MetroZero, doczero y unonexus (de otra sesión) y uno nuevo en Trivia-H ([#4](https://github.com/juanfeliperico369-stack/Trivia-H/issues/4)) | ✅ |

## Fase 2 · Que cada sección quede al día (la hacen las secciones, el gestor sigue)
| Pedido | Quién | Estado |
|---|---|---|
| Unir los ~25 PR de documentos abiertos, o cerrarlos | El autor (D1) | 🧑 |
| El relevo de sección de El Metro | La sección de El Metro | ⏳ |
| Que la versión de Doc Element cuadre (3.4.0 contra 3.5.0) | La sección de Doc Element | ⏳ |
| La release o el enlace de la APK de NEXUS CAOS | La sección de NEXUS CAOS | ⏳ |
| La rama por defecto `main` en Trivia-H | El autor (D10) | 🧑 |
| GitHub Release para Run Scooter, Doc Element, NEXUS CAOS y HILVANA, con SHA256SUMS como el motor | Cada sección | ⏳ |

## Fase 3 · Distribución lista para publicar
| Pedido | Quién | Estado |
|---|---|---|
| Llaves de firma estables (secretos de GitHub) | El autor (D3) | 🧑 |
| Comprobar la firma de cada APK (`apksigner verify --print-certs`) y pasar las firmadas a «firmada» en el inventario | El gestor, cuando existan las llaves | ⏳ |
| Una fila de descargas por juego, con su enlace y su huella | El gestor | ⏳ |

## Fase 4 · Auditoría final y lanzamiento (solo cuando el autor lo diga)
| Pedido | Quién | Estado |
|---|---|---|
| La prueba completa de cada juego: HTML, APK, enlaces y documentos | Cada sección y el gestor | ⏳ |
| Derechos (DNDA) y ficha de las tiendas | El autor (D5) y cada sección | 🧑 |
| Cambiar las cifras simuladas por métricas reales | Cada sección | ⏳ |

## Ideas en espera
- Un flujo de GitHub en Todo que corra `tools/verificar.sh` cada día y abra un PR con los cambios. Necesita un token de solo lectura, y el autor decide.
- Un tablero de descargas con el código QR de cada juego, para mostrar en persona.
