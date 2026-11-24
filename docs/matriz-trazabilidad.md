# Matriz de trazabilidad · TaskFlow

Generada el 2026-11-24 con `node docs/trazabilidad/generar-matriz.mjs`. No se edita a mano: se regenera desde el mapeo y los resultados.

Se lee de izquierda a derecha: **requerimiento** (épica o requerimiento no funcional) → **user story** → **criterio de aceptación** → **tests** que lo cubren → **resultado** de cada test → **estado** del criterio.

**Fuentes de los resultados**

- API: Jest con TZ=UTC, la zona de los runners de GitHub Actions; mismos resultados que el job Tests del run 44311449800.
- API en UTC-3: Jest con TZ=America/Montevideo (UTC-3). Cuando el resultado cambia, se indica en el test.
- E2E: Playwright: results.json del artefacto playwright-report del run 44311449800.
- Contrato (Pact), carga (k6) y pruebas manuales: no corren en el pipeline; cada test indica su fuente.

**Estados**

- ✓ Cumple: al menos un test verifica el criterio completo y ninguno muestra que falle.
- ◐ En parte: los tests pasan, pero cubren solo una parte del criterio.
- ✕ No cumple: un test muestra que el sistema no cumple el criterio.
- ? Sin verificar: hay tests, pero ninguno es concluyente (mal escritos o que no distinguen el bug).
- — Sin test: ningún test cubre el criterio.

Los tests de caracterización fijan el comportamiento actual de `updateTask`. Cuando ese comportamiento no cumple la spec, el test está en verde pero el criterio queda como "No cumple".

## Resumen

| Requerimiento | Criterios | Con test automatizado | Cumple | En parte | No cumple | Sin verificar | Sin test |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Épica 1 — Autenticación y acceso | 22 | 12 | 4 | 6 | 2 | 0 | 10 |
| Épica 2 — Gestión de proyectos | 31 | 16 | 10 | 5 | 1 | 0 | 15 |
| Épica 3 — Gestión de tareas | 33 | 25 | 13 | 7 | 5 | 0 | 8 |
| Épica 4 — Organización del trabajo del equipo | 21 | 18 | 11 | 1 | 6 | 0 | 3 |
| Épica 5 — Comunicación en tareas | 6 | 5 | 1 | 3 | 1 | 0 | 1 |
| Requerimientos no funcionales — Rendimiento | 3 | 1 | 0 | 0 | 1 | 0 | 2 |
| Requerimientos no funcionales — Concurrencia | 2 | 0 | 0 | 0 | 0 | 0 | 2 |
| Requerimientos no funcionales — Seguridad | 4 | 2 | 0 | 0 | 3 | 0 | 1 |
| Requerimientos no funcionales — Trazabilidad | 2 | 0 | 0 | 0 | 2 | 0 | 0 |
| **Historias (US)** | **113** | **76** | **39** | **22** | **15** | **0** | **37** |
| **No funcionales** | **11** | **3** | **0** | **0** | **6** | **0** | **5** |

## Épica 1 — Autenticación y acceso

### US-01 · Registro de usuario

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | El email debe tener formato válido (contiene @ y dominio) | ✓ Cumple | ✓ **api** · cobertura-ramas · registrar con email inválido devuelve 400 |
| CA2 | El email se guarda normalizado en minúsculas: 'Ana@Test.com' y 'ana@test.com' son la misma cuenta | — Sin test | — |
| CA3 | La contraseña debe tener mínimo 8 caracteres, al menos 1 número y 1 mayúscula<br>_Nota: Hallazgo 4 de la Clase 5._ | ✕ No cumple | ✕ **api** · hallazgos-taller-clase5 · rechaza una contraseña de 7 caracteres (último valor inválido)<br>✓ **api** · hallazgos-taller-clase5 · control: acepta una contraseña de 8 caracteres (primer valor válido) _(parcial)_ — Control del primer valor válido.<br>✓ **api** · hallazgos-taller-clase5 · control: acepta una contraseña de 9 caracteres _(parcial)_ — Control. |
| CA4 | No se puede registrar un email ya existente en el sistema (HTTP 409) | ✓ Cumple | ✓ **api** · cobertura-ramas · registrar un email ya existente devuelve 409 |
| CA5 | Al registrarse exitosamente se devuelve HTTP 201 y un JWT válido | ◐ En parte | ✓ **api** · auth · registra un usuario nuevo _(parcial)_ — Solo verifica el 201, no el JWT. |
| CA6 | Los errores de validación devuelven HTTP 400 con mensaje descriptivo | ◐ En parte | ✓ **api** · cobertura-ramas · registrar con email inválido devuelve 400 _(parcial)_ — Verifica el código de error, no que el mensaje sea descriptivo. |
| CA7 | La contraseña no se devuelve en ninguna respuesta de la API | — Sin test | — |

