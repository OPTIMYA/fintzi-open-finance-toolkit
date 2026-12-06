# FINTZI Open Finance Toolkit

[English](README.md) · [Hoja de ruta](docs/ROADMAP.md)

Importa un CSV sintético de movimientos y exporta los movimientos normalizados y totales por moneda.

## Cómo probarlo

Requiere Node.js 26 LTS o posterior. Desde este repositorio:

```sh
node src/cli.js examples/transactions.csv summary.json
node --test
```

El archivo de salida debe ser nuevo. Campos de entrada: `date,description,amount,currency`.
Las fechas usan AAAA-MM-DD. Los montos usan punto y hasta dos decimales. Los códigos de moneda tienen tres letras. Los montos de salida son cadenas con dos decimales. El CSV admite campos entre comillas y comillas escapadas.

`src/cli.js` maneja archivos y errores. `src/core.js` valida los datos y genera el resultado. Los ejemplos son sintéticos. La licencia queda pendiente de decisión antes de distribuir el proyecto.
