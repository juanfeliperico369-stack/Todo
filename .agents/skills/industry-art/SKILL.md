---
name: industry-art
description: Contexto y forma de trabajo de INDUSTRY ART (simulador de estudio creativo 1700-2300 de OneZero · Infinite Tree; repositorio juanfeliperico369-stack/UnoCero). Úsala si te piden retomar, revisar o enlazar Industry Art desde otro repositorio.
---
# INDUSTRY ART (vive en el repositorio UnoCero)

- Rama de trabajo: `claude/determined-sagan-6nvnny`. Web: https://juanfeliperico369-stack.github.io/UnoCero/ (Original) y `/UnoCero/estudio/` (Estudio).
- Lee allí `docs/PLAN-POR-FASES.md` (qué sigue, con estados) y `docs/RELEVO.md` (cómo está hecho). La skill completa está en `UnoCero/.claude/skills/industry-art/`.
- Armar: `tools/armar.sh`. Prueba rápida: `node tools/run.js '...'`. Android: `tools/android.sh` (las llaves nunca van al repositorio).
- Reglas del autor: versiones completas y profesionales; diseño original (inspiración, nunca copia); divertido, intuitivo y profundo; trabajo quirúrgico, pruebas largas solo cuando el autor las pida; al terminar, marca estados en el plan y actualiza el relevo.

## Instalarla en cada IA
- Claude Code: copia esta carpeta a `.claude/skills/industry-art/` (ya está en este repositorio).
- Codex, Antigravity, Gemini CLI y Cursor: `.agents/skills/industry-art/` (ya está), o `node motor-city/motor.mjs skills --integrar --agente <agente>` donde exista el motor.
- Otras IAs: pega este archivo al inicio de la conversación.

## Detalle técnico (de otra sesión de UnoCero, 21‑dic; si choca con el repositorio, manda el repositorio)


1. Lee `industry-art/docs/PLAN.md` (pedidos con estado), `industry-art/docs/RELEVO.md` y `industry-art/docs/BIBLIA.md`.
2. El juego es un solo HTML (`industry-art/index.html`) que se **arma**; no se edita a mano:
   `git show origin/ccr-7913d667-v3va8u:industry-art/index.html > base.html && python3 industry-art/build/pulido_1_0.py base.html industry-art/index.html industry-art/web`
3. Código nuevo: un archivo en `industry-art/build/` (o `build/oficina/`) que `pulido_1_0.py` inserta. Ojo con nombres globales que ya existen en el motor (pasó con `VC`): si el armado falla al capturar diccionarios, abre `index.html.etapaA.html` y mira el error de la página.
4. Verifica con `node --check` y la conexión de nombres entre archivos. Pruebas largas solo si el autor las pide; rápidas: `node industry-art/build/pruebas/tofi.js $PWD/industry-art/index.html`.
5. Ediciones: Original (`com.onezero.industryart`) y Estudio (`com.industryart.estudio`, `window.IA_ED="estudio"`), cada una con su llave (fuera del repositorio). Android: `industry-art/android/armar.sh`.
6. Reglas: un solo HTML sin red, CSP, español de Colombia para todo público, no romper el guardado (`S` como JSON, `VER = 40`), nunca subir llaves.
7. Tres propósitos: versión profesional y completa; diseño propio (inspiración, nunca copia); divertido, intuitivo y profundo.
8. Al cerrar: `PLAN.md` con estados, el relevo al día y huellas en `DERECHOS_DE_AUTOR.md`.
