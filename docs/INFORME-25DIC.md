# Informe del portafolio · 25‑dic‑2026

Corte verificado hoy en GitHub y en cada web; no se abrieron ni se probaron los juegos. Los enlaces de cada dato están en [PORTAFOLIO](PORTAFOLIO.md) y [REGISTRO](REGISTRO.md).

## 1. Resumen
- Son **11 proyectos**: 9 juegos con contenido y 2 repositorios vacíos (UnoCero y expreso).
- Todas las secciones hicieron la **«Fase 0: Estabilizar»** el 22‑dic. Desde entonces hay versiones nuevas en 8 proyectos.
- **Todas las webs funcionan.**
- **Ninguna APK tiene la firma comprobada**, así que todas cuentan como de depuración. Nada puede llamarse «comercial» todavía.
- **El cuello de botella son las releases:** 4 juegos tienen una versión nueva sin publicar, y en total 5 publicaciones están pendientes. Además hay unos 25 PR abiertos que esperan la decisión del autor.

## 2. Tabla general

| Proyecto | Versión | Release publicada | APK | Web | PR abiertos | Último movimiento |
|---|---|---|---|---|---|---|
| Run City | 0.65.0 | 0.65.0 (25‑dic) | 2, firma no verificada | ✅ | 0 | 25‑dic |
| Motor City y Turno Cero | 5.10.0 (motor v6: 6.2.0) | 5.10.0 (19‑dic) | 1, firma no verificada | ✅ | 1 | 25‑dic |
| Juega EnCicla y EnCicla 3D | 3.19.0 | 3.19.0 (22‑dic) | 2 de depuración | ✅ | 3 | 22‑dic |
| El Metro y El Metro 3D | 3.18.0 | **3.17.0** (14‑dic) | 1, firma no verificada | ✅ | 0 | 25‑dic |
| Run Scooter | 2.9.0 | **Ninguna** | — | ✅ | 1 | 25‑dic |
| Brazaletes del Poder | 0.15.1 | 0.15.1 (22‑dic) | De depuración y sin firmar | ✅ | **6** | 22‑dic |
| Doc Element | 4.0.0 | **Ninguna** | No verificado | ✅ | 5 | 24‑dic |
| NEXUS CAOS | 3.0.0 | **Ninguna** | Mencionada, no publicada | ✅ | 5 | 25‑dic |
| HILVANA (Trivia-H) | 1.0.0 | No verificado | No verificado | ✅ | No verificado | 21‑dic |
| UnoCero | — | Ninguna | — | ✅ («INDUSTRY ART») | 3 | 22‑dic |
| expreso (coffeezero) | — | Ninguna | — | ✅ | 3 | 22‑dic |

