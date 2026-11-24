// Qué criterio de la spec cubre cada test. Lo usa generar-matriz.mjs.
//
// Cada test se identifica por su archivo y su nombre completo (describe › test),
// tal como lo reportan Jest y Playwright. Si un test cambia de nombre o deja de
// existir, el generador falla: así la matriz no puede quedar desactualizada.
//
// Rol de un test frente a un criterio:
//   verifica          afirma lo que pide el criterio.
//   parcial           afirma solo una parte del criterio (la nota dice cuál falta).
//   fija              test de caracterización: fija el comportamiento actual, que coincide con la spec.
//   fija-parcial      lo mismo, pero cubre solo una parte del criterio.
//   fija-divergencia  test de caracterización que fija un comportamiento que NO cumple la spec.
//   it-failing        afirma la spec con it.failing: en verde significa que el bug sigue.
//   mal-escrito       el test está mal escrito: su resultado no dice nada del criterio.
//   no-discrimina     pasa aunque el criterio no se cumpla (los datos no distinguen el bug).
//
// fallaPor: en un test que cubre varios criterios, indica cuál explica su falla.
// Para los demás criterios ese test en rojo no cuenta como evidencia.
// notaPor: nota que aplica a un solo criterio; nota aplica a todos.
// grupo: tests parametrizados que la matriz muestra en una sola línea.

const api = (archivo, nombre, cubre, extra = {}) => ({ suite: 'api', archivo, nombre, cubre, ...extra });
const e2e = (archivo, nombre, cubre, extra = {}) => ({ suite: 'e2e', archivo, nombre, cubre, ...extra });

const CR = 'cobertura-ramas.test.ts';
const CAR = 'caracterizacion-update-task.test.ts';
const H5 = 'hallazgos-taller-clase5.test.ts';
const IA = 'us16-ia.test.ts';

