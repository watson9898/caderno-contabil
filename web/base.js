// ===== Caderno Contábil — base do conteúdo =====
// Módulos, construtores de resposta, formatação de dinheiro, catálogo de contas e banco de questões teóricas.
'use strict';
const TOPICS = [];
const GUIA = {};
const MODULES = [
  { id: 'm1', title: 'Módulo 1 · Patrimônio e fundamentos' },
  { id: 'm2', title: 'Módulo 2 · Escrituração (débito e crédito)' },
  { id: 'm3', title: 'Módulo 3 · Operações com mercadorias' },
  { id: 'm4', title: 'Módulo 4 · Demonstrações contábeis' },
  { id: 'm5', title: 'Módulo 5 · Ajustes, imobilizado e folha' },
  { id: 'm6', title: 'Módulo 6 · Matemática financeira' },
  { id: 'm7', title: 'Módulo 7 · Análise das demonstrações' },
  { id: 'm8', title: 'Módulo 8 · Custos e contabilidade gerencial' },
  { id: 'm9', title: 'Módulo 9 · Tributos e profissão contábil' },
];
// cada tópico traz o guia junto (formulário, como usar, roteiro por nível)
function topic(t) { TOPICS.push(t); if (t.guia) GUIA[t.id] = t.guia; }
const A = {
  num: (v, lab) => ({ t: 'num', v, lab }),
  fields: (f, unordered = false) => ({ t: 'fields', f, unordered }),
  choice: (R, opts, correct) => { const idx = R.shuffle(opts.map((_, i) => i)); return { t: 'choice', o: idx.map(i => opts[i]), c: idx.indexOf(correct) }; },
};

