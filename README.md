# FINTZI Open Finance Toolkit

[Español](README.es.md) · [Roadmap / Hoja de ruta](docs/ROADMAP.md)

Import a synthetic transactions CSV and export normalized movements and totals by currency.

## Run locally

Requires Node.js 26 LTS or newer. From this repo:

```sh
node src/cli.js examples/transactions.csv summary.json
node --test
```

The output file must be new. Input fields: `date,description,amount,currency`.
Dates use YYYY-MM-DD. Amounts use a dot and at most two decimal places. Currency codes use three letters. Output amounts are decimal strings with two places. CSV supports quoted fields and escaped quotes.

`src/cli.js` handles files and errors. `src/core.js` validates input and generates the result. Examples are synthetic. Licensing is pending an owner decision before public distribution.
