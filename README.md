# Todo

El registro central del portafolio de OneZero / Infinite Tree: qué existe y en qué versión está, qué se entregó, qué falta y qué decisiones esperan al autor. Cada juego vive en su propio repositorio; aquí solo se enlaza.

- **La página:** [`index.html`](index.html), publicada en https://juanfeliperico369-stack.github.io/Todo/
- **El plan vivo, con los estados:** [`docs/PLAN.md`](docs/PLAN.md)
- **El inventario:** [`docs/PORTAFOLIO.md`](docs/PORTAFOLIO.md) · **lo vivo** (PR, issues y web): [`docs/VERIFICACION.md`](docs/VERIFICACION.md)
- [Registro](docs/REGISTRO.md) · [Decisiones pendientes](docs/DECISIONES-PENDIENTES.md) · [Prompts de cada sección](docs/PROMPTS.md) · [Prompt del gestor](docs/PROMPT-GESTOR-TODO.md)
- [Skills y plugins para cualquier IA](docs/SKILLS-IA.md) · [Encargo de cierre](docs/CIERRE-POR-SESION.md) · [Continuación](docs/CONTINUACION.md)
- [Derechos y patentes (guía preliminar)](docs/DERECHOS-Y-PATENTES.md) · [Ideas y lanzamiento](docs/IDEAS-Y-LANZAMIENTO.md) · [Proyección (simulada)](docs/PROYECCION.md)
- **El paquete:** [`Todo-portafolio.zip`](Todo-portafolio.zip)

## Comandos
- `bash tools/verificar.sh`: el estado vivo de los 12 repositorios (necesita `gh`).
- `node tools/construir.mjs`: la página, el inventario y el zip, desde `data/portafolio.json`.

Cualquier IA que llegue como gestor lee primero [`docs/PROMPT-GESTOR-TODO.md`](docs/PROMPT-GESTOR-TODO.md) y la skill `gestor-portafolio` (en `.claude/skills/` y `.agents/skills/`).