export const tests = [
  // ---------------------------------------------------------------- API: suite base
  api('auth.test.ts', 'Auth › registra un usuario nuevo', { 'US-01 CA5': 'parcial' },
    { nota: 'Solo verifica el 201, no el JWT.' }),
  api('auth.test.ts', 'Auth › inicia sesión con credenciales válidas', { 'US-02 CA1': 'parcial' },
    { nota: 'Solo verifica el 200.' }),
  api('auth.test.ts', 'Auth › rechaza el login con contraseña incorrecta', { 'US-02 CA2': 'verifica' }),
  api('projects.test.ts', 'Proyectos › crea un proyecto', { 'US-03 CA5': 'parcial' },
    { nota: 'Solo verifica el 201, no el id.' }),
  api('projects.test.ts', 'Proyectos › lista los proyectos del usuario', { 'US-04 CA1': 'parcial' },
    { nota: 'Un solo usuario con proyectos propios; no prueba proyectos donde es miembro.' }),
  api('projects.test.ts', 'Proyectos › rechaza crear un proyecto sin autenticación', { 'US-03 CA6': 'verifica' }),
  api('tasks.test.ts', 'Tareas › crea una tarea en un proyecto', { 'US-05 CA6': 'parcial', 'US-05 CA3': 'parcial' },
    { notaPor: { 'US-05 CA6': 'Verifica el 201, no el id.', 'US-05 CA3': 'No prueba una solicitud que pida otro estado.' } }),
  api('tasks.test.ts', 'Tareas › avanza una tarea de TODO a IN_PROGRESS', { 'US-06 CA1': 'parcial', 'US-06 CA5': 'parcial' },
    { nota: 'Una sola transición, hecha por el asignado.' }),
  api('tasks.test.ts', 'Tareas › filtra las tareas por estado', { 'US-07 CA1': 'no-discrimina' },
    { nota: 'Las dos tareas están en TODO: pasaría aunque el filtro no funcionara.' }),
  api('comments.test.ts', 'Comentarios › agrega un comentario a una tarea', { 'US-08 CA1': 'parcial' },
    { nota: 'Un comentario válido; no prueba los límites.' }),

  // ---------------------------------------------------------------- API: cobertura de ramas
  api(CR, 'Proyectos — caminos infelices › crear con nombre demasiado largo (>100) devuelve 400', { 'US-03 CA1': 'parcial' },
    { nota: 'Solo el límite superior.' }),
  api(CR, 'Proyectos — caminos infelices › crear dos proyectos con el mismo nombre devuelve 409', { 'US-03 CA4': 'verifica' }),
  api(CR, 'Proyectos — caminos infelices › editar un proyecto inexistente devuelve 404', { 'US-09 CA7': 'verifica' }),
  api(CR, 'Proyectos — caminos infelices › editar con nombre demasiado corto (<3) devuelve 400', { 'US-09 CA2': 'parcial' },
    { nota: 'Solo el límite inferior.' }),
  api(CR, 'Proyectos — caminos infelices › un miembro no owner no puede editar el proyecto (403)', { 'US-09 CA1': 'verifica' }),
  api(CR, 'Proyectos — caminos infelices › editar un proyecto ajeno (sin ser miembro) devuelve 404', { 'US-09 CA7': 'verifica' }),
  api(CR, 'Proyectos — caminos infelices › eliminar un proyecto propio devuelve 204', { 'US-10 CA6': 'verifica' }),
  api(CR, 'Proyectos — caminos infelices › eliminar un proyecto inexistente devuelve 404', { 'US-10 CA7': 'verifica' }),
  api(CR, 'Proyectos — caminos infelices › un miembro no owner no puede eliminar el proyecto (403)', { 'US-10 CA1': 'verifica' }),
  api(CR, 'Proyectos — gestión de miembros › solo el owner puede agregar miembros (403)', { 'US-11 CA1': 'parcial' },
    { nota: 'Prueba agregar, no quitar.' }),
  api(CR, 'Proyectos — gestión de miembros › agregar un email que no existe devuelve 404', { 'US-11 CA2': 'verifica' }),
  api(CR, 'Proyectos — gestión de miembros › agregar dos veces el mismo miembro devuelve 409', { 'US-11 CA3': 'verifica' }),
  api(CR, 'Proyectos — gestión de miembros › el owner no puede quitarse a sí mismo (400)', { 'US-11 CA4': 'verifica' }),
  api(CR, 'Membresía — middleware de acceso › listar tareas de un proyecto ajeno devuelve 403', { 'RNF-SEG-2': 'parcial' },
    { nota: 'Un solo endpoint.' }),
  api(CR, 'Tareas — validaciones y transiciones › crear tarea con prioridad inválida devuelve 400', { 'US-05 CA2': 'verifica' }),
  api(CR, 'Tareas — validaciones y transiciones › crear tarea con título demasiado corto (<3) devuelve 400', { 'US-05 CA1': 'parcial' },
    { nota: 'Solo el límite inferior.' }),
  api(CR, 'Tareas — validaciones y transiciones › asignar a alguien que no es miembro del proyecto devuelve 400', { 'US-14 CA1': 'verifica', 'US-05 CA4': 'parcial' },
    { nota: 'Al crear la tarea.', notaPor: { 'US-05 CA4': 'Al crear la tarea; solo prueba el caso inválido.' } }),
  api(CR, 'Tareas — validaciones y transiciones › transición inválida DONE→TODO devuelve 422', { 'US-06 CA3': 'verifica', 'US-06 CA4': 'verifica' }),
  api(CR, 'Tareas — validaciones y transiciones › transición inválida TODO→DONE devuelve 422 (spec US-06 CA#2)', { 'US-06 CA2': 'it-failing' }),
  api(CR, 'Tareas — validaciones y transiciones › un no-asignado sin ser admin no puede cambiar el estado (403)', { 'US-06 CA5': 'verifica' }),
  api(CR, 'Tareas — validaciones y transiciones › eliminar una tarea inexistente devuelve 404', { 'US-13 CA4': 'verifica' }),
  api(CR, 'Autenticación — caminos infelices › registrar un email ya existente devuelve 409', { 'US-01 CA4': 'verifica' }),
  api(CR, 'Autenticación — caminos infelices › registrar con email inválido devuelve 400', { 'US-01 CA1': 'verifica', 'US-01 CA6': 'parcial' },
    { notaPor: { 'US-01 CA6': 'Verifica el código de error, no que el mensaje sea descriptivo.' } }),
  api(CR, 'Autenticación — caminos infelices › login con contraseña incorrecta devuelve 401', { 'US-02 CA2': 'verifica' }),
  api(CR, 'Autenticación — caminos infelices › login de un email inexistente devuelve 401', { 'US-02 CA2': 'verifica', 'US-02 CA3': 'parcial' },
    { notaPor: { 'US-02 CA3': 'Compara el código de error, no el mensaje.' } }),
  api(CR, 'Autenticación — caminos infelices › login exitoso devuelve 200 y un token', { 'US-02 CA1': 'parcial' },
    { nota: 'No verifica la expiración de 24 horas.' }),
  api(CR, 'Autenticación — caminos infelices › forgot-password de un email inexistente devuelve 200 (spec US-17 CA#2)', { 'US-17 CA2': 'it-failing', 'RNF-SEG-3': 'it-failing' },
    { nota: 'Hoy responde 404, que revela que la cuenta no existe.' }),
  api(CR, 'Autenticación — caminos infelices › forgot-password de un email registrado devuelve 200 con token', { 'US-17 CA1': 'verifica', 'US-17 CA3': 'parcial' },
    { notaPor: { 'US-17 CA3': 'Verifica que se genera un token, no que sea de un solo uso.' } }),
  api(CR, 'Autenticación — caminos infelices › reset-password con token inválido devuelve 400', { 'US-17 CA5': 'parcial' },
    { nota: 'Solo un token inexistente; no vencido ni usado.' }),
  api(CR, 'Comentarios — caminos infelices › comentar con cuerpo vacío devuelve 400', { 'US-08 CA1': 'parcial', 'US-08 CA2': 'verifica' },
    { notaPor: { 'US-08 CA1': 'Solo el límite inferior.' } }),
  api(CR, 'Comentarios — caminos infelices › no se puede eliminar el comentario de otro usuario (403)', { 'US-08 CA6': 'parcial' },
    { nota: 'No prueba que el autor pueda eliminar el suyo.' }),
  api(CR, 'Filtros y búsqueda de tareas (tasks.repository) › filtra tareas por status (rama status de buildFilters)', { 'US-07 CA1': 'verifica', 'US-07 CA8': 'verifica' }),
  api(CR, 'Filtros y búsqueda de tareas (tasks.repository) › filtra tareas por priority (rama priority de buildFilters)', { 'US-07 CA3': 'verifica', 'US-07 CA8': 'verifica' }),
  api(CR, 'Filtros y búsqueda de tareas (tasks.repository) › filtra tareas por assignedTo (rama assigneeId de buildFilters)', { 'US-07 CA2': 'verifica', 'US-07 CA8': 'verifica' }),
  api(CR, 'Filtros y búsqueda de tareas (tasks.repository) › busca tareas por texto en el título (rama search de findTasks/countTasks)', { 'US-07 CA4': 'parcial', 'US-07 CA8': 'verifica' },
    { nota: 'Busca con las mismas mayúsculas del título y no busca en la descripción.' }),
  api(CR, 'Filtros y búsqueda de tareas (tasks.repository) › sin filtros devuelve todas las tareas del proyecto', { 'US-07 CA8': 'verifica' }),

  // ---------------------------------------------------------------- API: hallazgos de la Clase 5
  api(H5, 'Hallazgo 1 — US-07 CA#5: los filtros deben combinarse simultáneamente › caso insuficiente: con todas las tareas en TODO el bug queda oculto', { 'US-07 CA5': 'no-discrimina' },
    { nota: 'Está a propósito: muestra que con estos datos el bug no se ve.' }),
  api(H5, 'Hallazgo 1 — US-07 CA#5: los filtros deben combinarse simultáneamente › combina estado y prioridad sin traer tareas de otro estado', { 'US-07 CA5': 'verifica' }),
  api(H5, 'Hallazgo 2 — US-07 CA#4: la búsqueda no distingue mayúsculas/minúsculas › GET ...?search=login encuentra la tarea "Implementar Login"', { 'US-07 CA4': 'verifica' }),
  api(H5, 'Hallazgo 2 — US-07 CA#4: la búsqueda no distingue mayúsculas/minúsculas › control: la búsqueda respetando mayúsculas encuentra la tarea', { 'US-07 CA4': 'parcial' },
    { nota: 'Control: busca con las mismas mayúsculas.' }),
  api(H5, 'Hallazgo 3 — US-08 CA#4: los comentarios se devuelven del más antiguo al más reciente › GET /tasks/:id/comments devuelve orden cronológico ascendente', { 'US-08 CA4': 'verifica' }),
  api(H5, 'Hallazgo 4 — US-01 CA#3: valores límite de la contraseña (mínimo 8) › rechaza una contraseña de 7 caracteres (último valor inválido)', { 'US-01 CA3': 'verifica' }),
  api(H5, 'Hallazgo 4 — US-01 CA#3: valores límite de la contraseña (mínimo 8) › control: acepta una contraseña de 8 caracteres (primer valor válido)', { 'US-01 CA3': 'parcial' },
    { nota: 'Control del primer valor válido.' }),
  api(H5, 'Hallazgo 4 — US-01 CA#3: valores límite de la contraseña (mínimo 8) › control: acepta una contraseña de 9 caracteres', { 'US-01 CA3': 'parcial' },
    { nota: 'Control.' }),

  // ---------------------------------------------------------------- API: US-16 generados con IA (Ejercicio 2a)
  api(IA, 'US-16: fecha de vencimiento de tarea › CA1: la fecha de vencimiento es un día calendario, sin hora', { 'US-16 CA1': 'verifica' }),
  api(IA, 'US-16: fecha de vencimiento de tarea › CA2: se envía y se devuelve en formato ISO 8601 de fecha (escenario: asignar una fecha)', { 'US-16 CA2': 'verifica' },
    { nota: 'En UTC-3 falla por #7.' }),
  api(IA, 'US-16: fecha de vencimiento de tarea › CA3: la fecha devuelta es la misma que se cargó, sin importar la zona horaria del cliente ni la del servidor', { 'US-16 CA3': 'mal-escrito' },
    { nota: 'Cambia process.env.TZ dentro de Jest, que no cambia la zona del proceso.' }),
  api(IA, 'US-16: fecha de vencimiento de tarea › CA4: la fecha de vencimiento es opcional; una tarea puede no tener vencimiento', { 'US-16 CA4': 'verifica' }),
  api(IA, 'US-16: fecha de vencimiento de tarea › CA5: se puede quitar la fecha de vencimiento enviando el campo en nulo', { 'US-16 CA5': 'verifica' },
    { nota: 'En UTC-3 falla por #7, antes de quitar la fecha.' }),
  api(IA, 'US-16: fecha de vencimiento de tarea › CA6: una fecha con formato inválido devuelve HTTP 400 (escenario: 15/09/2026)', { 'US-16 CA6': 'mal-escrito', 'US-16 CA1': 'verifica' },
    { fallaPor: ['US-16 CA1'], notaPor: {
      'US-16 CA6': 'Lee res.body.code en lugar de res.body.error.code.',
      'US-16 CA1': 'Muestra que 2026-02-30 se acepta con 200.',
    } }),
  api(IA, 'US-16: fecha de vencimiento de tarea › CA7: se admite cargar una fecha pasada y el sistema no la rechaza', { 'US-16 CA7': 'parcial' },
    { nota: 'No puede verificar que la tarea "se considera vencida". En UTC-3 falla por #7.' }),
  api(IA, 'US-16: fecha de vencimiento de tarea › CA8: solo los miembros del proyecto pueden modificar la fecha de vencimiento (403)', { 'US-16 CA8': 'verifica', 'US-12 CA5': 'verifica', 'RNF-SEG-2': 'verifica' },
    { nota: 'Un usuario que nunca fue miembro recibe 200 (amplía #4). En UTC-3 se corta antes por #7.' }),

  // ---------------------------------------------------------------- E2E (Playwright)
  e2e('us-12.spec.ts', 'US-12 — Editar tarea › feliz: un miembro edita título, descripción y prioridad [CA1,3]', { 'US-12 CA1': 'verifica', 'US-12 CA3': 'parcial' },
    { notaPor: { 'US-12 CA3': 'Solo un valor válido.' } }),
  ...['0', '2', '201'].map((n) =>
    e2e('us-12.spec.ts', `US-12 — Editar tarea › error: rechaza título de ${n} caracteres [CA2]`, { 'US-12 CA2': 'verifica' })),
  ...['3', '200'].map((n) =>
    e2e('us-12.spec.ts', `US-12 — Editar tarea › borde: acepta título de ${n} caracteres [CA2]`, { 'US-12 CA2': 'verifica' })),
  e2e('us-12.spec.ts', 'US-12 — Editar tarea › error: un miembro quitado no puede editar desde una pantalla abierta [CA5]', { 'US-12 CA5': 'verifica', 'US-11 CA7': 'verifica', 'RNF-SEG-2': 'verifica' },
    { nota: '#4.' }),
  e2e('us-14.spec.ts', 'US-14 — Asignar tarea a un miembro › feliz: un miembro no owner reasigna a otro miembro sin cambiar estado [CA2,4,5]', { 'US-14 CA2': 'verifica', 'US-14 CA4': 'verifica', 'US-14 CA5': 'verifica' }),
  e2e('us-14.spec.ts', 'US-14 — Asignar tarea a un miembro › error: rechaza asignar a un usuario que dejó de ser miembro [CA1]', { 'US-14 CA1': 'verifica' }),
  e2e('us-14.spec.ts', 'US-14 — Asignar tarea a un miembro › borde: desasigna enviando null y conserva el estado [CA3,5]', { 'US-14 CA3': 'verifica', 'US-14 CA5': 'verifica' }),
  e2e('us-15.spec.ts', 'US-15 — Etiquetar tareas › feliz: agrega y quita una etiqueta [CA4,6]', { 'US-15 CA4': 'parcial' },
    { nota: 'El nombre dice CA6, pero quita una etiqueta que la tarea tiene (204): no prueba el 404 de CA6.' }),
  ...['""', '" "', '"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"'].map((n) =>
    e2e('us-15.spec.ts', `US-15 — Etiquetar tareas › error: rechaza etiqueta ${n} [CA4]`, { 'US-15 CA4': 'verifica' })),
  ...['1', '30'].map((n) =>
    e2e('us-15.spec.ts', `US-15 — Etiquetar tareas › borde: acepta etiqueta de ${n} caracteres [CA4]`, { 'US-15 CA4': 'verifica' })),
  e2e('us-15.spec.ts', 'US-15 — Etiquetar tareas › borde: admite diez etiquetas y rechaza la undécima [CA5]', { 'US-15 CA5': 'verifica' }),
  e2e('us-15.spec.ts', 'US-15 — Etiquetar tareas › feliz: normaliza espacios y mayúsculas [CA1]', { 'US-15 CA1': 'verifica' },
    { nota: '#5.' }),
  e2e('us-15.spec.ts', 'US-15 — Etiquetar tareas › borde: repetir bug devuelve 200 sin duplicar bug [CA2,3]', { 'US-15 CA3': 'verifica' },
    { nota: 'Repite la misma etiqueta en minúsculas: no ejercita CA2 aunque el nombre lo diga. #6.' }),
  e2e('us-15.spec.ts', 'US-15 — Etiquetar tareas › borde: repetir BUG devuelve 200 sin duplicar bug [CA2,3]', { 'US-15 CA2': 'verifica', 'US-15 CA3': 'verifica' },
    { nota: '#5 y #6.' }),
  e2e('us-16.spec.ts', 'US-16 — Fecha de vencimiento › feliz: guarda el mismo día calendario en UTC-3 [CA1,2,3]', { 'US-16 CA1': 'verifica', 'US-16 CA2': 'verifica', 'US-16 CA3': 'verifica' },
    { fallaPor: ['US-16 CA3'], nota: '#7: vuelve un día menos.' }),
  e2e('us-16.spec.ts', 'US-16 — Fecha de vencimiento › error: rechaza formato DD/MM/YYYY [CA6]', { 'US-16 CA6': 'verifica' }),
  e2e('us-16.spec.ts', 'US-16 — Fecha de vencimiento › borde: permite quitar el vencimiento enviando null [CA4,5]', { 'US-16 CA4': 'verifica', 'US-16 CA5': 'verifica' }),
  e2e('us-16.spec.ts', 'US-16 — Fecha de vencimiento › borde: acepta una fecha pasada y conserva el día [CA3,7]', { 'US-16 CA3': 'verifica', 'US-16 CA7': 'parcial' },
    { fallaPor: ['US-16 CA3'], nota: '#7: vuelve un día menos.', notaPor: { 'US-16 CA7': 'No puede verificar que la tarea "se considera vencida".' } }),
];

