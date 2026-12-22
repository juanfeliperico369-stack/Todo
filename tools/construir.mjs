// Construye el portafolio desde data/portafolio.json:
//   - index.html (la página pública, un solo archivo sin internet ni librerías);
//   - la tabla de docs/PORTAFOLIO.md, entre las marcas <!-- inventario --> y <!-- /inventario -->;
//   - Todo-portafolio.zip (README, docs y data).
// Uso: node tools/construir.mjs
import { readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const GH = 'https://github.com/juanfeliperico369-stack/';
const datos = JSON.parse(readFileSync(join(RAIZ, 'data/portafolio.json'), 'utf8'));
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const relevoUrl = (p) => p.relevo && (p.relevoUrl || `${GH}${p.repo}/blob/${p.repo === 'Trivia-H' ? 'HEAD' : 'main'}/${p.relevo[0]}`);

// ---------- docs/PORTAFOLIO.md ----------
const fila = (p) => {
  const webs = p.webs.length ? p.webs.map(([t, u]) => `[${t}](${u})`).join(' · ') : '—';
  const rel = p.release ? `[${p.release.tag}](${p.release.url}) · ${p.release.fecha} · ${p.release.firma}` : 'Sin GitHub Release';
  const relevo = p.relevo ? `[${p.relevo[0].replace(/^(?:[\w-]+\/)+/, '')}](${relevoUrl(p)}) (${p.relevo[1]})` : 'No tiene';
  return `| **${p.nombre}** · [repo](${GH}${p.repo}) | ${p.version} | ${webs} | ${rel} | ${relevo} | ${p.estado} |`;
};
const tabla = [
  '<!-- inventario -->',
  `> Generada por \`node tools/construir.mjs\` desde [\`data/portafolio.json\`](../data/portafolio.json). Corte: ${datos.corte}. Lo vivo (PR, issues y web) está en [\`VERIFICACION.md\`](VERIFICACION.md).`,
  '',
  '| Proyecto | Versión | Web | Última release | Relevo vigente | Estado |',
  '|---|---|---|---|---|---|',
  ...datos.proyectos.map(fila),
  '<!-- /inventario -->',
].join('\n');
const rutaPort = join(RAIZ, 'docs/PORTAFOLIO.md');
let port = readFileSync(rutaPort, 'utf8');
port = /<!-- inventario -->[\s\S]*<!-- \/inventario -->/.test(port)
  ? port.replace(/<!-- inventario -->[\s\S]*<!-- \/inventario -->/, tabla)
  : port + '\n' + tabla + '\n';
writeFileSync(rutaPort, port);

// ---------- index.html ----------
const familias = [...new Set(datos.proyectos.map((p) => p.familia))];
const tarjeta = (p, i) => `
<article class="p" data-fase="${esc(p.fase)}" style="--i:${i}">
  <header><span class="v">${esc(p.version)}</span><h3>${esc(p.nombre)}</h3></header>
  <p class="que">${esc(p.que)}</p>
  <p class="est">${esc(p.estado)}</p>
  <dl>
    <dt>Release</dt><dd>${p.release ? `<a href="${esc(p.release.url)}">${esc(p.release.tag)}</a> · ${esc(p.release.fecha)}<br><small>${esc(p.release.archivos)} · <b>${esc(p.release.firma)}</b></small>` : 'Sin GitHub Release'}</dd>
    <dt>Relevo</dt><dd>${p.relevo ? `<a href="${esc(relevoUrl(p))}">${esc(p.relevo[0].replace(/^(?:[\w-]+\/)+/, ''))}</a> · ${esc(p.relevo[1])}` : 'No tiene'}</dd>
  </dl>
  <nav>${p.webs.map(([t, u]) => `<a class="b" href="${esc(u)}">${esc(t)}</a>`).join('')}<a class="b r" href="${GH}${esc(p.repo)}">Repositorio</a></nav>
</article>`;
const docs = [
  ['Plan vivo', 'docs/PLAN.md'], ['Inventario', 'docs/PORTAFOLIO.md'], ['Verificación', 'docs/VERIFICACION.md'],
  ['Registro', 'docs/REGISTRO.md'], ['Decisiones pendientes', 'docs/DECISIONES-PENDIENTES.md'], ['Prompts', 'docs/PROMPTS.md'],
  ['Skills para cualquier IA', 'docs/SKILLS-IA.md'], ['Encargo de cierre', 'docs/CIERRE-POR-SESION.md'],
  ['Derechos', 'docs/DERECHOS-Y-PATENTES.md'], ['Lanzamiento', 'docs/IDEAS-Y-LANZAMIENTO.md'], ['Proyección (simulada)', 'docs/PROYECCION.md'],
  ['Paquete .zip', 'Todo-portafolio.zip'],
];
const html = `<!DOCTYPE html>
<html lang="es-CO">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Todo · el portafolio de OneZero</title>
<meta name="description" content="El registro central de los proyectos de OneZero / Infinite Tree: versiones, entregas, relevos y decisiones.">
<style>
:root{--papel:#f3efe6;--tinta:#1d1b18;--gris:#6b655b;--linea:#d9d1c1;--verde:#2f7d4f;--ocre:#c8892b;--vino:#8e3b46;--azul:#2c5d8a}
*{box-sizing:border-box}
body{margin:0;background:var(--papel);color:var(--tinta);font:16px/1.5 ui-sans-serif,system-ui,"Segoe UI",Roboto,sans-serif}
a{color:var(--azul)}
.cab{padding:clamp(24px,6vw,64px) clamp(16px,5vw,56px) 24px;border-bottom:3px solid var(--tinta);display:grid;gap:12px}
.cab small{letter-spacing:.18em;text-transform:uppercase;color:var(--gris);font-weight:600}
.cab h1{margin:0;font:800 clamp(40px,9vw,96px)/.9 ui-serif,Georgia,serif;letter-spacing:-.03em}
.cab p{margin:0;max-width:62ch;color:var(--gris)}
.docs{display:flex;flex-wrap:wrap;gap:8px;padding:16px clamp(16px,5vw,56px);border-bottom:1px solid var(--linea)}
.docs a{padding:8px 12px;min-height:44px;display:inline-flex;align-items:center;border:1px solid var(--tinta);border-radius:999px;text-decoration:none;color:var(--tinta);font-weight:600;font-size:14px}
.docs a:hover{background:var(--tinta);color:var(--papel)}
main{padding:8px clamp(16px,5vw,56px) 48px}
h2{font:700 13px/1 ui-sans-serif,system-ui;letter-spacing:.2em;text-transform:uppercase;margin:36px 0 14px;display:flex;align-items:center;gap:12px}
h2::after{content:"";flex:1;height:1px;background:var(--tinta)}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}
.p{background:#fffdf8;border:1px solid var(--linea);border-left:6px solid var(--verde);border-radius:4px;padding:16px;display:flex;flex-direction:column;gap:8px;animation:entra .4s both;animation-delay:calc(var(--i)*40ms)}
.p[data-fase^="Preproducción"]{border-left-color:var(--ocre)}
.p[data-fase^="Por definir"],.p[data-fase*="cerrado"]{border-left-color:var(--gris)}
.p[data-fase*="desactualizado"]{border-left-color:var(--vino)}
.p header{display:flex;flex-direction:column;gap:2px}
.p h3{margin:0;font:700 22px/1.15 ui-serif,Georgia,serif}
.v{font:600 12px/1 ui-monospace,Menlo,monospace;color:var(--gris)}
.que{margin:0;color:var(--gris);font-size:14px}
.est{margin:0;font-size:14px}
dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:4px 10px;font-size:13px}
dt{font-weight:700;color:var(--gris)}dd{margin:0}
small{color:var(--gris)}
nav{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:6px}
.b{min-height:44px;display:inline-flex;align-items:center;padding:0 14px;background:var(--tinta);color:var(--papel);text-decoration:none;border-radius:4px;font-weight:600;font-size:14px}
.b.r{background:transparent;color:var(--tinta);border:1px solid var(--tinta)}
.ley{display:flex;flex-wrap:wrap;gap:14px;font-size:13px;color:var(--gris);margin-top:16px}
.ley i{display:inline-block;width:12px;height:12px;border-radius:2px;margin-right:6px;vertical-align:-1px}
footer{padding:24px clamp(16px,5vw,56px);border-top:1px solid var(--linea);font-size:13px;color:var(--gris)}
@keyframes entra{from{opacity:0;transform:translateY(6px)}}
@media (prefers-reduced-motion:reduce){.p{animation:none}}
@media (prefers-color-scheme:dark){:root{--papel:#171614;--tinta:#efe9dc;--gris:#a59d8f;--linea:#3a3630;--azul:#8fb8e0}.p{background:#201e1b}}
</style>
</head>
<body>
<header class="cab">
  <small>OneZero · Infinite Tree · corte ${esc(datos.corte)}</small>
  <h1>Todo</h1>
  <p>El registro central de los proyectos: qué existe y en qué versión está, qué se entregó, qué falta y qué decisiones esperan al autor. Cada juego vive en su propio repositorio, y aquí solo se enlaza.</p>
  <div class="ley"><span><i style="background:var(--verde)"></i>En desarrollo</span><span><i style="background:var(--vino)"></i>Relevo desactualizado</span><span><i style="background:var(--ocre)"></i>Preproducción</span><span><i style="background:var(--gris)"></i>Por definir o cerrado</span></div>
</header>
<div class="docs">${docs.map(([t, u]) => `<a href="${u}">${t}</a>`).join('')}</div>
<main>
${familias.map((f) => `<h2>${esc(f)}</h2><section class="g">${datos.proyectos.filter((p) => p.familia === f).map(tarjeta).join('')}</section>`).join('\n')}
</main>
<footer>Una APK es de depuración hasta que alguien compruebe su firma. Ningún registro, patente o titularidad se da por hecho sin el documento oficial. Las cifras de mercado son simulaciones. Generado con <code>node tools/construir.mjs</code>.</footer>
</body>
</html>
`;
writeFileSync(join(RAIZ, 'index.html'), html);

// ---------- Todo-portafolio.zip ----------
const zip = join(RAIZ, 'Todo-portafolio.zip');
if (existsSync(zip)) rmSync(zip);
execFileSync('zip', ['-qrX', zip, 'README.md', 'docs', 'data'], { cwd: RAIZ });
console.log(`Listo: index.html, docs/PORTAFOLIO.md y Todo-portafolio.zip (${datos.proyectos.length} proyectos, corte ${datos.corte}).`);
