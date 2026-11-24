#!/usr/bin/env node
// Genera docs/matriz-trazabilidad.md cruzando la spec (criterios.mjs), el mapeo
// de tests (mapeo.mjs) y los resultados reales de las corridas.
//
// Con resultados nuevos:
//   node docs/trazabilidad/generar-matriz.mjs --jest-ci <json> --jest-utc3 <json> --playwright <json> [--run <id>]
// Sin argumentos usa la última foto guardada en docs/trazabilidad/resultados.json.
//
// Falla (exit 1) si un test del mapeo no existe en las corridas, si un test que
// corrió no está mapeado ni listado como "sin criterio", o si el mapeo nombra un
// criterio que la spec no tiene.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { criterios } from './criterios.mjs';
import { tests, externos, sinCriterio, notas, estadoPorRevision } from './mapeo.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const FOTO = resolve(aqui, 'resultados.json');
const SALIDA = resolve(aqui, '../matriz-trazabilidad.md');

// ------------------------------------------------------------------ entrada
function leerArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 2) args[argv[i].replace(/^--/, '')] = argv[i + 1];
  return args;
}

function leerJest(archivo) {
  const json = JSON.parse(readFileSync(archivo, 'utf8'));
  return json.testResults.flatMap((f) => f.assertionResults.map((a) => ({
    suite: 'api',
    archivo: f.name.split('/tests/').pop(),
    nombre: [...a.ancestorTitles, a.title].join(' › '),
    resultado: a.status,
  })));
}

function leerPlaywright(archivo) {
  const json = JSON.parse(readFileSync(archivo, 'utf8'));
  const salida = [];
  const recorrer = (suite, camino) => {
    for (const spec of suite.specs ?? []) {
      for (const t of spec.tests) {
        const resultado = { expected: 'passed', unexpected: 'failed' }[t.status] ?? t.status;
        salida.push({ suite: 'e2e', archivo: spec.file, nombre: [...camino, spec.title].join(' › '), resultado });
      }
    }
    for (const hija of suite.suites ?? []) recorrer(hija, [...camino, hija.title]);
  };
  for (const archivoSuite of json.suites) recorrer(archivoSuite, []);
  return salida;
}

function cargarResultados(args) {
  if (!args['jest-ci']) return { foto: JSON.parse(readFileSync(FOTO, 'utf8')), nueva: false };
  const utc3 = args['jest-utc3'] ? new Map(leerJest(args['jest-utc3']).map((t) => [clave(t), t.resultado])) : new Map();
  const run = args.run ? ` del run ${args.run}` : '';
  const foto = {
    fecha: new Date().toISOString().slice(0, 10),
    fuentes: {
      api: `Jest con TZ=UTC, la zona de los runners de GitHub Actions${run ? `; mismos resultados que el job Tests${run}` : ''}.`,
      apiUtc3: args['jest-utc3'] ? 'Jest con TZ=America/Montevideo (UTC-3).' : null,
      e2e: `Playwright: results.json${run ? ` del artefacto playwright-report${run}` : ''}.`,
    },
    resultados: [
      ...leerJest(args['jest-ci']).map((t) => ({ ...t, utc3: utc3.get(clave(t)) ?? null })),
      ...leerPlaywright(args.playwright),
    ],
  };
  return { foto, nueva: true };
}

const clave = (t) => `${t.suite} | ${t.archivo} | ${t.nombre}`;

// ------------------------------------------------------------------ validación
function validar(foto) {
  const errores = [];
  const idsCriterio = new Set(criterios.map((c) => c.id));
  const corridos = new Map(foto.resultados.map((t) => [clave(t), t]));
  const mapeados = new Set();
  const ROLES = ['verifica', 'parcial', 'fija', 'fija-parcial', 'fija-divergencia', 'it-failing', 'mal-escrito', 'no-discrimina'];

  for (const t of [...tests, ...sinCriterio]) {
    const k = clave(t);
    if (mapeados.has(k)) errores.push(`Mapeado dos veces: ${k}`);
    mapeados.add(k);
    if (!corridos.has(k)) errores.push(`No existe en las corridas: ${k}`);
  }
  for (const k of corridos.keys()) if (!mapeados.has(k)) errores.push(`Corrió pero no está mapeado: ${k}`);
  for (const t of [...tests, ...externos]) {
    for (const [id, rol] of Object.entries(t.cubre)) {
      if (!idsCriterio.has(id)) errores.push(`Criterio inexistente ${id} en: ${t.nombre}`);
      if (!ROLES.includes(rol)) errores.push(`Rol desconocido "${rol}" en: ${t.nombre}`);
    }
    for (const id of t.fallaPor ?? []) if (!t.cubre[id]) errores.push(`fallaPor ${id} no está en cubre: ${t.nombre}`);
  }
  for (const id of [...Object.keys(notas), ...Object.keys(estadoPorRevision)]) {
    if (!idsCriterio.has(id)) errores.push(`Nota para un criterio inexistente: ${id}`);
  }
  return errores;
}