// Tests de caracterización de updateTask: fijan el comportamiento actual de PATCH /tasks/:id.
const ROLES = ['assignee', 'owner', 'admin'];
const VALIDAS = [['TODO', 'IN_PROGRESS'], ['IN_PROGRESS', 'DONE'], ['IN_PROGRESS', 'TODO']];
const BLOQUEADAS = [['DONE', 'TODO'], ['DONE', 'IN_PROGRESS']];
for (const rol of ROLES) {
  for (const [a, b] of VALIDAS) {
    tests.push(api(CAR, `Caracterización de updateTask: transiciones válidas por rol › ${rol}: ${a} → ${b} devuelve 200 y queda en el historial con su autor`,
      { 'US-06 CA1': 'fija', 'US-06 CA5': 'fija', 'US-06 CA7': 'fija-parcial' },
      { grupo: 'transiciones válidas, 3 roles × 3 transiciones', notaPor: { 'US-06 CA7': 'Verifica el autor, no el timestamp.' } }));
  }
}
for (const rol of ROLES) {
  for (const [a, b] of BLOQUEADAS) {
    tests.push(api(CAR, `Caracterización de updateTask: transiciones bloqueadas por rol › ${rol}: ${a} → ${b} devuelve 422 y no agrega historial`,
      { 'US-06 CA3': 'fija', 'US-06 CA4': 'fija' }, { grupo: 'transiciones desde DONE, 3 roles × 2 transiciones' }));
  }
  tests.push(api(CAR, `Caracterización de updateTask: transiciones bloqueadas por rol › ${rol}: TODO → DONE hoy se acepta con 200`,
    { 'US-06 CA2': 'fija-divergencia' }, { grupo: 'TODO → DONE se acepta con 200, con los 3 roles' }));
}
tests.push(
  api(CAR, 'Caracterización de updateTask: quién no puede cambiar el estado › un miembro que no es el asignado recibe 403 y el estado no cambia', { 'US-06 CA5': 'fija' }),
  api(CAR, 'Caracterización de updateTask: quién no puede cambiar el estado › un usuario ajeno al proyecto recibe 403', { 'US-06 CA6': 'fija-parcial' },
    { nota: 'Alguien que nunca fue miembro; el exmiembro asignado está en el test siguiente.' }),
  api(CAR, 'Caracterización de updateTask: quién no puede cambiar el estado › un exmiembro que sigue asignado hoy puede cambiar el estado (200)', { 'US-06 CA6': 'fija-divergencia', 'US-11 CA7': 'fija-divergencia', 'RNF-SEG-2': 'fija-divergencia' }),
  api(CAR, 'Caracterización de updateTask: orden de las reglas › el permiso se evalúa sobre el asignado original, no sobre el que llega en la misma solicitud', { 'US-06 CA5': 'fija' }),
  api(CAR, 'Caracterización de updateTask: orden de las reglas › el asignado puede reasignar y cambiar el estado en la misma solicitud', { 'US-06 CA5': 'fija', 'US-14 CA2': 'fija' }),
  api(CAR, 'Caracterización de updateTask: orden de las reglas › la validación de campos va antes que el permiso: 400 aunque quien envía no pueda cambiar el estado', { 'US-12 CA2': 'fija-parcial' },
    { nota: 'Un título de 2 caracteres.' }),
  api(CAR, 'Caracterización de updateTask: orden de las reglas › una transición rechazada no guarda los demás campos de la solicitud', { 'US-12 CA4': 'fija' }),
  api(CAR, 'Caracterización de updateTask: orden de las reglas › pedir el mismo estado no cuenta como cambio: 200, sin historial y sin chequear permiso', { 'US-06 CA7': 'fija-parcial' }),
  api(CAR, 'Caracterización de updateTask: orden de las reglas › una solicitud sin cambios devuelve la tarea sin tocar updatedAt', { 'US-12 CA6': 'fija-parcial' }),
  api(CAR, 'Caracterización de updateTask: orden de las reglas › editar título y prioridad sin estado no agrega historial', { 'US-12 CA1': 'fija', 'US-12 CA6': 'fija-parcial' },
    { notaPor: { 'US-12 CA6': 'Verifica que el estado se conserva.' } }),
);

