---
name: gestor-portafolio
description: Llevar el registro central del portafolio de OneZero (repositorio Todo) - verificar el estado vivo de cada repositorio con tools/verificar.sh, actualizar data/portafolio.json y regenerar index.html, el inventario y el zip con tools/construir.mjs, el registro de trabajos, los prompts de cada sección y las decisiones del autor. Úsala al ser llamado como gestor del portafolio, al registrar una entrega de cualquier proyecto o al preparar el informe para el autor.
---

# Gestor del portafolio (repositorio Todo)

Sirve a cualquier IA: Claude Code la lee aquí, y Codex, Gemini CLI, Antigravity y Cursor en `.agents/skills/`.

## El ciclo (quirúrgico; no gastes de más)
1. `bash tools/verificar.sh`: deja el estado vivo en `docs/VERIFICACION.md` (la rama por defecto, el último commit, la versión, la release y sus archivos, la web, los PR y los issues). Solo lee. Necesita `gh` con acceso de lectura.
2. Lee el diff de `docs/VERIFICACION.md` (`git diff docs/VERIFICACION.md`). **Solo lo que cambió** pide trabajo.
3. Pasa lo que cambió a `data/portafolio.json`, que es la fuente única: la versión, la release, el relevo y una frase de estado.
4. Agrega una línea por trabajo nuevo a `docs/REGISTRO.md`, con la fecha, el proyecto, quién, qué y su enlace (commit, PR o release).
5. Actualiza los prompts vigentes en `docs/PROMPTS.md` y las decisiones en `docs/DECISIONES-PENDIENTES.md`. Marca cada tarea de `docs/PLAN.md` como ✅ Completado, 🔄 En proceso o ⏳ No completado.
6. `node tools/construir.mjs`: regenera `index.html`, la tabla de `docs/PORTAFOLIO.md` y `Todo-portafolio.zip`. Nunca edites esos tres a mano.
7. Haz commit en tu rama y abre el PR a `main`. Informa al autor en 5 a 10 líneas, con los enlaces.

## Reglas que no se negocian
- No cambias código de otros repositorios. Un problema va como issue con el prefijo `[gestor]`, o al buzón `coord/buzon/`, y se anota aquí. Antes de abrir un issue, busca si ya existe uno igual (otro gestor pudo dejarlo).
- No cierres issues ni PR ajenos.
- Una APK es de depuración hasta que se compruebe su firma: copia la palabra que trae su nombre (debug, prueba, sin firmar).
- Ningún registro, patente o titularidad se da por hecho sin el documento oficial. Las cifras de mercado son simulaciones.
- Nunca subas llaves, tokens, datos personales ni el correo del autor. Nunca fuerces un push.
- Lo que no compruebes se escribe «no verificado».
- Español de Colombia y corto. Cada afirmación lleva su enlace.

## Varios gestores a la vez
Antes de hacer push, `git fetch origin` y une las ramas `claude/*` abiertas de Todo que tengan trabajo del gestor (`git merge`, nunca rebase ni force). En los conflictos de los documentos, quédate con la unión de las dos versiones; la tabla generada se resuelve con `node tools/construir.mjs`.
