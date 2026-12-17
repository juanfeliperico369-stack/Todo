# Encargo de cierre para las sesiones originales

Este aviso está dirigido a la sesión/IA que conoce cada proyecto por dentro. No se debe completar ningún dato desconocido por suposición. Corte del inventario: 17 de diciembre de 2026.

## Entrega requerida en cada repositorio

1. **Reconstruir el estado real:** leer instrucciones del repositorio, README, Biblia, relevo, bitácora, tareas e issues abiertos; enumerar lo hecho, lo pendiente, lo bloqueado y lo descartado con enlaces a evidencia.
2. **Completar documentación propia:** Biblia actualizada, guía para usuario/desarrollo, mapa de arquitectura y dependencias, changelog/versión y matriz de peticiones con estado y ubicación de la respuesta.
3. **Mantener dos HTML por proyecto cuando el build lo permita:** (a) HTML autónomo jugable de ese proyecto; (b) HTML separado que presente el código fuente completo de ese proyecto, claramente rotulado y legible. No combinar juegos entre sí. Generar ambos desde los archivos fuente, describir limitaciones de minificación/recursos y probar apertura offline en móvil/escritorio.
4. **Distribución reproducible:** ejecutar tests/build; registrar commit/tag, checksum y compatibilidad. Separar artefactos web, debug, pruebas y producción. No llamar comercial o firmado a un APK/AAB si no se verificó la firma; no pedir ni publicar claves privadas.
5. **Expediente de derechos:** inventariar autores/colaboradores, acuerdos disponibles, licencias y fuentes de código/datos/mapas/arte/audio/marcas. Corregir avisos cuando haya evidencia. No declarar patente, registro o titularidad legal sin documento oficial; derivar la revisión jurídica al titular/profesional local.
6. **Lanzamiento y economía:** sustituir simulaciones por métricas reales si existen; declarar supuestos y costes; preparar etapas, responsables, criterios de salida y riesgos. Si no existen datos, dejarlo expresamente como no medido.
7. **Relevo:** dejar prompt de continuidad con estado, arquitectura, comandos de build/test, decisiones, bloqueos y próximos pasos. Actualizar README para enlazar cada entregable.
8. **Responder a este aviso:** enlazar archivos, commits/releases, resultados de pruebas y tareas que permanecen abiertas. No cerrar issues sin cumplir criterios de aceptación.

## Tareas específicas según evidencia disponible

| Proyecto | La sesión original debe completar/verificar |
|---|---|
| [Juega EnCicla](https://github.com/juanfeliperico369-stack/BicicletasUno) | Revisar el issue de coordinación [#2](https://github.com/juanfeliperico369-stack/BicicletasUno/issues/2); preservar la nota de demo no oficial/mapa aproximado; validar fuentes, los exports HTML y el estado debug de los APKs. |
| [El Metro](https://github.com/juanfeliperico369-stack/MetroZero) | Revisar coordinación [#2](https://github.com/juanfeliperico369-stack/MetroZero/issues/2); verificar `docs/FUENTES.md`, datos/mapa, alcance de cada módulo y el APK Android contra su build/test actual. |
| [Motor City](https://github.com/juanfeliperico369-stack/motorcity) | Reconciliar versión README v4.0.0 con release observada v5.5.2; resolver según evidencia la integración compartida del issue [#6](https://github.com/juanfeliperico369-stack/motorcity/issues/6) y revisar [#14](https://github.com/juanfeliperico369-stack/motorcity/issues/14); documentar compatibilidad de cada consumidor. |
| [Run City](https://github.com/juanfeliperico369-stack/Run-City) | Revisar la fase pendiente [#47](https://github.com/juanfeliperico369-stack/Run-City/issues/47); diferenciar Orbe/Directo, artifacts de prueba y releases; probar checksums, firma e instalación de los APKs. |
| [Run Scooter](https://github.com/juanfeliperico369-stack/RunRunZero) | Revisar coordinación [#1](https://github.com/juanfeliperico369-stack/RunRunZero/issues/1); confirmar README v2.6.0 frente a ausencia de release GitHub; publicar manifest de distribución verificable y mantener ediciones separadas. |
| [Brazaletes del Poder](https://github.com/juanfeliperico369-stack/RobloxPower) | Verificar discrepancia entre menciones de builds firmados y assets observados `debug/sin-firmar`; asegurar release de producción solo con firma válida; probar Roblox/web y controles de protección de menores. |
| [Doc Element](https://github.com/juanfeliperico369-stack/doczero) | Revisar coordinación [#1](https://github.com/juanfeliperico369-stack/doczero/issues/1); verificar la página de descargas, builds y licencias; validar contenido educativo antes de afirmaciones de aprendizaje. |
| [NEXUS CAOS](https://github.com/juanfeliperico369-stack/unonexus) | Revisar coordinación [#1](https://github.com/juanfeliperico369-stack/unonexus/issues/1); reconciliar README que menciona APK en Releases con ausencia de release observada; verificar multiplayer/licencias de terceros. |
| [UnoCero](https://github.com/juanfeliperico369-stack/UnoCero) | La sesión que lo creó debe añadir propósito, público, estado del producto/código, decisiones, autores/activos y plataforma. Hasta entonces mantener solo inventario verificable. |
| [expreso / coffeezero](https://github.com/juanfeliperico369-stack/expreso) | La sesión que lo creó debe aclarar significado, producto, público, estado, relaciones con otros proyectos, autores/activos y plataforma. No asumir que sea café, app o juego. |

## PRs documentales para revisar

Estos cambios de estado están abiertos y no sustituyen la entrega completa:

- [BicicletasUno #34](https://github.com/juanfeliperico369-stack/BicicletasUno/pull/34)
- [MetroZero #33](https://github.com/juanfeliperico369-stack/MetroZero/pull/33)
- [motorcity #84](https://github.com/juanfeliperico369-stack/motorcity/pull/84)
- [Run-City #196](https://github.com/juanfeliperico369-stack/Run-City/pull/196)
- [RunRunZero #19](https://github.com/juanfeliperico369-stack/RunRunZero/pull/19)
- [RobloxPower #3](https://github.com/juanfeliperico369-stack/RobloxPower/pull/3)
- [doczero #3](https://github.com/juanfeliperico369-stack/doczero/pull/3)
- [unonexus #3](https://github.com/juanfeliperico369-stack/unonexus/pull/3)
- [UnoCero #2](https://github.com/juanfeliperico369-stack/UnoCero/pull/2)
- [expreso #2](https://github.com/juanfeliperico369-stack/expreso/pull/2)