// Tests que existen pero no corren en el pipeline. Su resultado es el de la fuente indicada.
export const externos = [
  { suite: 'contrato', archivo: 'client/contract/taskflow-web.consumer.test.ts', nombre: 'login devuelve un token y un user con la forma esperada',
    resultado: 'passed', fuente: '`npm run test:contract`, corrida local del 24/11/2026', cubre: { 'US-02 CA1': 'parcial' }, nota: 'Verifica la forma de la respuesta.' },
  { suite: 'contrato', archivo: 'client/contract/taskflow-web.consumer.test.ts', nombre: 'el listado de comentarios de una tarea tiene la forma esperada',
    resultado: 'passed', fuente: '`npm run test:contract`, corrida local del 24/11/2026', cubre: { 'US-08 CA3': 'parcial' }, nota: 'Verifica que cada comentario traiga authorId y createdAt.' },
  { suite: 'contrato', archivo: 'server/tests/contract/provider.pact.test.ts', nombre: 'verifica todas las interacciones del pact',
    resultado: 'passed', fuente: '`npm run test:contract`, corrida local del 24/11/2026', cubre: { 'US-02 CA1': 'parcial', 'US-08 CA3': 'parcial' } },
  { suite: 'carga', archivo: 'performance/scenarios/api-load.k6.js', nombre: 'umbral p(95)<500 con el seed grande (5.000 tareas, 20.000 comentarios, 20 VUs)',
    resultado: 'failed', fuente: '`performance/results/seed-grande.txt`, 10/11/2026', cubre: { 'RNF-REN-2': 'verifica' }, nota: 'p95 = 33 s (#10).' },
  { suite: 'manual', archivo: 'docs/clase12-m2-reporte.md', nombre: 'SEC-01: la entrada del buscador cambia la lógica de la consulta SQL',
    resultado: 'failed', fuente: 'prueba manual del práctico de seguridad, 10/11/2026', cubre: { 'RNF-SEG-1': 'verifica' }, nota: 'No hay test automatizado.' },
];