// ------------------------------------------------------------------ evaluación
// Qué dice un test sobre un criterio, según su rol y su resultado.
function evidencia(test, id, rol, resultado) {
  const ajeno = resultado === 'failed' && test.fallaPor && !test.fallaPor.includes(id);
  switch (rol) {
    case 'verifica':
    case 'fija':
      return resultado === 'passed' ? 'cumple' : ajeno ? 'no-concluye' : 'falla';
    case 'parcial':
    case 'fija-parcial':
      return resultado === 'passed' ? 'parcial' : ajeno ? 'no-concluye' : 'falla';
    case 'fija-divergencia':
    case 'it-failing':
      return resultado === 'passed' ? 'falla' : 'revisar';
    default:
      return 'no-concluye';
  }
}

function evaluar(foto) {
  const porClave = new Map(foto.resultados.map((t) => [clave(t), t]));
  const porCriterio = new Map(criterios.map((c) => [c.id, []]));
  for (const t of tests) {
    const r = porClave.get(clave(t));
    for (const [id, rol] of Object.entries(t.cubre)) {
      porCriterio.get(id).push({ id, test: t, rol, resultado: r.resultado, utc3: r.utc3, ev: evidencia(t, id, rol, r.resultado) });
    }
  }
  for (const t of externos) {
    for (const [id, rol] of Object.entries(t.cubre)) {
      porCriterio.get(id).push({ id, test: t, rol, resultado: t.resultado, ev: evidencia(t, id, rol, t.resultado) });
    }
  }

  const filas = criterios.map((c) => {
    const items = porCriterio.get(c.id);
    const evs = items.map((i) => i.ev);
    const automatizado = items.some((i) => i.test.suite !== 'manual');
    let estado;
    if (estadoPorRevision[c.id]) estado = estadoPorRevision[c.id].estado;
    else if (evs.includes('falla')) estado = 'no-cumple';
    else if (evs.includes('cumple')) estado = 'cumple';
    else if (evs.includes('parcial')) estado = 'en-parte';
    else if (items.length) estado = 'sin-verificar';
    else estado = 'sin-test';
    return { ...c, items, automatizado, estado, nota: estadoPorRevision[c.id]?.nota ?? notas[c.id] };
  });

  // RNF Trazabilidad 1 se mide con la propia matriz.
  const historias = filas.filter((f) => f.historia);
  const conTest = historias.filter((f) => f.automatizado).length;
  const tra1 = filas.find((f) => f.id === 'RNF-TRA-1');
  tra1.estado = conTest === historias.length ? 'cumple' : 'no-cumple';
  tra1.nota = `${conTest} de ${historias.length} criterios de las historias tienen al menos un test automatizado.`;
  return filas;
}

// ------------------------------------------------------------------ salida
const ESTADOS = {
  'cumple': '✓ Cumple',
  'en-parte': '◐ En parte',
  'no-cumple': '✕ No cumple',
  'sin-verificar': '? Sin verificar',
  'sin-test': '— Sin test',
};
const corto = (archivo) => basename(archivo).replace(/\.(test|spec)\.ts$|\.k6\.js$|\.md$/, '');
const ultimo = (nombre) => nombre.split(' › ').pop();
const esc = (s) => s.replace(/\|/g, '\\|');

