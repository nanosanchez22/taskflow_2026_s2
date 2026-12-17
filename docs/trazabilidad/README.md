# Trazabilidad

[`docs/matriz-trazabilidad.md`](../matriz-trazabilidad.md) se genera con `npm run trazabilidad` a partir de tres archivos:

- `criterios.mjs`: los criterios de aceptación y los requerimientos no funcionales de la spec.
- `mapeo.mjs`: qué criterio cubre cada test, y con qué rol.
- `resultados.json`: la foto de resultados de la última corrida usada.

Sin argumentos, el script usa `resultados.json`. Para actualizar la matriz con corridas nuevas:

```bash
# 1. API, en la zona de los runners (UTC) y en UTC-3
cd server
TZ=UTC npx jest --runInBand --json --outputFile=/tmp/jest-utc.json
TZ=America/Montevideo npx jest --runInBand --json --outputFile=/tmp/jest-utc3.json
cd ..

# 2. E2E: el artefacto playwright-report del run de CI trae test-results/results.json
gh run download <run-id> -n playwright-report -D /tmp/pw

# 3. Generar
npm run trazabilidad -- --jest-ci /tmp/jest-utc.json --jest-utc3 /tmp/jest-utc3.json \
  --playwright /tmp/pw/test-results/results.json --run <run-id>
```

El script falla, y no toca `resultados.json`, si un test del mapeo ya no existe o si un test que corrió no está en el mapeo. Al agregar, renombrar o borrar un test, hay que actualizar `mapeo.mjs`.