// Tests sin criterio de la spec, con el motivo.
export const sinCriterio = [
  ...['Login', 'Registro', 'Proyectos', 'Detalle de proyecto', 'Detalle de tarea'].map((v) => ({
    suite: 'e2e', archivo: 'a11y.spec.ts', nombre: `Informe de accesibilidad WCAG 2.1 AA › ${v}: informe de violaciones`,
    motivo: 'Accesibilidad (práctico del Módulo 2): la spec no tiene criterios de accesibilidad.',
  })),
  { suite: 'e2e', archivo: 'a11y.spec.ts', nombre: 'Verificación de la corrección › Detalle de tarea: ya no hay violaciones de "label"',
    motivo: 'Accesibilidad (práctico del Módulo 2): la spec no tiene criterios de accesibilidad.' },
  { suite: 'api', archivo: CR, nombre: 'Membresía — middleware de acceso › listar tareas de un proyecto inexistente devuelve 404',
    motivo: 'Ningún criterio define la respuesta para un proyecto inexistente al listar tareas.' },
  { suite: 'api', archivo: CR, nombre: 'Membresía — middleware de acceso › operar sobre una tarea inexistente devuelve 404',
    motivo: 'Hace GET /tasks/:id, y la spec no tiene una historia para ver el detalle de una tarea.' },
  { suite: 'api', archivo: CR, nombre: 'Proyectos — gestión de miembros › agregar un email con formato inválido devuelve 400',
    motivo: 'US-11 no define qué pasa con un email mal formado.' },
  { suite: 'api', archivo: CR, nombre: 'Proyectos — gestión de miembros › quitar un miembro que no pertenece al proyecto devuelve 404',
    motivo: 'US-11 no define qué pasa al quitar a alguien que no es miembro.' },
  { suite: 'api', archivo: CR, nombre: 'Comentarios — caminos infelices › eliminar un comentario inexistente devuelve 404',
    motivo: 'US-08 no define el caso.' },
  { suite: 'api', archivo: 'comments.test.ts', nombre: 'Comentarios › devuelve los comentarios de una tarea',
    motivo: 'Cuenta los comentarios sin verificar orden ni campos; ningún criterio pide solo listarlos.' },
];