// ---------- números e dinheiro ----------
const r2 = x => Math.round((x + (x >= 0 ? 1e-9 : -1e-9)) * 100) / 100;
const r4 = x => Math.round((x + (x >= 0 ? 1e-12 : -1e-12)) * 10000) / 10000;
function milhar(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
function brl(x) {              // R$ 1.234,56
  const v = r2(x); const neg = v < 0; const a = Math.abs(v);
  const int = Math.floor(a + 1e-9); const cents = Math.round((a - int) * 100);
  return `${neg ? '−' : ''}R$&nbsp;${milhar(int)},${String(cents).padStart(2, '0')}`;
}
function num(x, d = 2) {       // 1.234,5 (sem R$)
  const v = Math.round(x * 10 ** d) / 10 ** d; const neg = v < 0; const a = Math.abs(v);
  let [i, f] = a.toFixed(d).split('.'); f = (f || '').replace(/0+$/, '');
  return (neg ? '−' : '') + milhar(i) + (f ? ',' + f : '');
}
const pct = (x, d = 2) => num(x, d) + '%';
// dinheiro "redondo": múltiplo de step entre lo e hi
const money = (R, lo, hi, step = 100) => R.i(Math.ceil(lo / step), Math.floor(hi / step)) * step;
// tabela simples: linhas [rótulo, valor]
function tab(rows, head) {
  return `<div class="tbl-wrap"><table class="tbl">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, k) => `<td${k ? ' class="v"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
}
// razonete (conta T)
function razonete(nome, deb, cred) {
  const n = Math.max(deb.length, cred.length, 1);
  let rows = ''; for (let k = 0; k < n; k++) rows += `<tr><td>${deb[k] != null ? brl(deb[k]) : ''}</td><td>${cred[k] != null ? brl(cred[k]) : ''}</td></tr>`;
  return `<div class="tbl-wrap"><table class="tconta"><tr><th colspan="2">${nome}</th></tr><tr class="dc"><td>Débito</td><td>Crédito</td></tr>${rows}</table></div>`;
}
const soma = a => a.reduce((s, x) => s + x, 0);

// ---------- catálogo de contas ----------
// [nome, grupo, natureza, subgrupo]  grupo: AC, ANC, PC, PNC, PL, REC, DESP   natureza: D (devedora) / C (credora)
const CONTAS = [
  ['Caixa', 'AC', 'D', 'Disponível'], ['Bancos conta movimento', 'AC', 'D', 'Disponível'], ['Aplicações de liquidez imediata', 'AC', 'D', 'Disponível'],
  ['Clientes (duplicatas a receber)', 'AC', 'D', 'Créditos'], ['Mercadorias em estoque', 'AC', 'D', 'Estoques'], ['ICMS a recuperar', 'AC', 'D', 'Tributos a recuperar'],
  ['Seguros a vencer (despesa antecipada)', 'AC', 'D', 'Despesas antecipadas'], ['Adiantamento a fornecedores', 'AC', 'D', 'Créditos'],
  ['Empréstimos a sócios (longo prazo)', 'ANC', 'D', 'Realizável a longo prazo'], ['Clientes a receber em 3 anos', 'ANC', 'D', 'Realizável a longo prazo'],
  ['Participação em empresa coligada', 'ANC', 'D', 'Investimentos'], ['Obras de arte (não usadas na atividade)', 'ANC', 'D', 'Investimentos'],
  ['Veículos', 'ANC', 'D', 'Imobilizado'], ['Máquinas e equipamentos', 'ANC', 'D', 'Imobilizado'], ['Móveis e utensílios', 'ANC', 'D', 'Imobilizado'],
  ['Terrenos (usados pela empresa)', 'ANC', 'D', 'Imobilizado'], ['Marcas e patentes', 'ANC', 'D', 'Intangível'], ['Softwares adquiridos', 'ANC', 'D', 'Intangível'],
  ['Fornecedores', 'PC', 'C', 'Obrigações'], ['Salários a pagar', 'PC', 'C', 'Obrigações trabalhistas'], ['ICMS a recolher', 'PC', 'C', 'Obrigações fiscais'],
  ['Empréstimos bancários (até 12 meses)', 'PC', 'C', 'Empréstimos'], ['Dividendos a pagar', 'PC', 'C', 'Obrigações'], ['Adiantamento de clientes', 'PC', 'C', 'Obrigações'],
  ['Financiamentos (vencem em 4 anos)', 'PNC', 'C', 'Empréstimos de longo prazo'], ['Debêntures a pagar (longo prazo)', 'PNC', 'C', 'Empréstimos de longo prazo'],
  ['Capital social', 'PL', 'C', 'Capital'], ['Reserva legal', 'PL', 'C', 'Reservas de lucros'], ['Reservas de capital', 'PL', 'C', 'Reservas de capital'],
  ['Receita de vendas', 'REC', 'C', 'Receita'], ['Receita de serviços', 'REC', 'C', 'Receita'], ['Receita de juros', 'REC', 'C', 'Receita financeira'],
  ['Despesa de salários', 'DESP', 'D', 'Despesa'], ['Despesa de aluguel', 'DESP', 'D', 'Despesa'], ['Despesa de energia', 'DESP', 'D', 'Despesa'],
  ['Despesa de juros', 'DESP', 'D', 'Despesa financeira'], ['Despesa de depreciação', 'DESP', 'D', 'Despesa'],
];
// contas redutoras (retificadoras): natureza contrária ao grupo onde aparecem
const REDUTORAS = [
  ['Depreciação acumulada', 'ANC', 'C', 'reduz o Imobilizado'], ['Amortização acumulada', 'ANC', 'C', 'reduz o Intangível'],
  ['Perdas estimadas com créditos de liquidação duvidosa (PECLD)', 'AC', 'C', 'reduz Clientes'],
  ['Capital a integralizar', 'PL', 'D', 'reduz o Capital social'], ['Ações em tesouraria', 'PL', 'D', 'reduz o PL'], ['Prejuízos acumulados', 'PL', 'D', 'reduz o PL'],
  ['Devoluções de vendas', 'REC', 'D', 'reduz a receita bruta'], ['Encargos financeiros a transcorrer', 'PC', 'D', 'reduz Empréstimos/Duplicatas a pagar'],
];
const GRUPO_NOME = { AC: 'Ativo circulante', ANC: 'Ativo não circulante', PC: 'Passivo circulante', PNC: 'Passivo não circulante', PL: 'Patrimônio líquido', REC: 'Receita (resultado)', DESP: 'Despesa (resultado)' };

// ---------- banco de questões teóricas ----------
// itens: [nível, pergunta, certa, errada1, errada2, errada3, explicação]
function quiz(bank, hint) {
  return function (L, R) {
    let pool = bank.filter(q => q[0] === L); if (pool.length < 2) pool = bank.filter(q => q[0] <= L);
    const [, q, ok, w1, w2, w3, why] = R.pick(pool);
    const opts = [ok, w1, w2, w3].filter(Boolean);
    return { html: q, ans: A.choice(R, opts, 0), hint: hint || 'Elimine primeiro as opções que você tem certeza que estão erradas.', steps: [why, `Resposta: <b>${ok}</b>`] };
  };
}

// ---------- teoria em grande volume ----------
// B.q = perguntas diretas [nível, pergunta, certa, [erradas…], explicação]
// B.v / B.f = afirmações verdadeiras / falsas [nível, texto, explicação]
// Cada chamada monta: pergunta direta (3 erradas sorteadas entre as possíveis), "assinale a CORRETA" ou "assinale a INCORRETA".
function teoria(B, hint) {
  const ate = (arr, L) => arr.filter(x => x[0] <= L);
  const chave = (arr, L, R) => { const p = arr.filter(x => x[0] === L); return R.pick(p.length && R.f() < 0.7 ? p : ate(arr, L)); };
  return function (L, R) {
    const qs = B.q.filter(x => x[0] === L), m = R.f();
    if (m < 0.45 && qs.length) {
      const [, q, ok, ws, why] = R.pick(qs);
      return { html: q, ans: A.choice(R, [ok, ...R.shuffle(ws).slice(0, 3)], 0), hint: hint || 'Elimine primeiro as opções que você tem certeza que estão erradas.', steps: [why, `Resposta: <b>${ok}</b>`] };
    }
    const correta = m < 0.75, alvo = chave(correta ? B.v : B.f, L, R);
    const resto = R.shuffle(ate(correta ? B.f : B.v, L)).slice(0, 3);
    return { html: `Assinale a afirmativa <b>${correta ? 'CORRETA' : 'INCORRETA'}</b>:`, ans: A.choice(R, [alvo[1], ...resto.map(x => x[1])], 0),
      hint: correta ? 'Só uma frase está certa. Procure o erro escondido em cada uma das outras.' : 'Três frases estão certas. Ache a que tem um erro.',
      steps: [`${correta ? '✔' : '✘'} <b>${alvo[1]}</b> — ${alvo[2]}`, ...resto.map(x => `${correta ? '✘' : '✔'} ${x[1]} — ${x[2]}`)] };
  };
}
// "Qual destes é …?": 1 item da categoria pedida + 3 de outras categorias
function qualDestes(R, lista, cat, rotulo, catOf = x => x[1]) {
  const certo = R.pick(lista.filter(x => catOf(x) === cat)), outros = R.shuffle(lista.filter(x => catOf(x) !== cat)).slice(0, 3);
  return { html: `Qual destes itens é <b>${rotulo}</b>?`, ans: A.choice(R, [certo[0], ...outros.map(o => o[0])], 0),
    hint: 'Classifique cada opção; só uma pertence à categoria pedida.', steps: [`${certo[0]} → <b>${rotulo}</b>`, ...outros.map(o => `${o[0]} → ${catOf(o)}`)] };
}
