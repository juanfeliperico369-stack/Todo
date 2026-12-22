# Los prompts de cada sección

> **Para qué sirve:** un prompt es el texto que el autor pega en una conversación nueva (de Claude u otra IA) para que esa sección tome el mando de su proyecto. Aquí está el vigente de cada una, comprobado en su rama por defecto el 22‑dic‑2026. Lo mantiene el gestor ([`PROMPT-GESTOR-TODO.md`](PROMPT-GESTOR-TODO.md)).
>
> **Lo común a todas (pedido del autor, 20‑dic):**
> - cuatro IA en relevo trabajan como una sola y no se auditan entre sí;
> - se verifica con la sintaxis y la conexión de los archivos, sin pruebas largas ni capturas salvo que el autor las pida;
> - cada versión queda profesional y completa;
> - el diseño es original: se inspira, no se copia;
> - el juego debe ser divertido, atractivo, intuitivo y profundo;
> - el registro es breve, con cada pedido y su estado (✅ / 🔄 / ⏳);
> - la prueba completa y la publicación van al final.

| Sección | Prompt o relevo vigente | Fecha | Notas |
|---|---|---|---|
| **Gestor del portafolio** (este repositorio) | [`docs/PROMPT-GESTOR-TODO.md`](PROMPT-GESTOR-TODO.md) | 22‑dic | Con la skill `gestor-portafolio` y [`PROTOCOLO-AUTOR.md`](../PROTOCOLO-AUTOR.md). `PROMPT-ENCARGADO-TODO.md` (19‑dic) queda como historia |
| **Motor City** (el motor; el Claude central) | [`docs/PROMPT-SECCION-MOTOR.md`](https://github.com/juanfeliperico369-stack/motorcity/blob/main/docs/PROMPT-SECCION-MOTOR.md) · [`CONTEXTO-RELEVO.md`](https://github.com/juanfeliperico369-stack/motorcity/blob/main/CONTEXTO-RELEVO.md) | 20‑dic | El motor 5 y Motor City 6 |
| **Turno Cero** | [`docs/turno-cero/PROMPT-SECCION-TURNO-CERO.md`](https://github.com/juanfeliperico369-stack/motorcity/blob/main/docs/turno-cero/PROMPT-SECCION-TURNO-CERO.md) | 15‑dic | La T1.0 espera en [motorcity #86](https://github.com/juanfeliperico369-stack/motorcity/pull/86) |
| **Run City** | [`docs/RELEVO-SECCION-RUN-CITY.md`](https://github.com/juanfeliperico369-stack/Run-City/blob/main/docs/RELEVO-SECCION-RUN-CITY.md) | 22‑dic | Con su biblia, `docs/BIBLIA-RUN-CITY.md` |
| **Juega EnCicla** y EnCicla 3D | [`docs/RELEVO-SECCION-ENCICLA.md`](https://github.com/juanfeliperico369-stack/BicicletasUno/blob/main/docs/RELEVO-SECCION-ENCICLA.md) | 20‑dic | Reemplaza al relevo del 29‑nov, que quedó en `docs/archivo/` |
| **El Metro** y El Metro 3D | [`docs/RELEVO-ECOSISTEMA-EON.md`](https://github.com/juanfeliperico369-stack/MetroZero/blob/main/docs/RELEVO-ECOSISTEMA-EON.md) | 29‑nov | ⏳ **Desactualizado.** Se pidió en [MetroZero #37](https://github.com/juanfeliperico369-stack/MetroZero/issues/37). Mientras tanto, lee también [`TAREAS-IA.md`](https://github.com/juanfeliperico369-stack/MetroZero/blob/main/TAREAS-IA.md) y los PR [#35](https://github.com/juanfeliperico369-stack/MetroZero/pull/35) y [#36](https://github.com/juanfeliperico369-stack/MetroZero/pull/36) |
| **Run Scooter** | [`docs/RELEVO-2026-12-20.md`](https://github.com/juanfeliperico369-stack/RunRunZero/blob/main/docs/RELEVO-2026-12-20.md) | 20‑dic | Primero `docs/PLAN-VIVO.md` |
| **Brazaletes del Poder** | [`docs/RELEVO.md`](https://github.com/juanfeliperico369-stack/RobloxPower/blob/main/docs/RELEVO.md) | 22‑dic | Plan entre IA: `docs/PLAN-UNICO.md` |
| **Doc Element** | [`docs/RELEVO.md`](https://github.com/juanfeliperico369-stack/doczero/blob/main/docs/RELEVO.md) | 22‑dic | 3.5.0 |
| **NEXUS CAOS** | [`docs/RELEVO.md`](https://github.com/juanfeliperico369-stack/unonexus/blob/main/docs/RELEVO.md) | 22‑dic | Primero `docs/REGLAS-DE-TRABAJO.md` y `docs/PLAN-FASES.md` |
| **HILVANA** (Trivia-H) | [`docs/RELEVO.md`](https://github.com/juanfeliperico369-stack/Trivia-H/blob/HEAD/docs/RELEVO.md) | 21‑dic | También `docs/PROMPT-SESION.md`. La rama por defecto no es `main` |
| **Industry Art** (UnoCero) | [`docs/RELEVO.md` en `claude/determined-sagan-6nvnny`](https://github.com/juanfeliperico369-stack/UnoCero/blob/claude/determined-sagan-6nvnny/docs/RELEVO.md) | 22‑dic | También la skill `industry-art` (en Todo). Su `main` solo tiene el README |
| **Like Music** (Like-Music) | [skill `like-music-desarrollo`](../.claude/skills/like-music-desarrollo/SKILL.md) | 22‑dic | El trabajo está en la rama `claude/epic-darwin-sdneeh` |
| **expreso** | No tiene | — | Cerrado por el autor (19‑dic) |

**Skills y plugins para cualquier IA:** [`SKILLS-IA.md`](SKILLS-IA.md). Si el repositorio trae el motor, un solo comando lo deja todo listo: `node motor-city/motor.mjs skills --integrar --agente <tu-agente>`.