## 3. Proyecto por proyecto
- **Run City:** es el juego central y el mejor encaminado. Va en la 0.65.0 «Pisos de verdad», con 16 058 edificios del valle con sus pisos reales y 492 barrios listos para cotejar con fotos. Tiene release con dos APK (Orbe y Directo), su huella y 0 PR pendientes.
- **Motor City y Turno Cero:** el motor v6 llegó a la 6.2.0 (tráfico por partes y contrato con Run City), pero la release sigue en la 5.10.0. Turno Cero espera en el PR #86, con las preguntas T‑1 a T‑7.
- **EnCicla:** la 3.19.0 trae la agenda del valle y las tiendas de barrio. Está publicada con dos APK de depuración y le quedan 3 PR de planes y del kit de skills.
- **El Metro:** la 3.18.0 está en `main`, con el calendario real de Medellín, pero la release sigue en la 3.17.0. Cerró sus 5 PR. Le falta el prompt de sección; se le pidió en el issue #37, sin respuesta.
- **Run Scooter:** la 2.9.0 «La hora de Orbe» trae el cielo con la hora real, la lluvia por temporada y los mentores. **No tiene ninguna release**, así que no hay APK para descargar.
- **Brazaletes del Poder:** la 0.15.1 está publicada, con una APK de depuración, una APK y un AAB sin firmar y la web en zip. Está quieto desde el 22‑dic y es el que más PR acumula (6).
- **Doc Element:** la 4.0.0 es un salto grande: la nave se camina, 100 niveles, El Espejo, tienda y evidencias de autoría. La Lab se retiró. No tiene release en GitHub ni `VERSION.json`, y el aviso de la versión que no cuadra (issue #7) sigue abierto.
- **NEXUS CAOS:** la 3.0.0 es otro salto grande: campaña de cien niveles, 10 idiomas, música nueva, red local y descargas de escritorio. Se menciona una APK 3.0.0, pero no está en Releases; ese aviso (issue #18) también sigue abierto.
- **HILVANA:** es el proyecto nuevo, en la 1.0.0, con su APK y CI de firma, y tiene web propia. Sigue una copia en la web de NEXUS CAOS (`/historias/`). No hay acceso a su API para ver sus PR ni sus releases.
- **UnoCero y expreso:** solo tienen documentos. No hay juego, versión ni prompt de sección.

## 4. Problemas que afectan a varios proyectos
1. **Firmas:** sin los secretos de firma, ninguna APK puede publicarse en Google Play como firmada.
2. **Versiones sin publicar:** El Metro 3.18.0, Run Scooter 2.9.0, Doc Element 4.0.0, NEXUS CAOS 3.0.0 y el motor 6.2.0.
3. **PR repetidos:** los del kit de skills, el estado del portafolio del 17‑dic y la entrega de Eón siguen abiertos en varios repositorios. Mientras no se unan, las skills no quedan compartidas.
4. **Versiones regadas:** solo Motor City y Run City tienen un `VERSION.json`; los demás la dicen en el README o en los commits.
5. **Cada juego aparte:** HILVANA sigue publicada también dentro de la web de NEXUS CAOS.

## 5. Lo que hizo el gestor
- Agregó Trivia-H (HILVANA) al portafolio.
- Revisó los 11 proyectos dos veces, el 22 y el 25‑dic.
- Creó el registro de trabajos, los prompts de cada sección, las decisiones pendientes y el plan.
- Actualizó el inventario, la continuación y los derechos.
- Rehízo la página y el paquete.
- Dejó 3 avisos, a El Metro (#37), Doc Element (#7) y NEXUS CAOS (#18). Ninguno tiene respuesta todavía.
- Todo va en el PR #2 de Todo, que espera que el autor lo una.

## 6. Cómo va el plan
| Fase | Estado |
|---|---|
| F1 · Foto real | Completado; al día el 25‑dic |
| F2 · Orden | En proceso: falta `CIERRE-POR-SESION.md` |
| F3 · Decisiones | Completado |
| F4 · Página y paquete | Completado (25‑dic) |
| F5 · Guía de skills | Espera la decisión sobre el kit de skills |
| Después · Orden de trabajo por sección | Pendiente |

## 7. Lo que espera la decisión del autor, por prioridad
1. Unir el PR #2 de Todo.
2. Los secretos de firma de las APK, que bloquean cualquier lanzamiento.
3. Unir o cerrar los PR viejos, empezando por el kit de skills.
4. Las preguntas T‑1 a T‑7 de Turno Cero.
5. El nombre de HILVANA, y si se retira su copia de la web de NEXUS CAOS.
6. Qué son UnoCero y expreso.
7. El registro en la DNDA.

## 8. Qué se propone que siga
- **Las secciones**, a publicar sus releases: El Metro, Run Scooter, Doc Element, NEXUS CAOS y Motor City. Es lo más rápido y deja todo descargable.
- **El gestor:** terminar F2 y la guía de skills apenas se decida sobre el kit.
- **Después:** con las releases y las firmas listas, armar el orden de lanzamiento. Se propone empezar por Run City y EnCicla, que son los más completos.
