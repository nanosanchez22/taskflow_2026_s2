// Criterios de aceptación y requerimientos no funcionales de
// taskflow_especificacion_requerimientos.docx, en el orden del documento.
// Extraídos del texto del .docx: si la spec cambia, hay que actualizarlos.
export const criterios = [
  {
    "id": "US-01 CA1",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-01",
    "titulo": "Registro de usuario",
    "texto": "El email debe tener formato válido (contiene @ y dominio)"
  },
  {
    "id": "US-01 CA2",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-01",
    "titulo": "Registro de usuario",
    "texto": "El email se guarda normalizado en minúsculas: 'Ana@Test.com' y 'ana@test.com' son la misma cuenta"
  },
  {
    "id": "US-01 CA3",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-01",
    "titulo": "Registro de usuario",
    "texto": "La contraseña debe tener mínimo 8 caracteres, al menos 1 número y 1 mayúscula"
  },
  {
    "id": "US-01 CA4",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-01",
    "titulo": "Registro de usuario",
    "texto": "No se puede registrar un email ya existente en el sistema (HTTP 409)"
  },
  {
    "id": "US-01 CA5",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-01",
    "titulo": "Registro de usuario",
    "texto": "Al registrarse exitosamente se devuelve HTTP 201 y un JWT válido"
  },
  {
    "id": "US-01 CA6",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-01",
    "titulo": "Registro de usuario",
    "texto": "Los errores de validación devuelven HTTP 400 con mensaje descriptivo"
  },
  {
    "id": "US-01 CA7",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-01",
    "titulo": "Registro de usuario",
    "texto": "La contraseña no se devuelve en ninguna respuesta de la API"
  },
  {
    "id": "US-02 CA1",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-02",
    "titulo": "Login de usuario",
    "texto": "Login exitoso devuelve HTTP 200 y un JWT con expiración de 24 horas"
  },
  {
    "id": "US-02 CA2",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-02",
    "titulo": "Login de usuario",
    "texto": "Credenciales incorrectas devuelven HTTP 401"
  },
  {
    "id": "US-02 CA3",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-02",
    "titulo": "Login de usuario",
    "texto": "El mensaje de error es el mismo para email inexistente y para contraseña incorrecta"
  },
  {
    "id": "US-02 CA4",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-02",
    "titulo": "Login de usuario",
    "texto": "Después de 5 intentos fallidos consecutivos, la cuenta se bloquea por 15 minutos"
  },
  {
    "id": "US-02 CA5",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-02",
    "titulo": "Login de usuario",
    "texto": "El contador de intentos fallidos se reinicia después de cada login exitoso"
  },
  {
    "id": "US-02 CA6",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-02",
    "titulo": "Login de usuario",
    "texto": "El bloqueo se levanta automáticamente al cumplirse los 15 minutos, sin intervención"
  },
  {
    "id": "US-02 CA7",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-02",
    "titulo": "Login de usuario",
    "texto": "El token incluye el userId en su payload"
  },
  {
    "id": "US-17 CA1",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-17",
    "titulo": "Recuperar contraseña",
    "texto": "La solicitud de reseteo se realiza indicando el email de la cuenta"
  },
  {
    "id": "US-17 CA2",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-17",
    "titulo": "Recuperar contraseña",
    "texto": "La respuesta es idéntica exista o no un usuario con ese email (HTTP 200 y el mismo mensaje genérico), para no revelar qué direcciones están registradas"
  },
  {
    "id": "US-17 CA3",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-17",
    "titulo": "Recuperar contraseña",
    "texto": "Si el email corresponde a un usuario, se genera un token de un solo uso"
  },
  {
    "id": "US-17 CA4",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-17",
    "titulo": "Recuperar contraseña",
    "texto": "El token de reseteo expira a los 60 minutos de generado"
  },
  {
    "id": "US-17 CA5",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-17",
    "titulo": "Recuperar contraseña",
    "texto": "Un token vencido, inexistente o ya utilizado devuelve HTTP 400"
  },
  {
    "id": "US-17 CA6",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-17",
    "titulo": "Recuperar contraseña",
    "texto": "Al generarse un token nuevo, los tokens anteriores del mismo usuario quedan invalidados"
  },
  {
    "id": "US-17 CA7",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-17",
    "titulo": "Recuperar contraseña",
    "texto": "La nueva contraseña debe cumplir las mismas reglas que en el registro (mínimo 8 caracteres, al menos 1 número y 1 mayúscula)"
  },
  {
    "id": "US-17 CA8",
    "requerimiento": "Épica 1 — Autenticación y acceso",
    "historia": "US-17",
    "titulo": "Recuperar contraseña",
    "texto": "Un reseteo exitoso reinicia el contador de intentos fallidos y desbloquea la cuenta"
  },
  {
    "id": "US-03 CA1",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-03",
    "titulo": "Crear proyecto",
    "texto": "El nombre del proyecto es obligatorio y tiene entre 3 y 100 caracteres"
  },
  {
    "id": "US-03 CA2",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-03",
    "titulo": "Crear proyecto",
    "texto": "La descripción es opcional, máximo 500 caracteres"
  },
  {
    "id": "US-03 CA3",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-03",
    "titulo": "Crear proyecto",
    "texto": "El creador del proyecto queda automáticamente como owner y como miembro"
  },
  {
    "id": "US-03 CA4",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-03",
    "titulo": "Crear proyecto",
    "texto": "Un usuario no puede tener dos proyectos con el mismo nombre (HTTP 409)"
  },
  {
    "id": "US-03 CA5",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-03",
    "titulo": "Crear proyecto",
    "texto": "El proyecto creado se devuelve con su id generado (HTTP 201)"
  },
  {
    "id": "US-03 CA6",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-03",
    "titulo": "Crear proyecto",
    "texto": "Crear un proyecto sin autenticación devuelve HTTP 401"
  },
  {
    "id": "US-04 CA1",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-04",
    "titulo": "Listar proyectos del usuario",
    "texto": "Solo se muestran los proyectos donde el usuario es owner o miembro"
  },
  {
    "id": "US-04 CA2",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-04",
    "titulo": "Listar proyectos del usuario",
    "texto": "Los proyectos archivados NO aparecen en este listado, sea el usuario owner o miembro"
  },
  {
    "id": "US-04 CA3",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-04",
    "titulo": "Listar proyectos del usuario",
    "texto": "La respuesta incluye id, nombre, descripción y fecha de creación"
  },
  {
    "id": "US-04 CA4",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-04",
    "titulo": "Listar proyectos del usuario",
    "texto": "Si no hay proyectos, devuelve un array vacío (no error)"
  },
  {
    "id": "US-09 CA1",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-09",
    "titulo": "Editar proyecto",
    "texto": "Solo el owner del proyecto puede editarlo; un miembro no owner recibe HTTP 403"
  },
  {
    "id": "US-09 CA2",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-09",
    "titulo": "Editar proyecto",
    "texto": "El nombre mantiene las reglas de la creación: obligatorio, entre 3 y 100 caracteres"
  },
  {
    "id": "US-09 CA3",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-09",
    "titulo": "Editar proyecto",
    "texto": "La descripción es opcional, máximo 500 caracteres"
  },
  {
    "id": "US-09 CA4",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-09",
    "titulo": "Editar proyecto",
    "texto": "Al cambiar el nombre se revalida la unicidad: un usuario no puede tener dos proyectos con el mismo nombre (HTTP 409)"
  },
  {
    "id": "US-09 CA5",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-09",
    "titulo": "Editar proyecto",
    "texto": "Se puede enviar uno solo de los campos; los campos ausentes conservan su valor anterior"
  },
  {
    "id": "US-09 CA6",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-09",
    "titulo": "Editar proyecto",
    "texto": "La respuesta devuelve el proyecto completo ya actualizado"
  },
  {
    "id": "US-09 CA7",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-09",
    "titulo": "Editar proyecto",
    "texto": "Editar un proyecto inexistente o ajeno devuelve HTTP 404"
  },
  {
    "id": "US-10 CA1",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-10",
    "titulo": "Eliminar proyecto",
    "texto": "Solo el owner puede eliminar el proyecto; un miembro no owner recibe HTTP 403"
  },
  {
    "id": "US-10 CA2",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-10",
    "titulo": "Eliminar proyecto",
    "texto": "La eliminación es física y definitiva: el proyecto se borra, no se marca como inactivo ni archivado"
  },
  {
    "id": "US-10 CA3",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-10",
    "titulo": "Eliminar proyecto",
    "texto": "Al eliminar el proyecto se eliminan también todas sus tareas"
  },
  {
    "id": "US-10 CA4",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-10",
    "titulo": "Eliminar proyecto",
    "texto": "Al eliminar una tarea se eliminan sus comentarios, su historial de estados y sus etiquetas asociadas"
  },
  {
    "id": "US-10 CA5",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-10",
    "titulo": "Eliminar proyecto",
    "texto": "Después de la eliminación no queda en el sistema ningún registro asociado al proyecto ni a sus tareas"
  },
  {
    "id": "US-10 CA6",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-10",
    "titulo": "Eliminar proyecto",
    "texto": "La eliminación exitosa devuelve HTTP 204 sin cuerpo"
  },
  {
    "id": "US-10 CA7",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-10",
    "titulo": "Eliminar proyecto",
    "texto": "Eliminar un proyecto inexistente devuelve HTTP 404"
  },
  {
    "id": "US-11 CA1",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-11",
    "titulo": "Agregar/quitar miembros de un proyecto",
    "texto": "Solo el owner puede agregar o quitar miembros; cualquier otro usuario recibe HTTP 403"
  },
  {
    "id": "US-11 CA2",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-11",
    "titulo": "Agregar/quitar miembros de un proyecto",
    "texto": "Los miembros se agregan indicando su email; si no existe un usuario con ese email se devuelve HTTP 404"
  },
  {
    "id": "US-11 CA3",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-11",
    "titulo": "Agregar/quitar miembros de un proyecto",
    "texto": "Agregar un usuario que ya es miembro del proyecto devuelve HTTP 409"
  },
  {
    "id": "US-11 CA4",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-11",
    "titulo": "Agregar/quitar miembros de un proyecto",
    "texto": "El owner no puede quitarse a sí mismo del proyecto (HTTP 400)"
  },
  {
    "id": "US-11 CA5",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-11",
    "titulo": "Agregar/quitar miembros de un proyecto",
    "texto": "Un miembro quitado deja de ver el proyecto en GET /projects"
  },
  {
    "id": "US-11 CA6",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-11",
    "titulo": "Agregar/quitar miembros de un proyecto",
    "texto": "Al quitar un miembro, las tareas que tenía asignadas quedan sin asignado"
  },
  {
    "id": "US-11 CA7",
    "requerimiento": "Épica 2 — Gestión de proyectos",
    "historia": "US-11",
    "titulo": "Agregar/quitar miembros de un proyecto",
    "texto": "Un usuario que ya no es miembro no puede realizar ninguna acción sobre las tareas del proyecto, aunque figurara como asignado (HTTP 403)"
  },
  {
    "id": "US-05 CA1",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-05",
    "titulo": "Crear tarea en un proyecto",
    "texto": "El título es obligatorio, entre 3 y 200 caracteres"
  },
  {
    "id": "US-05 CA2",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-05",
    "titulo": "Crear tarea en un proyecto",
    "texto": "La prioridad acepta solo los valores LOW, MEDIUM, HIGH y CRITICAL"
  },
  {
    "id": "US-05 CA3",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-05",
    "titulo": "Crear tarea en un proyecto",
    "texto": "El estado inicial de toda tarea es siempre TODO, aunque la solicitud incluya otro estado"
  },
  {
    "id": "US-05 CA4",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-05",
    "titulo": "Crear tarea en un proyecto",
    "texto": "Se puede asignar la tarea a un miembro del proyecto al crearla (opcional)"
  },
  {
    "id": "US-05 CA5",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-05",
    "titulo": "Crear tarea en un proyecto",
    "texto": "Solo los miembros del proyecto pueden crear tareas en él (HTTP 403)"
  },
  {
    "id": "US-05 CA6",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-05",
    "titulo": "Crear tarea en un proyecto",
    "texto": "La tarea creada se devuelve con su id generado (HTTP 201)"
  },
  {
    "id": "US-06 CA1",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-06",
    "titulo": "Cambiar estado de una tarea",
    "texto": "Las transiciones válidas son TODO→IN_PROGRESS, IN_PROGRESS→DONE e IN_PROGRESS→TODO"
  },
  {
    "id": "US-06 CA2",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-06",
    "titulo": "Cambiar estado de una tarea",
    "texto": "NO está permitido ir de TODO directamente a DONE"
  },
  {
    "id": "US-06 CA3",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-06",
    "titulo": "Cambiar estado de una tarea",
    "texto": "NO está permitido salir de DONE hacia ningún otro estado"
  },
  {
    "id": "US-06 CA4",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-06",
    "titulo": "Cambiar estado de una tarea",
    "texto": "Una transición inválida devuelve HTTP 422 describiendo el problema"
  },
  {
    "id": "US-06 CA5",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-06",
    "titulo": "Cambiar estado de una tarea",
    "texto": "Solo el asignado a la tarea o un admin del proyecto pueden cambiar el estado"
  },
  {
    "id": "US-06 CA6",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-06",
    "titulo": "Cambiar estado de una tarea",
    "texto": "Quien cambia el estado debe ser además miembro vigente del proyecto (HTTP 403)"
  },
  {
    "id": "US-06 CA7",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-06",
    "titulo": "Cambiar estado de una tarea",
    "texto": "Cada cambio de estado queda registrado en el historial de la tarea con autor y timestamp"
  },
  {
    "id": "US-07 CA1",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-07",
    "titulo": "Filtrar y buscar tareas",
    "texto": "Se puede filtrar por status (TODO, IN_PROGRESS, DONE)"
  },
  {
    "id": "US-07 CA2",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-07",
    "titulo": "Filtrar y buscar tareas",
    "texto": "Se puede filtrar por assignedTo (userId)"
  },
  {
    "id": "US-07 CA3",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-07",
    "titulo": "Filtrar y buscar tareas",
    "texto": "Se puede filtrar por priority"
  },
  {
    "id": "US-07 CA4",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-07",
    "titulo": "Filtrar y buscar tareas",
    "texto": "La búsqueda por texto busca en título y descripción, sin distinguir mayúsculas de minúsculas"
  },
  {
    "id": "US-07 CA5",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-07",
    "titulo": "Filtrar y buscar tareas",
    "texto": "Los filtros son combinables entre sí y se aplican todos simultáneamente"
  },
  {
    "id": "US-07 CA6",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-07",
    "titulo": "Filtrar y buscar tareas",
    "texto": "Si no hay resultados, devuelve un array vacío (no error 404)"
  },
  {
    "id": "US-07 CA7",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-07",
    "titulo": "Filtrar y buscar tareas",
    "texto": "El listado se devuelve paginado: 20 tareas por página por defecto, configurable con limit y offset, con un limit máximo de 100"
  },
  {
    "id": "US-07 CA8",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-07",
    "titulo": "Filtrar y buscar tareas",
    "texto": "La respuesta incluye el total de resultados que cumplen el filtro"
  },
  {
    "id": "US-12 CA1",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-12",
    "titulo": "Editar tarea",
    "texto": "Se pueden editar título, descripción y prioridad"
  },
  {
    "id": "US-12 CA2",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-12",
    "titulo": "Editar tarea",
    "texto": "El título mantiene las reglas de la creación: obligatorio, entre 3 y 200 caracteres"
  },
  {
    "id": "US-12 CA3",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-12",
    "titulo": "Editar tarea",
    "texto": "La prioridad acepta solo los valores LOW, MEDIUM, HIGH y CRITICAL"
  },
  {
    "id": "US-12 CA4",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-12",
    "titulo": "Editar tarea",
    "texto": "Esta historia no cubre el cambio de estado; si la solicitud incluye un estado nuevo, se aplican las reglas de transición definidas en US-06"
  },
  {
    "id": "US-12 CA5",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-12",
    "titulo": "Editar tarea",
    "texto": "Solo los miembros del proyecto al que pertenece la tarea pueden editarla (HTTP 403)"
  },
  {
    "id": "US-12 CA6",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-12",
    "titulo": "Editar tarea",
    "texto": "Los campos ausentes en la solicitud conservan su valor anterior"
  },
  {
    "id": "US-12 CA7",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-12",
    "titulo": "Editar tarea",
    "texto": "Editar una tarea inexistente devuelve HTTP 404"
  },
  {
    "id": "US-13 CA1",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-13",
    "titulo": "Eliminar tarea",
    "texto": "Solo los miembros del proyecto al que pertenece la tarea pueden eliminarla (HTTP 403)"
  },
  {
    "id": "US-13 CA2",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-13",
    "titulo": "Eliminar tarea",
    "texto": "Al eliminar una tarea se eliminan sus comentarios, su historial de estados y sus etiquetas asociadas"
  },
  {
    "id": "US-13 CA3",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-13",
    "titulo": "Eliminar tarea",
    "texto": "La eliminación exitosa devuelve HTTP 204 sin cuerpo"
  },
  {
    "id": "US-13 CA4",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-13",
    "titulo": "Eliminar tarea",
    "texto": "Eliminar una tarea inexistente devuelve HTTP 404"
  },
  {
    "id": "US-13 CA5",
    "requerimiento": "Épica 3 — Gestión de tareas",
    "historia": "US-13",
    "titulo": "Eliminar tarea",
    "texto": "Una tarea en estado DONE también puede eliminarse"
  },
  {
    "id": "US-14 CA1",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-14",
    "titulo": "Asignar tarea a un miembro",
    "texto": "Una tarea solo puede asignarse a un usuario que sea miembro del proyecto; en caso contrario se devuelve HTTP 400"
  },
  {
    "id": "US-14 CA2",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-14",
    "titulo": "Asignar tarea a un miembro",
    "texto": "Una tarea ya asignada puede reasignarse a otro miembro"
  },
  {
    "id": "US-14 CA3",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-14",
    "titulo": "Asignar tarea a un miembro",
    "texto": "Se puede desasignar una tarea enviando el asignado en nulo"
  },
  {
    "id": "US-14 CA4",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-14",
    "titulo": "Asignar tarea a un miembro",
    "texto": "Cualquier miembro del proyecto puede asignar tareas, no solo el owner"
  },
  {
    "id": "US-14 CA5",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-14",
    "titulo": "Asignar tarea a un miembro",
    "texto": "La asignación no modifica el estado de la tarea"
  },
  {
    "id": "US-14 CA6",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-14",
    "titulo": "Asignar tarea a un miembro",
    "texto": "Asignar una tarea inexistente devuelve HTTP 404"
  },
  {
    "id": "US-15 CA1",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-15",
    "titulo": "Etiquetar tareas",
    "texto": "Las etiquetas se guardan normalizadas a minúsculas y sin espacios al inicio ni al final"
  },
  {
    "id": "US-15 CA2",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-15",
    "titulo": "Etiquetar tareas",
    "texto": "Las etiquetas no distinguen mayúsculas de minúsculas: 'Bug', 'BUG' y 'bug' son la misma etiqueta"
  },
  {
    "id": "US-15 CA3",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-15",
    "titulo": "Etiquetar tareas",
    "texto": "Una tarea no puede tener la misma etiqueta más de una vez; volver a agregarla devuelve HTTP 200 y no genera un duplicado"
  },
  {
    "id": "US-15 CA4",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-15",
    "titulo": "Etiquetar tareas",
    "texto": "Cada etiqueta tiene entre 1 y 30 caracteres"
  },
  {
    "id": "US-15 CA5",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-15",
    "titulo": "Etiquetar tareas",
    "texto": "Una tarea admite un máximo de 10 etiquetas; superarlo devuelve HTTP 400"
  },
  {
    "id": "US-15 CA6",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-15",
    "titulo": "Etiquetar tareas",
    "texto": "Quitar una etiqueta que la tarea no tiene devuelve HTTP 404"
  },
  {
    "id": "US-15 CA7",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-15",
    "titulo": "Etiquetar tareas",
    "texto": "Solo los miembros del proyecto pueden etiquetar sus tareas (HTTP 403)"
  },
  {
    "id": "US-16 CA1",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-16",
    "titulo": "Fecha de vencimiento de tarea",
    "texto": "La fecha de vencimiento es un día calendario, sin hora"
  },
  {
    "id": "US-16 CA2",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-16",
    "titulo": "Fecha de vencimiento de tarea",
    "texto": "Se envía y se devuelve en formato ISO 8601 de fecha, por ejemplo '2026-09-15'"
  },
  {
    "id": "US-16 CA3",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-16",
    "titulo": "Fecha de vencimiento de tarea",
    "texto": "La fecha que se devuelve es siempre la misma que se cargó, sin importar la zona horaria del cliente ni la del servidor"
  },
  {
    "id": "US-16 CA4",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-16",
    "titulo": "Fecha de vencimiento de tarea",
    "texto": "La fecha de vencimiento es opcional: una tarea puede no tener vencimiento"
  },
  {
    "id": "US-16 CA5",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-16",
    "titulo": "Fecha de vencimiento de tarea",
    "texto": "Se puede quitar la fecha de vencimiento enviando el campo en nulo"
  },
  {
    "id": "US-16 CA6",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-16",
    "titulo": "Fecha de vencimiento de tarea",
    "texto": "Una fecha con formato inválido devuelve HTTP 400"
  },
  {
    "id": "US-16 CA7",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-16",
    "titulo": "Fecha de vencimiento de tarea",
    "texto": "Se admite cargar una fecha pasada; el sistema no la rechaza y la tarea se considera vencida"
  },
  {
    "id": "US-16 CA8",
    "requerimiento": "Épica 4 — Organización del trabajo del equipo",
    "historia": "US-16",
    "titulo": "Fecha de vencimiento de tarea",
    "texto": "Solo los miembros del proyecto pueden modificar la fecha de vencimiento (HTTP 403)"
  },
  {
    "id": "US-08 CA1",
    "requerimiento": "Épica 5 — Comunicación en tareas",
    "historia": "US-08",
    "titulo": "Comentar en una tarea",
    "texto": "El comentario debe tener entre 1 y 1000 caracteres"
  },
  {
    "id": "US-08 CA2",
    "requerimiento": "Épica 5 — Comunicación en tareas",
    "historia": "US-08",
    "titulo": "Comentar en una tarea",
    "texto": "La validación de longitud se aplica en la API, no solamente en el cliente"
  },
  {
    "id": "US-08 CA3",
    "requerimiento": "Épica 5 — Comunicación en tareas",
    "historia": "US-08",
    "titulo": "Comentar en una tarea",
    "texto": "Al crear el comentario se registra el autor y el timestamp automáticamente"
  },
  {
    "id": "US-08 CA4",
    "requerimiento": "Épica 5 — Comunicación en tareas",
    "historia": "US-08",
    "titulo": "Comentar en una tarea",
    "texto": "Los comentarios se devuelven ordenados por fecha ascendente, del más antiguo al más reciente"
  },
  {
    "id": "US-08 CA5",
    "requerimiento": "Épica 5 — Comunicación en tareas",
    "historia": "US-08",
    "titulo": "Comentar en una tarea",
    "texto": "Solo los miembros del proyecto pueden comentar en sus tareas (HTTP 403)"
  },
  {
    "id": "US-08 CA6",
    "requerimiento": "Épica 5 — Comunicación en tareas",
    "historia": "US-08",
    "titulo": "Comentar en una tarea",
    "texto": "Un usuario puede eliminar sus propios comentarios; eliminar el de otro devuelve HTTP 403"
  },
  {
    "id": "RNF-REN-1",
    "requerimiento": "Requerimientos no funcionales — Rendimiento",
    "historia": null,
    "titulo": "Rendimiento",
    "texto": "Todo endpoint de listado devuelve resultados paginados; ningún endpoint devuelve una colección completa sin límite."
  },
  {
    "id": "RNF-REN-2",
    "requerimiento": "Requerimientos no funcionales — Rendimiento",
    "historia": null,
    "titulo": "Rendimiento",
    "texto": "Con un volumen de 5.000 tareas y 20.000 comentarios, el tiempo de respuesta del listado de tareas (percentil 95) no supera los 500 ms."
  },
  {
    "id": "RNF-REN-3",
    "requerimiento": "Requerimientos no funcionales — Rendimiento",
    "historia": null,
    "titulo": "Rendimiento",
    "texto": "El número de consultas a la base de datos por request no depende de la cantidad de resultados devueltos."
  },
  {
    "id": "RNF-CON-1",
    "requerimiento": "Requerimientos no funcionales — Concurrencia",
    "historia": null,
    "titulo": "Concurrencia",
    "texto": "Dos modificaciones simultáneas sobre la misma tarea no pueden perder cambios: el sistema detecta el conflicto o serializa las escrituras."
  },
  {
    "id": "RNF-CON-2",
    "requerimiento": "Requerimientos no funcionales — Concurrencia",
    "historia": null,
    "titulo": "Concurrencia",
    "texto": "El historial de cambios de estado registra todas las transiciones aplicadas, incluso bajo modificaciones concurrentes."
  },
  {
    "id": "RNF-SEG-1",
    "requerimiento": "Requerimientos no funcionales — Seguridad",
    "historia": null,
    "titulo": "Seguridad",
    "texto": "Toda entrada del usuario se trata como dato y nunca se concatena a una consulta a la base de datos."
  },
  {
    "id": "RNF-SEG-2",
    "requerimiento": "Requerimientos no funcionales — Seguridad",
    "historia": null,
    "titulo": "Seguridad",
    "texto": "Todo endpoint que opera sobre un recurso de un proyecto verifica que el usuario autenticado sea miembro vigente de ese proyecto."
  },
  {
    "id": "RNF-SEG-3",
    "requerimiento": "Requerimientos no funcionales — Seguridad",
    "historia": null,
    "titulo": "Seguridad",
    "texto": "Los mensajes de error no revelan la existencia de cuentas, ni datos de otros usuarios, ni detalles internos del sistema."
  },
  {
    "id": "RNF-SEG-4",
    "requerimiento": "Requerimientos no funcionales — Seguridad",
    "historia": null,
    "titulo": "Seguridad",
    "texto": "Las contraseñas se almacenan con hash y salt; nunca en texto plano ni reversibles."
  },
  {
    "id": "RNF-TRA-1",
    "requerimiento": "Requerimientos no funcionales — Trazabilidad",
    "historia": null,
    "titulo": "Trazabilidad",
    "texto": "Cada criterio de aceptación de este documento debe tener al menos un test automatizado asociado."
  },
  {
    "id": "RNF-TRA-2",
    "requerimiento": "Requerimientos no funcionales — Trazabilidad",
    "historia": null,
    "titulo": "Trazabilidad",
    "texto": "Cada escenario Gherkin de este documento debe ser ejecutable contra la implementación."
  }
];