function lineaTest({ id, test, rol, resultado, utc3, ev }, veces = 1) {
  let simbolo = resultado === 'passed' ? '✓' : '✕';
  const extra = [];
  if (rol === 'parcial' || rol === 'fija-parcial') extra.push('parcial');
  if (rol.startsWith('fija')) extra.push('caracterización');
  if (rol === 'fija-divergencia') extra.push('fija un comportamiento que no cumple');
  if (rol === 'it-failing') { simbolo = resultado === 'passed' ? '✕' : '✓'; extra.push('it.failing: la suite lo da en verde'); }
  if (rol === 'mal-escrito') extra.push('test mal escrito');
  if (rol === 'no-discrimina') extra.push('no distingue el bug');
  if (ev === 'no-concluye' && test.fallaPor) extra.push(`falla por ${test.fallaPor.join(', ')}`);
  if (ev === 'revisar') extra.push('cambió: revisar el test');
  if (utc3 && utc3 !== resultado) extra.push(`en UTC-3: ${utc3 === 'passed' ? '✓' : '✕'}`);
  if (['contrato', 'carga', 'manual'].includes(test.suite)) extra.push(`no corre en el CI; fuente: ${test.fuente}`);
  const textoNota = test.notaPor?.[id] ?? test.nota;
  const nota = textoNota ? ` — ${textoNota}` : '';
  const nombre = veces > 1 ? `${veces} tests: ${test.grupo}` : ultimo(test.nombre);
  return `${simbolo} **${test.suite}** · ${corto(test.archivo)} · ${esc(nombre)}${extra.length ? ` _(${extra.join('; ')})_` : ''}${esc(nota)}`;
}

// Junta en una línea los tests parametrizados del mismo grupo con igual rol y resultado.
function lineasTests(items) {
  const lineas = [];
  const grupos = new Map();
  for (const item of items) {
    if (!item.test.grupo) { lineas.push({ item, veces: 1 }); continue; }
    const k = [item.test.grupo, item.rol, item.resultado, item.utc3 ?? ''].join('|');
    if (grupos.has(k)) grupos.get(k).veces += 1;
    else { const linea = { item, veces: 1 }; grupos.set(k, linea); lineas.push(linea); }
  }
  return lineas.map(({ item, veces }) => lineaTest(item, veces)).join('<br>');
}

function contar(filas) {
  const n = (e) => filas.filter((f) => f.estado === e).length;
  return [filas.length, filas.filter((f) => f.automatizado).length, n('cumple'), n('en-parte'), n('no-cumple'), n('sin-verificar'), n('sin-test')];
}

