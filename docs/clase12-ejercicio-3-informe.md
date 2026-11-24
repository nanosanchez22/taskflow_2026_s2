# Informe de estado · TaskFlow

24/11/2026 · PR #14 · Fuentes: run 44311449800 de GitHub Actions, Ej. 1b y 2a, matriz de trazabilidad, issues y reportes de hallazgos, seguridad y k6.

## Resumen

Pasan 3 de las 6 etapas del pipeline. Hay 14 defectos abiertos (4 altos), el listado tarda 33 s (p95) con el volumen de la spec y 37 de 113 criterios no tienen test. **Recomendación: no liberar.**

## Métricas

| Métrica | Valor | Qué decisión cambia |
| --- | --- | --- |
| Defectos abiertos por severidad | 4 altos · 7 medios · 3 bajos | Con un defecto alto abierto no se libera |
| Etapas del pipeline en verde | 3 de 6: builds y lint | Cada etapa en rojo es una condición pendiente |
| p95 del listado (5.000 tareas, 20 usuarios) | 33 s, contra 500 ms exigidos | La pantalla principal no es usable con volumen real |

En rojo: tests (89 de 96; los 7 rojos son bugs reales o tests del 2a mal escritos), E2E (24 de 30; los 6 rojos reproducen #4 a #7) y cobertura (cumple el umbral, pero falla por esos tests).

**Descartada: cobertura de líneas (86,75 %).** No anticipó defectos: los de la Clase 5, la inyección y el de permisos están en líneas cubiertas. En el 2a subió 3,3 puntos con 6 de 8 tests nuevos en rojo.

## Defectos abiertos

- **Alta**
  - #4: cualquier usuario autenticado edita tareas ajenas, y un exmiembro que sigue asignado cambia su estado.
  - #7: la fecha de vencimiento vuelve con un día menos en UTC-3.
  - #10: el listado no está paginado.
  - SEC-01: inyección SQL en el buscador.
- **Media**
  - #5 y #6: etiquetas duplicadas o que distinguen mayúsculas.
  - Clase 5: filtros que no se combinan, búsqueda que distingue mayúsculas y contraseña de 7 caracteres.
  - Sin issue, marcados con `it.failing`: se puede pasar de TODO a DONE, y `forgot-password` revela si un email está registrado.
- **Baja**
  - SEC-02: `X-Powered-By` expone Express.
  - Clase 5: los comentarios salen en orden inverso.
  - 2a: se acepta `2026-02-30`.

## Riesgos sin mitigar

- **Seguridad:** la inyección SQL no tiene test.
- **Falso verde:** en UTC los tests de API de #7 pasan (solo lo detecta el E2E), y los 2 bugs con `it.failing` se ven en verde.
- **El pipeline no bloquea:** `main` no está protegida y un PR en rojo se puede mergear.
- **Huecos:** la matriz muestra 37 criterios sin test, entre ellos el bloqueo de cuenta y la recuperación de contraseña.

## Recomendación: no liberar

Para reevaluar la decisión hace falta:

1. Corregir #4, #7, #10 y SEC-01, cada uno con su test de regresión, y abrir issues para los defectos que no tienen.
2. Medir con k6 hasta que el p95 sea de 500 ms o menos.
3. Llevar el pipeline a verde, correr los tests de API en UTC-3 y proteger `main`.
