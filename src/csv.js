export function parseCsv(input) {
  const source = input.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const rows = [];
  let row = [];
  let field = '';
  let state = 'start';
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (state === 'quoted') {
      if (char === '"' && source[i + 1] === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        state = 'closed';
      } else {
        field += char;
      }
    } else if (char === ',' || char === '\n') {
      row.push(field);
      field = '';
      state = 'start';
      if (char === '\n') {
        if (row.length !== 1 || row[0] !== '') rows.push(row);
        row = [];
      }
    } else if (char === '"' && state === 'start') {
      state = 'quoted';
    } else if (char === '"' || state === 'closed') {
      throw new Error('Invalid CSV quote at character ' + (i + 1));
    } else {
      field += char;
      state = 'plain';
    }
  }
  if (state === 'quoted') throw new Error('Unclosed CSV quote');
  if (row.length || state !== 'start') rows.push([...row, field]);
  return rows;
}