function render(foto, filas) {
  const out = [];
  const grupos = [...new Set(filas.map((f) => f.requerimiento))];
  const totalCorridos = foto.resultados.length;

  out.push('# Matriz de trazabilidad · TaskFlow', '');
  out.push(`Generada el ${foto.fecha} con \`node docs/trazabilidad/generar-matriz.mjs\`. No se edita a mano: se regenera desde el mapeo y los resultados.`, '');
  out.push('Se lee de izquierda a derecha: **requerimiento** (épica o requerimiento no funcional) → **user story** → **criterio de aceptación** → **tests** que lo cubren → **resultado** de cada test → **estado** del criterio.', '');
  out.push('**Fuentes de los resultados**', '');
  out.push(`- API: ${foto.fuentes.api}`);
  if (foto.fuentes.apiUtc3) out.push(`- API en UTC-3: ${foto.fuentes.apiUtc3} Cuando el resultado cambia, se indica en el test.`);
  out.push(`- E2E: ${foto.fuentes.e2e}`);
  out.push('- Contrato (Pact), carga (k6) y pruebas manuales: no corren en el pipeline; cada test indica su fuente.', '');
  out.push('**Estados**', '');
  out.push('- ✓ Cumple: al menos un test verifica el criterio completo y ninguno muestra que falle.');
  out.push('- ◐ En parte: los tests pasan, pero cubren solo una parte del criterio.');
  out.push('- ✕ No cumple: un test muestra que el sistema no cumple el criterio.');
  out.push('- ? Sin verificar: hay tests, pero ninguno es concluyente (mal escritos o que no distinguen el bug).');
  out.push('- — Sin test: ningún test cubre el criterio.', '');
  out.push('Los tests de caracterización fijan el comportamiento actual de `updateTask`. Cuando ese comportamiento no cumple la spec, el test está en verde pero el criterio queda como "No cumple".', '');

  out.push('## Resumen', '');
  out.push('| Requerimiento | Criterios | Con test automatizado | Cumple | En parte | No cumple | Sin verificar | Sin test |');
  out.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const g of grupos) out.push(`| ${g} | ${contar(filas.filter((f) => f.requerimiento === g)).join(' | ')} |`);
  out.push(`| **Historias (US)** | **${contar(filas.filter((f) => f.historia)).join('** | **')}** |`);
  out.push(`| **No funcionales** | **${contar(filas.filter((f) => !f.historia)).join('** | **')}** |`, '');

  for (const g of grupos) {
    out.push(`## ${g}`, '');
    const delGrupo = filas.filter((f) => f.requerimiento === g);
    for (const h of [...new Set(delGrupo.map((f) => f.historia ?? f.titulo))]) {
      const deLaHistoria = delGrupo.filter((f) => (f.historia ?? f.titulo) === h);
      if (deLaHistoria[0].historia) out.push(`### ${h} · ${deLaHistoria[0].titulo}`, '');
      out.push('| CA | Criterio | Estado | Tests y resultado |', '| --- | --- | --- | --- |');
      for (const f of deLaHistoria) {
        const ca = f.historia ? f.id.split(' ')[1] : f.id;
        const criterio = esc(f.texto) + (f.nota ? `<br>_Nota: ${esc(f.nota)}_` : '');
        const evidencia = f.items.length ? lineasTests(f.items) : '—';
        out.push(`| ${ca} | ${criterio} | ${ESTADOS[f.estado]} | ${evidencia} |`);
      }
      out.push('');
    }
  }

  out.push('## Tests sin criterio', '');
  out.push('Tests que corren en el pipeline pero no cubren ningún criterio de la spec.', '');
  out.push('| Test | Motivo |', '| --- | --- |');
  for (const t of sinCriterio) out.push(`| **${t.suite}** · ${corto(t.archivo)} · ${esc(ultimo(t.nombre))} | ${esc(t.motivo)} |`);
  out.push('');

  out.push('## Cómo se sabe que coincide con los tests reales', '');
  out.push(`- La matriz sale de las corridas: ${totalCorridos} tests (${foto.resultados.filter((t) => t.suite === 'api').length} de API y ${foto.resultados.filter((t) => t.suite === 'e2e').length} E2E), más ${externos.length} pruebas fuera del pipeline.`);
  out.push(`- El generador cruza cada test de las corridas con \`docs/trazabilidad/mapeo.mjs\` por archivo y nombre completo: ${tests.length} cubren algún criterio y ${sinCriterio.length} están listados sin criterio. Si un test del mapeo no existe, o si un test que corrió no está mapeado, el generador falla.`);
  out.push('- Cada criterio viene de `docs/trazabilidad/criterios.mjs`, extraído del texto de la spec; el generador rechaza criterios que no estén ahí.');
  out.push('- El mapeo se hizo leyendo cada test: el rol dice si verifica el criterio completo o una parte, y la nota explica lo que falta.');
  out.push('- `docs/trazabilidad/resultados.json` guarda la foto de los resultados que usa esta versión.', '');
  return out.join('\n');
}

// ------------------------------------------------------------------ main
const { foto, nueva } = cargarResultados(leerArgs(process.argv.slice(2)));
const errores = validar(foto);
if (errores.length) {
  console.error(`La matriz no coincide con los tests (${errores.length} problemas):`);
  for (const e of errores) console.error(`  - ${e}`);
  process.exit(1);
}
// La foto se guarda solo si los resultados nuevos coinciden con el mapeo.
if (nueva) writeFileSync(FOTO, JSON.stringify(foto, null, 2) + '\n');
const filas = evaluar(foto);
writeFileSync(SALIDA, render(foto, filas));
const [total, auto, cumple, parte, no, sinVer, sinTest] = contar(filas.filter((f) => f.historia));
console.log(`Matriz generada: ${SALIDA}`);
console.log(`Historias: ${total} criterios · ${auto} con test automatizado · ${cumple} cumplen · ${parte} en parte · ${no} no cumplen · ${sinVer} sin verificar · ${sinTest} sin test`);