### US-02 · Login de usuario

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | Login exitoso devuelve HTTP 200 y un JWT con expiración de 24 horas | ◐ En parte | ✓ **api** · auth · inicia sesión con credenciales válidas _(parcial)_ — Solo verifica el 200.<br>✓ **api** · cobertura-ramas · login exitoso devuelve 200 y un token _(parcial)_ — No verifica la expiración de 24 horas.<br>✓ **contrato** · taskflow-web.consumer · login devuelve un token y un user con la forma esperada _(parcial; no corre en el CI; fuente: `npm run test:contract`, corrida local del 24/11/2026)_ — Verifica la forma de la respuesta.<br>✓ **contrato** · provider.pact · verifica todas las interacciones del pact _(parcial; no corre en el CI; fuente: `npm run test:contract`, corrida local del 24/11/2026)_ |
| CA2 | Credenciales incorrectas devuelven HTTP 401 | ✓ Cumple | ✓ **api** · auth · rechaza el login con contraseña incorrecta<br>✓ **api** · cobertura-ramas · login con contraseña incorrecta devuelve 401<br>✓ **api** · cobertura-ramas · login de un email inexistente devuelve 401 |
| CA3 | El mensaje de error es el mismo para email inexistente y para contraseña incorrecta | ◐ En parte | ✓ **api** · cobertura-ramas · login de un email inexistente devuelve 401 _(parcial)_ — Compara el código de error, no el mensaje. |
| CA4 | Después de 5 intentos fallidos consecutivos, la cuenta se bloquea por 15 minutos | — Sin test | — |
| CA5 | El contador de intentos fallidos se reinicia después de cada login exitoso | — Sin test | — |
| CA6 | El bloqueo se levanta automáticamente al cumplirse los 15 minutos, sin intervención | — Sin test | — |
| CA7 | El token incluye el userId en su payload | — Sin test | — |

