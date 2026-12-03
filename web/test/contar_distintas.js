// Conta quantos enunciados DIFERENTES cada tópico consegue gerar (somando os 5 níveis).
// Uso: node web/test/contar_distintas.js [tentativas por nível] [mínimo]
const fs = require('fs'); const path = require('path'); const vm = require('vm');
const ctx = { console, Math }; vm.createContext(ctx);
for (const f of ['math.js', 'base.js', 'banco.js', 'conteudo1.js', 'conteudo2.js', 'conteudo3.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), ctx, { filename: f });
vm.runInContext('this.__T = TOPICS;', ctx);
const N = +(process.argv[2] || 3000), MIN = +(process.argv[3] || 500);
let low = 0;
for (const t of ctx.__T) {
  const s = new Set(); const por = [];
  for (let L = 1; L <= 5; L++) { const sl = new Set(); for (let i = 0; i < N; i++) { const q = t.gen(L, ctx.makeRng(ctx.hashStr(`${t.id}|${L}|c${i}`))); const k = q.html + '|' + (q.ans.o ? [...q.ans.o].sort().join('/') : ''); sl.add(k); s.add(k); } por.push(sl.size); }
  const flag = s.size < MIN ? '  <-- abaixo de ' + MIN : ''; if (flag) low++;
  console.log(t.id.padEnd(14), String(s.size).padStart(6), ' por nível:', por.join(' '), flag);
}
console.log(`tópicos abaixo de ${MIN}: ${low}`); process.exit(low ? 1 : 0);
