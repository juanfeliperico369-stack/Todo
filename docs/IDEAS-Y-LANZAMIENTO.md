# Ideas y estrategia de lanzamiento

Las ideas son hipótesis para validar, no requisitos ni promesas. Evitar ampliar simultáneamente los diez productos: priorizar por calidad del build, usuarios que ya regresan, coste de soporte y permisos de distribución.

## Ideas por proyecto

- **Juega EnCicla:** modo de visita educativa con misiones cortas; guía de uso sin afirmar que sea oficial; probar con docentes/usuarios y autorización de marca antes de una campaña.
- **El Metro:** rutas y retos accesibles sobre transporte público; contenido de historia y seguridad revisado por fuentes confiables; colaborar con educadores o instituciones sin sugerir respaldo oficial.
- **Motor City:** kit de ejemplo para que otros desarrolladores creen un mapa pequeño; publicar API estable y demo técnica antes de ofrecer licencias.
- **Run City:** una demo breve con objetivos y guardado claro para enseñar el bucle principal; test de accesibilidad y rendimiento en teléfonos modestos.
- **Run Scooter:** retos diarios opcionales y cosméticos no pagados por azar; prueba de retención sin seguimiento invasivo.
- **Brazaletes del Poder:** campañas/temporadas narrativas y cosméticos no competitivos; dentro de Roblox, con controles de seguridad infantil y reglas de plataforma.
- **Doc Element:** retos de química por concepto y modo aula imprimible; revisión pedagógica de docentes antes de cobrar o afirmar resultados de aprendizaje.
- **NEXUS CAOS:** partidas locales rápidas y tutorial interactivo; torneo casual sin apuestas, premios monetarios ni uso de marcas de juegos ajenos.
- **UnoCero:** no proponer una dirección hasta obtener del propietario una descripción, público y objetivo.
- **expreso / coffeezero:** no asumir relación con café ni crear marca/tienda hasta confirmar intención, activos y audiencia.

## Plan común con puertas de salida

1. **Aclarar titularidad y producto:** un propietario responsable, una versión vigente, usuario objetivo, permiso de activos y alcance de MVP.
2. **Estabilizar:** build reproducible, pruebas básicas, compatibilidad móvil, privacidad, accesibilidad, soporte y recuperación de fallos.
3. **Piloto pequeño:** publicación voluntaria en un canal, presupuesto limitado, métricas agregadas y un mecanismo simple de comentarios.
4. **Decidir con datos:** continuar solo si usuarios vuelven, completan la experiencia y entienden el valor; cancelar/pausar funciones con bajo uso o riesgo alto.
5. **Lanzamiento público:** web y tiendas con builds firmados/verificados, changelog, licencias, privacidad, soporte, contacto y materiales promocionales autorizados.
6. **Operación:** revisar métricas, errores, seguridad, costos, comentarios y cambios de plataformas cada ciclo; mantener capacidad de retirar una versión defectuosa.

## Dependencias para lanzamiento real

| Grupo | Antes de gastar en promoción |
|---|---|
| EnCicla / Metro | Confirmar permisos y atribuciones; separar claramente demos independientes de productos oficiales. |
| Motor City / Run City / Run Scooter | Resolver integración/versionado entre repos; validar licencia y responsabilidad del motor compartido. |
| RobloxPower | Probar firma de producción, revisión de políticas y seguridad de menores; el release observado no contiene APK/AAB comerciales firmados. |
| Doc Element / NEXUS CAOS | Aclarar estado de descargas, licencias de terceros, privacidad y soporte; NEXUS aún debe reconciliar README con Releases. |
| UnoCero / expreso | Definir producto y comprobar que el código/build exista antes de presupuestar lanzamiento. |

## Qué aprender y cuidar

- **Prioridad técnica:** Git (ramas, PRs, tags, revert seguro), JavaScript/TypeScript, pruebas, builds reproducibles, web offline/PWA y fundamentos de Android (paquetes, firma y publicación).
- **Prioridad de producto:** escribir una hipótesis medible, elegir un MVP, probar con usuarios, evaluar retención/errores y mantener un backlog priorizado por impacto y riesgo.
- **Prioridad de operación:** seguridad de cuentas, copias de seguridad, manejo de secretos, licencias, privacidad, accesibilidad, costos y canales de soporte.
- **Cuida tu tiempo y titularidad:** no aceptes encargos vagos sin alcance/criterios; documenta qué aporta cada colaborador y acuerda por escrito pago, crédito, licencia, confidencialidad y derechos antes de incorporar aportes.
- **Cuida a los usuarios:** minimiza datos; extrema controles si participan menores; evita anuncios/analítica no revisados, compras confusas, promesas de aprendizaje o información de transporte sin fuentes.
- **Cuida tus cuentas:** MFA, administrador de contraseñas, roles mínimos, recovery codes offline; nunca publiques claves de firma, tokens, documentos de identidad ni datos personales en issues o commits.

Los derechos concretos dependen del país, contratos, edad y forma de creación. Usa [`DERECHOS-Y-PATENTES.md`](DERECHOS-Y-PATENTES.md) como lista para conversar con asesoría jurídica, no como dictamen.