### US-17 · Recuperar contraseña

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | La solicitud de reseteo se realiza indicando el email de la cuenta | ✓ Cumple | ✓ **api** · cobertura-ramas · forgot-password de un email registrado devuelve 200 con token |
| CA2 | La respuesta es idéntica exista o no un usuario con ese email (HTTP 200 y el mismo mensaje genérico), para no revelar qué direcciones están registradas<br>_Nota: Anotado con it.failing en cobertura-ramas.test.ts, así que la suite lo da en verde. No tiene issue._ | ✕ No cumple | ✕ **api** · cobertura-ramas · forgot-password de un email inexistente devuelve 200 (spec US-17 CA#2) _(it.failing: la suite lo da en verde)_ — Hoy responde 404, que revela que la cuenta no existe. |
| CA3 | Si el email corresponde a un usuario, se genera un token de un solo uso | ◐ En parte | ✓ **api** · cobertura-ramas · forgot-password de un email registrado devuelve 200 con token _(parcial)_ — Verifica que se genera un token, no que sea de un solo uso. |
| CA4 | El token de reseteo expira a los 60 minutos de generado | — Sin test | — |
| CA5 | Un token vencido, inexistente o ya utilizado devuelve HTTP 400 | ◐ En parte | ✓ **api** · cobertura-ramas · reset-password con token inválido devuelve 400 _(parcial)_ — Solo un token inexistente; no vencido ni usado. |
| CA6 | Al generarse un token nuevo, los tokens anteriores del mismo usuario quedan invalidados | — Sin test | — |
| CA7 | La nueva contraseña debe cumplir las mismas reglas que en el registro (mínimo 8 caracteres, al menos 1 número y 1 mayúscula) | — Sin test | — |
| CA8 | Un reseteo exitoso reinicia el contador de intentos fallidos y desbloquea la cuenta | — Sin test | — |

## Épica 2 — Gestión de proyectos

### US-03 · Crear proyecto

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | El nombre del proyecto es obligatorio y tiene entre 3 y 100 caracteres | ◐ En parte | ✓ **api** · cobertura-ramas · crear con nombre demasiado largo (>100) devuelve 400 _(parcial)_ — Solo el límite superior. |
| CA2 | La descripción es opcional, máximo 500 caracteres | — Sin test | — |
| CA3 | El creador del proyecto queda automáticamente como owner y como miembro | — Sin test | — |
| CA4 | Un usuario no puede tener dos proyectos con el mismo nombre (HTTP 409) | ✓ Cumple | ✓ **api** · cobertura-ramas · crear dos proyectos con el mismo nombre devuelve 409 |
| CA5 | El proyecto creado se devuelve con su id generado (HTTP 201) | ◐ En parte | ✓ **api** · projects · crea un proyecto _(parcial)_ — Solo verifica el 201, no el id. |
| CA6 | Crear un proyecto sin autenticación devuelve HTTP 401 | ✓ Cumple | ✓ **api** · projects · rechaza crear un proyecto sin autenticación |

### US-04 · Listar proyectos del usuario

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | Solo se muestran los proyectos donde el usuario es owner o miembro | ◐ En parte | ✓ **api** · projects · lista los proyectos del usuario _(parcial)_ — Un solo usuario con proyectos propios; no prueba proyectos donde es miembro. |
| CA2 | Los proyectos archivados NO aparecen en este listado, sea el usuario owner o miembro | — Sin test | — |
| CA3 | La respuesta incluye id, nombre, descripción y fecha de creación | — Sin test | — |
| CA4 | Si no hay proyectos, devuelve un array vacío (no error) | — Sin test | — |

### US-09 · Editar proyecto

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | Solo el owner del proyecto puede editarlo; un miembro no owner recibe HTTP 403 | ✓ Cumple | ✓ **api** · cobertura-ramas · un miembro no owner no puede editar el proyecto (403) |
| CA2 | El nombre mantiene las reglas de la creación: obligatorio, entre 3 y 100 caracteres | ◐ En parte | ✓ **api** · cobertura-ramas · editar con nombre demasiado corto (<3) devuelve 400 _(parcial)_ — Solo el límite inferior. |
| CA3 | La descripción es opcional, máximo 500 caracteres | — Sin test | — |
| CA4 | Al cambiar el nombre se revalida la unicidad: un usuario no puede tener dos proyectos con el mismo nombre (HTTP 409) | — Sin test | — |
| CA5 | Se puede enviar uno solo de los campos; los campos ausentes conservan su valor anterior | — Sin test | — |
| CA6 | La respuesta devuelve el proyecto completo ya actualizado | — Sin test | — |
| CA7 | Editar un proyecto inexistente o ajeno devuelve HTTP 404 | ✓ Cumple | ✓ **api** · cobertura-ramas · editar un proyecto inexistente devuelve 404<br>✓ **api** · cobertura-ramas · editar un proyecto ajeno (sin ser miembro) devuelve 404 |

### US-10 · Eliminar proyecto

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | Solo el owner puede eliminar el proyecto; un miembro no owner recibe HTTP 403 | ✓ Cumple | ✓ **api** · cobertura-ramas · un miembro no owner no puede eliminar el proyecto (403) |
| CA2 | La eliminación es física y definitiva: el proyecto se borra, no se marca como inactivo ni archivado | — Sin test | — |
| CA3 | Al eliminar el proyecto se eliminan también todas sus tareas | — Sin test | — |
| CA4 | Al eliminar una tarea se eliminan sus comentarios, su historial de estados y sus etiquetas asociadas | — Sin test | — |
| CA5 | Después de la eliminación no queda en el sistema ningún registro asociado al proyecto ni a sus tareas | — Sin test | — |
| CA6 | La eliminación exitosa devuelve HTTP 204 sin cuerpo | ✓ Cumple | ✓ **api** · cobertura-ramas · eliminar un proyecto propio devuelve 204 |
| CA7 | Eliminar un proyecto inexistente devuelve HTTP 404 | ✓ Cumple | ✓ **api** · cobertura-ramas · eliminar un proyecto inexistente devuelve 404 |

### US-11 · Agregar/quitar miembros de un proyecto

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | Solo el owner puede agregar o quitar miembros; cualquier otro usuario recibe HTTP 403 | ◐ En parte | ✓ **api** · cobertura-ramas · solo el owner puede agregar miembros (403) _(parcial)_ — Prueba agregar, no quitar. |
| CA2 | Los miembros se agregan indicando su email; si no existe un usuario con ese email se devuelve HTTP 404 | ✓ Cumple | ✓ **api** · cobertura-ramas · agregar un email que no existe devuelve 404 |
| CA3 | Agregar un usuario que ya es miembro del proyecto devuelve HTTP 409 | ✓ Cumple | ✓ **api** · cobertura-ramas · agregar dos veces el mismo miembro devuelve 409 |
| CA4 | El owner no puede quitarse a sí mismo del proyecto (HTTP 400) | ✓ Cumple | ✓ **api** · cobertura-ramas · el owner no puede quitarse a sí mismo (400) |
| CA5 | Un miembro quitado deja de ver el proyecto en GET /projects | — Sin test | — |
| CA6 | Al quitar un miembro, las tareas que tenía asignadas quedan sin asignado<br>_Nota: Sin test. El test de caracterización del exmiembro muestra que la tarea sigue asignada: removeMember no desasigna._ | — Sin test | — |
| CA7 | Un usuario que ya no es miembro no puede realizar ninguna acción sobre las tareas del proyecto, aunque figurara como asignado (HTTP 403)<br>_Nota: #4, y el exmiembro asignado de los tests de caracterización._ | ✕ No cumple | ✕ **e2e** · us-12 · error: un miembro quitado no puede editar desde una pantalla abierta [CA5] — #4.<br>✓ **api** · caracterizacion-update-task · un exmiembro que sigue asignado hoy puede cambiar el estado (200) _(caracterización; fija un comportamiento que no cumple)_ |

## Épica 3 — Gestión de tareas

### US-05 · Crear tarea en un proyecto

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | El título es obligatorio, entre 3 y 200 caracteres | ◐ En parte | ✓ **api** · cobertura-ramas · crear tarea con título demasiado corto (<3) devuelve 400 _(parcial)_ — Solo el límite inferior. |
| CA2 | La prioridad acepta solo los valores LOW, MEDIUM, HIGH y CRITICAL | ✓ Cumple | ✓ **api** · cobertura-ramas · crear tarea con prioridad inválida devuelve 400 |
| CA3 | El estado inicial de toda tarea es siempre TODO, aunque la solicitud incluya otro estado | ◐ En parte | ✓ **api** · tasks · crea una tarea en un proyecto _(parcial)_ — No prueba una solicitud que pida otro estado. |
| CA4 | Se puede asignar la tarea a un miembro del proyecto al crearla (opcional) | ◐ En parte | ✓ **api** · cobertura-ramas · asignar a alguien que no es miembro del proyecto devuelve 400 _(parcial)_ — Al crear la tarea; solo prueba el caso inválido. |
| CA5 | Solo los miembros del proyecto pueden crear tareas en él (HTTP 403) | — Sin test | — |
| CA6 | La tarea creada se devuelve con su id generado (HTTP 201) | ◐ En parte | ✓ **api** · tasks · crea una tarea en un proyecto _(parcial)_ — Verifica el 201, no el id. |

### US-06 · Cambiar estado de una tarea

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | Las transiciones válidas son TODO→IN_PROGRESS, IN_PROGRESS→DONE e IN_PROGRESS→TODO | ✓ Cumple | ✓ **api** · tasks · avanza una tarea de TODO a IN_PROGRESS _(parcial)_ — Una sola transición, hecha por el asignado.<br>✓ **api** · caracterizacion-update-task · 9 tests: transiciones válidas, 3 roles × 3 transiciones _(caracterización)_ |
| CA2 | NO está permitido ir de TODO directamente a DONE<br>_Nota: Anotado con it.failing en cobertura-ramas.test.ts, así que la suite lo da en verde. No tiene issue._ | ✕ No cumple | ✕ **api** · cobertura-ramas · transición inválida TODO→DONE devuelve 422 (spec US-06 CA#2) _(it.failing: la suite lo da en verde)_<br>✓ **api** · caracterizacion-update-task · 3 tests: TODO → DONE se acepta con 200, con los 3 roles _(caracterización; fija un comportamiento que no cumple)_ |
| CA3 | NO está permitido salir de DONE hacia ningún otro estado | ✓ Cumple | ✓ **api** · cobertura-ramas · transición inválida DONE→TODO devuelve 422<br>✓ **api** · caracterizacion-update-task · 6 tests: transiciones desde DONE, 3 roles × 2 transiciones _(caracterización)_ |
| CA4 | Una transición inválida devuelve HTTP 422 describiendo el problema | ✓ Cumple | ✓ **api** · cobertura-ramas · transición inválida DONE→TODO devuelve 422<br>✓ **api** · caracterizacion-update-task · 6 tests: transiciones desde DONE, 3 roles × 2 transiciones _(caracterización)_ |
| CA5 | Solo el asignado a la tarea o un admin del proyecto pueden cambiar el estado | ✓ Cumple | ✓ **api** · tasks · avanza una tarea de TODO a IN_PROGRESS _(parcial)_ — Una sola transición, hecha por el asignado.<br>✓ **api** · cobertura-ramas · un no-asignado sin ser admin no puede cambiar el estado (403)<br>✓ **api** · caracterizacion-update-task · 9 tests: transiciones válidas, 3 roles × 3 transiciones _(caracterización)_<br>✓ **api** · caracterizacion-update-task · un miembro que no es el asignado recibe 403 y el estado no cambia _(caracterización)_<br>✓ **api** · caracterizacion-update-task · el permiso se evalúa sobre el asignado original, no sobre el que llega en la misma solicitud _(caracterización)_<br>✓ **api** · caracterizacion-update-task · el asignado puede reasignar y cambiar el estado en la misma solicitud _(caracterización)_ |
| CA6 | Quien cambia el estado debe ser además miembro vigente del proyecto (HTTP 403)<br>_Nota: Hallazgo de los tests de caracterización: removeMember no desasigna y assertCanChangeStatus acepta al asignado antes de mirar la membresía._ | ✕ No cumple | ✓ **api** · caracterizacion-update-task · un usuario ajeno al proyecto recibe 403 _(parcial; caracterización)_ — Alguien que nunca fue miembro; el exmiembro asignado está en el test siguiente.<br>✓ **api** · caracterizacion-update-task · un exmiembro que sigue asignado hoy puede cambiar el estado (200) _(caracterización; fija un comportamiento que no cumple)_ |
| CA7 | Cada cambio de estado queda registrado en el historial de la tarea con autor y timestamp | ◐ En parte | ✓ **api** · caracterizacion-update-task · 9 tests: transiciones válidas, 3 roles × 3 transiciones _(parcial; caracterización)_ — Verifica el autor, no el timestamp.<br>✓ **api** · caracterizacion-update-task · pedir el mismo estado no cuenta como cambio: 200, sin historial y sin chequear permiso _(parcial; caracterización)_ |

### US-07 · Filtrar y buscar tareas

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | Se puede filtrar por status (TODO, IN_PROGRESS, DONE) | ✓ Cumple | ✓ **api** · tasks · filtra las tareas por estado _(no distingue el bug)_ — Las dos tareas están en TODO: pasaría aunque el filtro no funcionara.<br>✓ **api** · cobertura-ramas · filtra tareas por status (rama status de buildFilters) |
| CA2 | Se puede filtrar por assignedTo (userId) | ✓ Cumple | ✓ **api** · cobertura-ramas · filtra tareas por assignedTo (rama assigneeId de buildFilters) |
| CA3 | Se puede filtrar por priority | ✓ Cumple | ✓ **api** · cobertura-ramas · filtra tareas por priority (rama priority de buildFilters) |
| CA4 | La búsqueda por texto busca en título y descripción, sin distinguir mayúsculas de minúsculas<br>_Nota: Hallazgo 2 de la Clase 5._ | ✕ No cumple | ✓ **api** · cobertura-ramas · busca tareas por texto en el título (rama search de findTasks/countTasks) _(parcial)_ — Busca con las mismas mayúsculas del título y no busca en la descripción.<br>✕ **api** · hallazgos-taller-clase5 · GET ...?search=login encuentra la tarea "Implementar Login"<br>✓ **api** · hallazgos-taller-clase5 · control: la búsqueda respetando mayúsculas encuentra la tarea _(parcial)_ — Control: busca con las mismas mayúsculas. |
| CA5 | Los filtros son combinables entre sí y se aplican todos simultáneamente<br>_Nota: Hallazgo 1 de la Clase 5._ | ✕ No cumple | ✓ **api** · hallazgos-taller-clase5 · caso insuficiente: con todas las tareas en TODO el bug queda oculto _(no distingue el bug)_ — Está a propósito: muestra que con estos datos el bug no se ve.<br>✕ **api** · hallazgos-taller-clase5 · combina estado y prioridad sin traer tareas de otro estado |
| CA6 | Si no hay resultados, devuelve un array vacío (no error 404) | — Sin test | — |
| CA7 | El listado se devuelve paginado: 20 tareas por página por defecto, configurable con limit y offset, con un limit máximo de 100<br>_Nota: Sin test automatizado. #10: limit y offset no llegan a la consulta (revisión de código; ver RNF-REN-2)._ | — Sin test | — |
| CA8 | La respuesta incluye el total de resultados que cumplen el filtro | ✓ Cumple | ✓ **api** · cobertura-ramas · filtra tareas por status (rama status de buildFilters)<br>✓ **api** · cobertura-ramas · filtra tareas por priority (rama priority de buildFilters)<br>✓ **api** · cobertura-ramas · filtra tareas por assignedTo (rama assigneeId de buildFilters)<br>✓ **api** · cobertura-ramas · busca tareas por texto en el título (rama search de findTasks/countTasks) — Busca con las mismas mayúsculas del título y no busca en la descripción.<br>✓ **api** · cobertura-ramas · sin filtros devuelve todas las tareas del proyecto |

### US-12 · Editar tarea

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | Se pueden editar título, descripción y prioridad | ✓ Cumple | ✓ **e2e** · us-12 · feliz: un miembro edita título, descripción y prioridad [CA1,3]<br>✓ **api** · caracterizacion-update-task · editar título y prioridad sin estado no agrega historial _(caracterización)_ |
| CA2 | El título mantiene las reglas de la creación: obligatorio, entre 3 y 200 caracteres | ✓ Cumple | ✓ **e2e** · us-12 · error: rechaza título de 0 caracteres [CA2]<br>✓ **e2e** · us-12 · error: rechaza título de 2 caracteres [CA2]<br>✓ **e2e** · us-12 · error: rechaza título de 201 caracteres [CA2]<br>✓ **e2e** · us-12 · borde: acepta título de 3 caracteres [CA2]<br>✓ **e2e** · us-12 · borde: acepta título de 200 caracteres [CA2]<br>✓ **api** · caracterizacion-update-task · la validación de campos va antes que el permiso: 400 aunque quien envía no pueda cambiar el estado _(parcial; caracterización)_ — Un título de 2 caracteres. |
| CA3 | La prioridad acepta solo los valores LOW, MEDIUM, HIGH y CRITICAL | ◐ En parte | ✓ **e2e** · us-12 · feliz: un miembro edita título, descripción y prioridad [CA1,3] _(parcial)_ — Solo un valor válido. |
| CA4 | Esta historia no cubre el cambio de estado; si la solicitud incluye un estado nuevo, se aplican las reglas de transición definidas en US-06 | ✓ Cumple | ✓ **api** · caracterizacion-update-task · una transición rechazada no guarda los demás campos de la solicitud _(caracterización)_ |
| CA5 | Solo los miembros del proyecto al que pertenece la tarea pueden editarla (HTTP 403)<br>_Nota: #4._ | ✕ No cumple | ✕ **api** · us16-ia · CA8: solo los miembros del proyecto pueden modificar la fecha de vencimiento (403) — Un usuario que nunca fue miembro recibe 200 (amplía #4). En UTC-3 se corta antes por #7.<br>✕ **e2e** · us-12 · error: un miembro quitado no puede editar desde una pantalla abierta [CA5] — #4. |
| CA6 | Los campos ausentes en la solicitud conservan su valor anterior | ◐ En parte | ✓ **api** · caracterizacion-update-task · una solicitud sin cambios devuelve la tarea sin tocar updatedAt _(parcial; caracterización)_<br>✓ **api** · caracterizacion-update-task · editar título y prioridad sin estado no agrega historial _(parcial; caracterización)_ — Verifica que el estado se conserva. |
| CA7 | Editar una tarea inexistente devuelve HTTP 404 | — Sin test | — |

### US-13 · Eliminar tarea

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | Solo los miembros del proyecto al que pertenece la tarea pueden eliminarla (HTTP 403) | — Sin test | — |
| CA2 | Al eliminar una tarea se eliminan sus comentarios, su historial de estados y sus etiquetas asociadas | — Sin test | — |
| CA3 | La eliminación exitosa devuelve HTTP 204 sin cuerpo | — Sin test | — |
| CA4 | Eliminar una tarea inexistente devuelve HTTP 404 | ✓ Cumple | ✓ **api** · cobertura-ramas · eliminar una tarea inexistente devuelve 404 |
| CA5 | Una tarea en estado DONE también puede eliminarse | — Sin test | — |

## Épica 4 — Organización del trabajo del equipo

### US-14 · Asignar tarea a un miembro

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | Una tarea solo puede asignarse a un usuario que sea miembro del proyecto; en caso contrario se devuelve HTTP 400 | ✓ Cumple | ✓ **api** · cobertura-ramas · asignar a alguien que no es miembro del proyecto devuelve 400 — Al crear la tarea.<br>✓ **e2e** · us-14 · error: rechaza asignar a un usuario que dejó de ser miembro [CA1] |
| CA2 | Una tarea ya asignada puede reasignarse a otro miembro | ✓ Cumple | ✓ **e2e** · us-14 · feliz: un miembro no owner reasigna a otro miembro sin cambiar estado [CA2,4,5]<br>✓ **api** · caracterizacion-update-task · el asignado puede reasignar y cambiar el estado en la misma solicitud _(caracterización)_ |
| CA3 | Se puede desasignar una tarea enviando el asignado en nulo | ✓ Cumple | ✓ **e2e** · us-14 · borde: desasigna enviando null y conserva el estado [CA3,5] |
| CA4 | Cualquier miembro del proyecto puede asignar tareas, no solo el owner | ✓ Cumple | ✓ **e2e** · us-14 · feliz: un miembro no owner reasigna a otro miembro sin cambiar estado [CA2,4,5] |
| CA5 | La asignación no modifica el estado de la tarea | ✓ Cumple | ✓ **e2e** · us-14 · feliz: un miembro no owner reasigna a otro miembro sin cambiar estado [CA2,4,5]<br>✓ **e2e** · us-14 · borde: desasigna enviando null y conserva el estado [CA3,5] |
| CA6 | Asignar una tarea inexistente devuelve HTTP 404 | — Sin test | — |

### US-15 · Etiquetar tareas

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | Las etiquetas se guardan normalizadas a minúsculas y sin espacios al inicio ni al final<br>_Nota: #5._ | ✕ No cumple | ✕ **e2e** · us-15 · feliz: normaliza espacios y mayúsculas [CA1] — #5. |
| CA2 | Las etiquetas no distinguen mayúsculas de minúsculas: 'Bug', 'BUG' y 'bug' son la misma etiqueta<br>_Nota: #5._ | ✕ No cumple | ✕ **e2e** · us-15 · borde: repetir BUG devuelve 200 sin duplicar bug [CA2,3] — #5 y #6. |
| CA3 | Una tarea no puede tener la misma etiqueta más de una vez; volver a agregarla devuelve HTTP 200 y no genera un duplicado<br>_Nota: #6._ | ✕ No cumple | ✕ **e2e** · us-15 · borde: repetir bug devuelve 200 sin duplicar bug [CA2,3] — Repite la misma etiqueta en minúsculas: no ejercita CA2 aunque el nombre lo diga. #6.<br>✕ **e2e** · us-15 · borde: repetir BUG devuelve 200 sin duplicar bug [CA2,3] — #5 y #6. |
| CA4 | Cada etiqueta tiene entre 1 y 30 caracteres | ✓ Cumple | ✓ **e2e** · us-15 · feliz: agrega y quita una etiqueta [CA4,6] _(parcial)_ — El nombre dice CA6, pero quita una etiqueta que la tarea tiene (204): no prueba el 404 de CA6.<br>✓ **e2e** · us-15 · error: rechaza etiqueta "" [CA4]<br>✓ **e2e** · us-15 · error: rechaza etiqueta " " [CA4]<br>✓ **e2e** · us-15 · error: rechaza etiqueta "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" [CA4]<br>✓ **e2e** · us-15 · borde: acepta etiqueta de 1 caracteres [CA4]<br>✓ **e2e** · us-15 · borde: acepta etiqueta de 30 caracteres [CA4] |
| CA5 | Una tarea admite un máximo de 10 etiquetas; superarlo devuelve HTTP 400 | ✓ Cumple | ✓ **e2e** · us-15 · borde: admite diez etiquetas y rechaza la undécima [CA5] |
| CA6 | Quitar una etiqueta que la tarea no tiene devuelve HTTP 404<br>_Nota: El E2E "agrega y quita una etiqueta" dice cubrir CA6, pero no prueba el 404._ | — Sin test | — |
| CA7 | Solo los miembros del proyecto pueden etiquetar sus tareas (HTTP 403) | — Sin test | — |

### US-16 · Fecha de vencimiento de tarea

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | La fecha de vencimiento es un día calendario, sin hora<br>_Nota: Se acepta 2026-02-30 y se guarda como 2 de marzo (hallazgo del 2a)._ | ✕ No cumple | ✓ **api** · us16-ia · CA1: la fecha de vencimiento es un día calendario, sin hora<br>✕ **api** · us16-ia · CA6: una fecha con formato inválido devuelve HTTP 400 (escenario: 15/09/2026) — Muestra que 2026-02-30 se acepta con 200.<br>✕ **e2e** · us-16 · feliz: guarda el mismo día calendario en UTC-3 [CA1,2,3] _(falla por US-16 CA3)_ — #7: vuelve un día menos. |
| CA2 | Se envía y se devuelve en formato ISO 8601 de fecha, por ejemplo '2026-09-15' | ✓ Cumple | ✓ **api** · us16-ia · CA2: se envía y se devuelve en formato ISO 8601 de fecha (escenario: asignar una fecha) _(en UTC-3: ✕)_ — En UTC-3 falla por #7.<br>✕ **e2e** · us-16 · feliz: guarda el mismo día calendario en UTC-3 [CA1,2,3] _(falla por US-16 CA3)_ — #7: vuelve un día menos. |
| CA3 | La fecha que se devuelve es siempre la misma que se cargó, sin importar la zona horaria del cliente ni la del servidor<br>_Nota: #7._ | ✕ No cumple | ✕ **api** · us16-ia · CA3: la fecha devuelta es la misma que se cargó, sin importar la zona horaria del cliente ni la del servidor _(test mal escrito)_ — Cambia process.env.TZ dentro de Jest, que no cambia la zona del proceso.<br>✕ **e2e** · us-16 · feliz: guarda el mismo día calendario en UTC-3 [CA1,2,3] — #7: vuelve un día menos.<br>✕ **e2e** · us-16 · borde: acepta una fecha pasada y conserva el día [CA3,7] — #7: vuelve un día menos. |
| CA4 | La fecha de vencimiento es opcional: una tarea puede no tener vencimiento | ✓ Cumple | ✓ **api** · us16-ia · CA4: la fecha de vencimiento es opcional; una tarea puede no tener vencimiento<br>✓ **e2e** · us-16 · borde: permite quitar el vencimiento enviando null [CA4,5] |
| CA5 | Se puede quitar la fecha de vencimiento enviando el campo en nulo | ✓ Cumple | ✓ **api** · us16-ia · CA5: se puede quitar la fecha de vencimiento enviando el campo en nulo _(en UTC-3: ✕)_ — En UTC-3 falla por #7, antes de quitar la fecha.<br>✓ **e2e** · us-16 · borde: permite quitar el vencimiento enviando null [CA4,5] |
| CA6 | Una fecha con formato inválido devuelve HTTP 400 | ✓ Cumple | ✕ **api** · us16-ia · CA6: una fecha con formato inválido devuelve HTTP 400 (escenario: 15/09/2026) _(test mal escrito; falla por US-16 CA1)_ — Lee res.body.code en lugar de res.body.error.code.<br>✓ **e2e** · us-16 · error: rechaza formato DD/MM/YYYY [CA6] |
| CA7 | Se admite cargar una fecha pasada; el sistema no la rechaza y la tarea se considera vencida<br>_Nota: "Se considera vencida" no es observable: la API no expone ese dato._ | ◐ En parte | ✓ **api** · us16-ia · CA7: se admite cargar una fecha pasada y el sistema no la rechaza _(parcial; en UTC-3: ✕)_ — No puede verificar que la tarea "se considera vencida". En UTC-3 falla por #7.<br>✕ **e2e** · us-16 · borde: acepta una fecha pasada y conserva el día [CA3,7] _(parcial; falla por US-16 CA3)_ — No puede verificar que la tarea "se considera vencida". |
| CA8 | Solo los miembros del proyecto pueden modificar la fecha de vencimiento (HTTP 403)<br>_Nota: #4._ | ✕ No cumple | ✕ **api** · us16-ia · CA8: solo los miembros del proyecto pueden modificar la fecha de vencimiento (403) — Un usuario que nunca fue miembro recibe 200 (amplía #4). En UTC-3 se corta antes por #7. |

## Épica 5 — Comunicación en tareas

### US-08 · Comentar en una tarea

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| CA1 | El comentario debe tener entre 1 y 1000 caracteres | ◐ En parte | ✓ **api** · comments · agrega un comentario a una tarea _(parcial)_ — Un comentario válido; no prueba los límites.<br>✓ **api** · cobertura-ramas · comentar con cuerpo vacío devuelve 400 _(parcial)_ — Solo el límite inferior. |
| CA2 | La validación de longitud se aplica en la API, no solamente en el cliente | ✓ Cumple | ✓ **api** · cobertura-ramas · comentar con cuerpo vacío devuelve 400 |
| CA3 | Al crear el comentario se registra el autor y el timestamp automáticamente | ◐ En parte | ✓ **contrato** · taskflow-web.consumer · el listado de comentarios de una tarea tiene la forma esperada _(parcial; no corre en el CI; fuente: `npm run test:contract`, corrida local del 24/11/2026)_ — Verifica que cada comentario traiga authorId y createdAt.<br>✓ **contrato** · provider.pact · verifica todas las interacciones del pact _(parcial; no corre en el CI; fuente: `npm run test:contract`, corrida local del 24/11/2026)_ |
| CA4 | Los comentarios se devuelven ordenados por fecha ascendente, del más antiguo al más reciente<br>_Nota: Hallazgo 3 de la Clase 5._ | ✕ No cumple | ✕ **api** · hallazgos-taller-clase5 · GET /tasks/:id/comments devuelve orden cronológico ascendente |
| CA5 | Solo los miembros del proyecto pueden comentar en sus tareas (HTTP 403) | — Sin test | — |
| CA6 | Un usuario puede eliminar sus propios comentarios; eliminar el de otro devuelve HTTP 403 | ◐ En parte | ✓ **api** · cobertura-ramas · no se puede eliminar el comentario de otro usuario (403) _(parcial)_ — No prueba que el autor pueda eliminar el suyo. |

## Requerimientos no funcionales — Rendimiento

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| RNF-REN-1 | Todo endpoint de listado devuelve resultados paginados; ningún endpoint devuelve una colección completa sin límite.<br>_Nota: Sin test automatizado. #10: el listado de tareas devuelve la colección completa._ | — Sin test | — |
| RNF-REN-2 | Con un volumen de 5.000 tareas y 20.000 comentarios, el tiempo de respuesta del listado de tareas (percentil 95) no supera los 500 ms. | ✕ No cumple | ✕ **carga** · api-load · umbral p(95)<500 con el seed grande (5.000 tareas, 20.000 comentarios, 20 VUs) _(no corre en el CI; fuente: `performance/results/seed-grande.txt`, 10/11/2026)_ — p95 = 33 s (#10). |
| RNF-REN-3 | El número de consultas a la base de datos por request no depende de la cantidad de resultados devueltos.<br>_Nota: Sin test. Según performance/README.md, el listado hace consultas adicionales por cada tarea._ | — Sin test | — |

## Requerimientos no funcionales — Concurrencia

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| RNF-CON-1 | Dos modificaciones simultáneas sobre la misma tarea no pueden perder cambios: el sistema detecta el conflicto o serializa las escrituras. | — Sin test | — |
| RNF-CON-2 | El historial de cambios de estado registra todas las transiciones aplicadas, incluso bajo modificaciones concurrentes. | — Sin test | — |

## Requerimientos no funcionales — Seguridad

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| RNF-SEG-1 | Toda entrada del usuario se trata como dato y nunca se concatena a una consulta a la base de datos.<br>_Nota: SEC-01. Sin test automatizado: solo la prueba manual._ | ✕ No cumple | ✕ **manual** · clase12-m2-reporte · SEC-01: la entrada del buscador cambia la lógica de la consulta SQL _(no corre en el CI; fuente: prueba manual del práctico de seguridad, 10/11/2026)_ — No hay test automatizado. |
| RNF-SEG-2 | Todo endpoint que opera sobre un recurso de un proyecto verifica que el usuario autenticado sea miembro vigente de ese proyecto. | ✕ No cumple | ✓ **api** · cobertura-ramas · listar tareas de un proyecto ajeno devuelve 403 _(parcial)_ — Un solo endpoint.<br>✕ **api** · us16-ia · CA8: solo los miembros del proyecto pueden modificar la fecha de vencimiento (403) — Un usuario que nunca fue miembro recibe 200 (amplía #4). En UTC-3 se corta antes por #7.<br>✕ **e2e** · us-12 · error: un miembro quitado no puede editar desde una pantalla abierta [CA5] — #4.<br>✓ **api** · caracterizacion-update-task · un exmiembro que sigue asignado hoy puede cambiar el estado (200) _(caracterización; fija un comportamiento que no cumple)_ |
| RNF-SEG-3 | Los mensajes de error no revelan la existencia de cuentas, ni datos de otros usuarios, ni detalles internos del sistema. | ✕ No cumple | ✕ **api** · cobertura-ramas · forgot-password de un email inexistente devuelve 200 (spec US-17 CA#2) _(it.failing: la suite lo da en verde)_ — Hoy responde 404, que revela que la cuenta no existe. |
| RNF-SEG-4 | Las contraseñas se almacenan con hash y salt; nunca en texto plano ni reversibles. | — Sin test | — |

## Requerimientos no funcionales — Trazabilidad

| CA | Criterio | Estado | Tests y resultado |
| --- | --- | --- | --- |
| RNF-TRA-1 | Cada criterio de aceptación de este documento debe tener al menos un test automatizado asociado.<br>_Nota: 76 de 113 criterios de las historias tienen al menos un test automatizado._ | ✕ No cumple | — |
| RNF-TRA-2 | Cada escenario Gherkin de este documento debe ser ejecutable contra la implementación.<br>_Nota: No hay escenarios Gherkin ejecutables: no existen archivos .feature ni Cucumber._ | ✕ No cumple | — |

## Tests sin criterio

Tests que corren en el pipeline pero no cubren ningún criterio de la spec.

| Test | Motivo |
| --- | --- |
| **e2e** · a11y · Login: informe de violaciones | Accesibilidad (práctico del Módulo 2): la spec no tiene criterios de accesibilidad. |
| **e2e** · a11y · Registro: informe de violaciones | Accesibilidad (práctico del Módulo 2): la spec no tiene criterios de accesibilidad. |
| **e2e** · a11y · Proyectos: informe de violaciones | Accesibilidad (práctico del Módulo 2): la spec no tiene criterios de accesibilidad. |
| **e2e** · a11y · Detalle de proyecto: informe de violaciones | Accesibilidad (práctico del Módulo 2): la spec no tiene criterios de accesibilidad. |
| **e2e** · a11y · Detalle de tarea: informe de violaciones | Accesibilidad (práctico del Módulo 2): la spec no tiene criterios de accesibilidad. |
| **e2e** · a11y · Detalle de tarea: ya no hay violaciones de "label" | Accesibilidad (práctico del Módulo 2): la spec no tiene criterios de accesibilidad. |
| **api** · cobertura-ramas · listar tareas de un proyecto inexistente devuelve 404 | Ningún criterio define la respuesta para un proyecto inexistente al listar tareas. |
| **api** · cobertura-ramas · operar sobre una tarea inexistente devuelve 404 | Hace GET /tasks/:id, y la spec no tiene una historia para ver el detalle de una tarea. |
| **api** · cobertura-ramas · agregar un email con formato inválido devuelve 400 | US-11 no define qué pasa con un email mal formado. |
| **api** · cobertura-ramas · quitar un miembro que no pertenece al proyecto devuelve 404 | US-11 no define qué pasa al quitar a alguien que no es miembro. |
| **api** · cobertura-ramas · eliminar un comentario inexistente devuelve 404 | US-08 no define el caso. |
| **api** · comments · devuelve los comentarios de una tarea | Cuenta los comentarios sin verificar orden ni campos; ningún criterio pide solo listarlos. |

## Cómo se sabe que coincide con los tests reales

- La matriz sale de las corridas: 126 tests (96 de API y 30 E2E), más 5 pruebas fuera del pipeline.
- El generador cruza cada test de las corridas con `docs/trazabilidad/mapeo.mjs` por archivo y nombre completo: 114 cubren algún criterio y 12 están listados sin criterio. Si un test del mapeo no existe, o si un test que corrió no está mapeado, el generador falla.
- Cada criterio viene de `docs/trazabilidad/criterios.mjs`, extraído del texto de la spec; el generador rechaza criterios que no estén ahí.
- El mapeo se hizo leyendo cada test: el rol dice si verifica el criterio completo o una parte, y la nota explica lo que falta.
- `docs/trazabilidad/resultados.json` guarda la foto de los resultados que usa esta versión.