// Notas por criterio: defectos conocidos y huecos que los tests no muestran.
export const notas = {
  'US-01 CA3': 'Hallazgo 4 de la Clase 5.',
  'US-06 CA2': 'Anotado con it.failing en cobertura-ramas.test.ts, así que la suite lo da en verde. No tiene issue.',
  'US-06 CA6': 'Hallazgo de los tests de caracterización: removeMember no desasigna y assertCanChangeStatus acepta al asignado antes de mirar la membresía.',
  'US-07 CA4': 'Hallazgo 2 de la Clase 5.',
  'US-07 CA5': 'Hallazgo 1 de la Clase 5.',
  'US-07 CA7': 'Sin test automatizado. #10: limit y offset no llegan a la consulta (revisión de código; ver RNF-REN-2).',
  'US-08 CA4': 'Hallazgo 3 de la Clase 5.',
  'US-11 CA6': 'Sin test. El test de caracterización del exmiembro muestra que la tarea sigue asignada: removeMember no desasigna.',
  'US-11 CA7': '#4, y el exmiembro asignado de los tests de caracterización.',
  'US-12 CA5': '#4.',
  'US-15 CA1': '#5.',
  'US-15 CA2': '#5.',
  'US-15 CA3': '#6.',
  'US-15 CA6': 'El E2E "agrega y quita una etiqueta" dice cubrir CA6, pero no prueba el 404.',
  'US-16 CA1': 'Se acepta 2026-02-30 y se guarda como 2 de marzo (hallazgo del 2a).',
  'US-16 CA3': '#7.',
  'US-16 CA7': '"Se considera vencida" no es observable: la API no expone ese dato.',
  'US-16 CA8': '#4.',
  'US-17 CA2': 'Anotado con it.failing en cobertura-ramas.test.ts, así que la suite lo da en verde. No tiene issue.',
  'RNF-REN-1': 'Sin test automatizado. #10: el listado de tareas devuelve la colección completa.',
  'RNF-REN-3': 'Sin test. Según performance/README.md, el listado hace consultas adicionales por cada tarea.',
  'RNF-SEG-1': 'SEC-01. Sin test automatizado: solo la prueba manual.',
};

// Criterios cuyo estado no sale de los tests sino de una revisión del repositorio.
export const estadoPorRevision = {
  'RNF-TRA-2': { estado: 'no-cumple', nota: 'No hay escenarios Gherkin ejecutables: no existen archivos .feature ni Cucumber.' },
};
