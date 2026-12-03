// ===== Conteúdo — Módulos 7 a 9 (análise, custos, tributos e profissão) =====
'use strict';

// =================== MÓDULO 7 · ANÁLISE DAS DEMONSTRAÇÕES ===================
function balancoAnalise(R) {
  const disp = money(R, 5000, 60000), cli = money(R, 10000, 90000), est = money(R, 10000, 90000), rlp = money(R, 0, 40000), imob = money(R, 50000, 300000, 1000);
  const AC = disp + cli + est, pc = money(R, AC * 0.4, AC * 1.3, 500), pnc = money(R, 10000, 150000, 1000), AT = AC + rlp + imob, PL = AT - pc - pnc;
  if (PL <= 0) return balancoAnalise(R);
  return { disp, cli, est, rlp, imob, AC, pc, pnc, AT, PL };
}
topic({ id: 'liquidez', mod: 'm7', title: 'Índices de liquidez',
  lesson: `<p>Os índices de <b>liquidez</b> medem a capacidade de pagar as dívidas:</p>
  <table class="tbl"><tr><td><b>Corrente</b></td><td>AC ÷ PC</td></tr><tr><td><b>Seca</b></td><td>(AC − Estoques) ÷ PC</td></tr>
  <tr><td><b>Imediata</b></td><td>Disponível ÷ PC</td></tr><tr><td><b>Geral</b></td><td>(AC + RLP) ÷ (PC + PNC)</td></tr></table>
  <p class="rule">Leitura: quanto a empresa tem de recursos para cada R$ 1,00 de dívida. Acima de 1 → cobre; abaixo de 1 → não cobre.</p>
  <p class="ex">AC 150.000; PC 100.000 → liquidez corrente 1,50: tem R$ 1,50 para cada R$ 1,00 de dívida de curto prazo.</p>`,
  gen(L, R) {
    const b = balancoAnalise(R);
    const html = `Dados:${tab([['Disponível', brl(b.disp)], ['Clientes', brl(b.cli)], ['Estoques', brl(b.est)], ['Realizável a longo prazo', brl(b.rlp)], ['Imobilizado', brl(b.imob)], ['Passivo circulante', brl(b.pc)], ['Passivo não circulante', brl(b.pnc)]])}`;
    if (L === 1) return { html: html + 'Liquidez <b>corrente</b>? (2 casas)', ans: A.num(r2(b.AC / b.pc)), hint: 'AC ÷ PC (AC = disponível + clientes + estoques).', steps: [`AC = ${brl(b.AC)}`, `${brl(b.AC)} ÷ ${brl(b.pc)} = <b>${num(b.AC / b.pc)}</b>`] };
    if (L === 2) return { html: html + 'Liquidez <b>seca</b>? (2 casas)', ans: A.num(r2((b.AC - b.est) / b.pc)), hint: '(AC − estoques) ÷ PC.', steps: [`${brl(b.AC - b.est)} ÷ ${brl(b.pc)} = <b>${num((b.AC - b.est) / b.pc)}</b>`] };
    if (L === 3) return { html: html + 'Liquidez <b>imediata</b>? (2 casas)', ans: A.num(r2(b.disp / b.pc)), hint: 'Disponível ÷ PC.', steps: [`${brl(b.disp)} ÷ ${brl(b.pc)} = <b>${num(b.disp / b.pc)}</b>`] };
    if (L === 4) return { html: html + 'Liquidez <b>geral</b>? (2 casas)', ans: A.num(r2((b.AC + b.rlp) / (b.pc + b.pnc))), hint: '(AC + RLP) ÷ (PC + PNC).', steps: [`${brl(b.AC + b.rlp)} ÷ ${brl(b.pc + b.pnc)} = <b>${num((b.AC + b.rlp) / (b.pc + b.pnc))}</b>`] };
    const alvo = R.pick([1.2, 1.5, 2]), pc = money(R, 20000, 200000, 1000);
    return { html: `O passivo circulante é ${brl(pc)}. Qual o ativo circulante mínimo para a liquidez corrente ser ${num(alvo)}?`, ans: A.num(r2(pc * alvo)), hint: 'AC = LC × PC.', steps: [`${num(alvo)} × ${brl(pc)} = <b>${brl(r2(pc * alvo))}</b>`] };
  },
  guia: { f: [['AC ÷ PC', 'liquidez corrente', 'curto prazo'], ['(AC − estoques) ÷ PC', 'liquidez seca', 'sem depender de vender o estoque'], ['disponível ÷ PC', 'liquidez imediata', 'só dinheiro'],
    ['(AC + RLP) ÷ (PC + PNC)', 'liquidez geral', 'curto + longo prazo'], ['índice > 1', 'cobre as dívidas', 'leitura']],
    how: 'Monte o numerador (quanto tem) e o denominador (quanto deve) do índice pedido; divida e arredonde para 2 casas.',
    lv: [['Corrente', 'Some o AC.|÷ PC.'], ['Seca', 'Tire os estoques do AC.'], ['Imediata', 'Só o disponível.'], ['Geral', 'Inclua o longo prazo dos dois lados.'], ['Problema inverso', 'AC = índice × PC.']] } });

topic({ id: 'endivid', mod: 'm7', title: 'Endividamento e estrutura de capital',
  lesson: `<table class="tbl"><tr><td><b>Participação de capital de terceiros</b></td><td>(PC + PNC) ÷ PL × 100</td></tr>
  <tr><td><b>Endividamento geral</b></td><td>(PC + PNC) ÷ Ativo total × 100</td></tr>
  <tr><td><b>Composição do endividamento</b></td><td>PC ÷ (PC + PNC) × 100</td></tr>
  <tr><td><b>Imobilização do PL</b></td><td>(Investimentos + Imobilizado + Intangível) ÷ PL × 100</td></tr></table>
  <p class="rule">Para esses índices, em geral, <b>quanto menor, melhor</b> (menos dependência de terceiros, dívidas mais longas, menos PL preso no imobilizado).</p>`,
  gen(L, R) {
    const b = balancoAnalise(R), PT = b.pc + b.pnc;
    const html = `Dados:${tab([['Ativo total', brl(b.AT)], ['Imobilizado', brl(b.imob)], ['Passivo circulante', brl(b.pc)], ['Passivo não circulante', brl(b.pnc)], ['Patrimônio líquido', brl(b.PL)]])}`;
    if (L === 1) return { html: html + 'Participação de capital de terceiros (%, 2 casas)?', ans: A.num(r2(PT / b.PL * 100)), hint: '(PC + PNC) ÷ PL × 100.', steps: [`${brl(PT)} ÷ ${brl(b.PL)} × 100 = <b>${pct(PT / b.PL * 100)}</b>`] };
    if (L === 2) return { html: html + 'Endividamento geral (%, 2 casas)?', ans: A.num(r2(PT / b.AT * 100)), hint: '(PC + PNC) ÷ Ativo × 100.', steps: [`${brl(PT)} ÷ ${brl(b.AT)} × 100 = <b>${pct(PT / b.AT * 100)}</b>`] };
    if (L === 3) return { html: html + 'Composição do endividamento (%, 2 casas)?', ans: A.num(r2(b.pc / PT * 100)), hint: 'PC ÷ (PC + PNC) × 100.', steps: [`${brl(b.pc)} ÷ ${brl(PT)} × 100 = <b>${pct(b.pc / PT * 100)}</b>`] };
    if (L === 4) return { html: html + 'Imobilização do patrimônio líquido (%, 2 casas)?', ans: A.num(r2(b.imob / b.PL * 100)), hint: 'Imobilizado ÷ PL × 100.', steps: [`${brl(b.imob)} ÷ ${brl(b.PL)} × 100 = <b>${pct(b.imob / b.PL * 100)}</b>`] };
    const pct1 = R.pick([40, 50, 60, 75, 80]), PL = money(R, 50000, 500000, 1000);
    return { html: `O PL é ${brl(PL)} e a participação de capital de terceiros é ${pct1}%. Qual o ativo total?`, ans: A.num(r2(PL * (1 + pct1 / 100))), hint: 'Capital de terceiros = % × PL. Ativo = terceiros + PL.', steps: [`Terceiros = ${pct1}% × ${brl(PL)} = ${brl(r2(PL * pct1 / 100))}`, `Ativo = <b>${brl(r2(PL * (1 + pct1 / 100)))}</b>`] };
  },
  guia: { f: [['(PC + PNC) ÷ PL', 'participação de capital de terceiros', 'quanto de terceiros para cada R$ 1 próprio'], ['(PC + PNC) ÷ AT', 'endividamento geral', 'parte do ativo financiada por dívidas'],
    ['PC ÷ (PC + PNC)', 'composição do endividamento', 'quanto da dívida é de curto prazo'], ['(Inv. + Imob. + Intang.) ÷ PL', 'imobilização do PL', 'PL preso em ativos fixos'], ['AT = PT + PL', 'equação patrimonial', 'problema inverso']],
    how: 'Escreva PT = PC + PNC antes de tudo; quase todos os índices usam esse total.',
    lv: [['Participação de terceiros', 'PT ÷ PL × 100.'], ['Endividamento geral', 'PT ÷ AT × 100.'], ['Composição', 'PC ÷ PT × 100.'], ['Imobilização do PL', 'Imobilizado ÷ PL × 100.'], ['Problema inverso', 'PT = % × PL; AT = PT + PL.']] } });

topic({ id: 'rentab', mod: 'm7', title: 'Rentabilidade: margens, ROA e ROE',
  lesson: `<table class="tbl"><tr><td><b>Margem bruta</b></td><td>Lucro bruto ÷ Receita líquida</td></tr><tr><td><b>Margem líquida</b></td><td>Lucro líquido ÷ Receita líquida</td></tr>
  <tr><td><b>Giro do ativo</b></td><td>Receita líquida ÷ Ativo total</td></tr><tr><td><b>ROA</b> (rentabilidade do ativo)</td><td>Lucro líquido ÷ Ativo total</td></tr>
  <tr><td><b>ROE</b> (rentabilidade do PL)</td><td>Lucro líquido ÷ PL</td></tr></table>
  <p class="rule">Fórmula DuPont: <b>ROA = margem líquida × giro do ativo</b>.</p>
  <p class="ex">RL 500.000; LL 50.000; Ativo 400.000 → margem 10%; giro 1,25; ROA = 10% × 1,25 = 12,5%.</p>`,
  gen(L, R) {
    const RL = money(R, 100000, 900000, 1000), LB = r2(RL * R.pick([0.25, 0.3, 0.35, 0.4, 0.45])), LL = r2(RL * R.pick([0.04, 0.05, 0.08, 0.1, 0.12, 0.15])), AT = money(R, 100000, 900000, 1000), PL = money(R, AT * 0.3, AT * 0.8, 1000);
    const html = `Receita líquida ${brl(RL)}; lucro bruto ${brl(LB)}; lucro líquido ${brl(LL)}; ativo total ${brl(AT)}; PL ${brl(PL)}.`;
    if (L === 1) return { html: html + ' Margem líquida (%, 2 casas)?', ans: A.num(r2(LL / RL * 100)), hint: 'LL ÷ RL × 100.', steps: [`<b>${pct(LL / RL * 100)}</b>`] };
    if (L === 2) return { html: html + ' Giro do ativo (2 casas)?', ans: A.num(r2(RL / AT)), hint: 'RL ÷ AT.', steps: [`${brl(RL)} ÷ ${brl(AT)} = <b>${num(RL / AT)}</b>`] };
    if (L === 3) return { html: html + ' ROA (%, 2 casas)?', ans: A.num(r2(LL / AT * 100)), hint: 'LL ÷ AT × 100.', steps: [`<b>${pct(LL / AT * 100)}</b>`] };
    if (L === 4) return { html: html + ' ROE (%, 2 casas)?', ans: A.num(r2(LL / PL * 100)), hint: 'LL ÷ PL × 100.', steps: [`<b>${pct(LL / PL * 100)}</b>`] };
    const ml = R.i(3, 20), g = R.i(5, 30) / 10;
    return { html: `Margem líquida de ${ml}% e giro do ativo de ${num(g)}. Qual o ROA (%)? `, ans: A.num(r2(ml * g)), hint: 'DuPont: ROA = margem × giro.', steps: [`${ml}% × ${num(g)} = <b>${pct(ml * g)}</b>`] };
  },
  guia: { f: [['LB ÷ RL', 'margem bruta', 'ganho sobre a venda antes das despesas'], ['LL ÷ RL', 'margem líquida', 'quanto sobra de cada venda'], ['RL ÷ AT', 'giro do ativo', 'vezes que o ativo "vira" vendas'],
    ['LL ÷ AT', 'ROA', 'retorno sobre o ativo'], ['LL ÷ PL', 'ROE', 'retorno para os sócios'], ['ROA = margem × giro', 'DuPont', 'decompor o ROA']],
    how: 'Escolha numerador (qual lucro?) e denominador (receita, ativo ou PL) pelo nome do índice.',
    lv: [['Margem líquida', 'LL ÷ RL.'], ['Giro', 'RL ÷ AT.'], ['ROA', 'LL ÷ AT.'], ['ROE', 'LL ÷ PL.'], ['DuPont', 'Margem × giro.']] } });

topic({ id: 'ahav', mod: 'm7', title: 'Análise horizontal e vertical',
  lesson: `<p><b>Análise vertical (AV)</b>: quanto cada item representa de um total no <b>mesmo ano</b> (no BP, sobre o ativo total; na DRE, sobre a receita líquida).</p>
  <p class="rule">AV = item ÷ base × 100</p>
  <p><b>Análise horizontal (AH)</b>: evolução de um item <b>ao longo dos anos</b>.</p>
  <p class="rule">AH (variação) = (ano atual ÷ ano base − 1) × 100. &nbsp; Número-índice = ano atual ÷ ano base × 100.</p>
  <p class="ex">Vendas 200.000 → 250.000: AH = (250 ÷ 200 − 1) × 100 = <b>25%</b>; índice = 125.</p>`,
  gen(L, R) {
    const base = money(R, 50000, 900000, 1000), item = money(R, base * 0.05, base * 0.7, 500), a1 = money(R, 20000, 500000, 1000), a2 = r2(a1 * R.pick([0.8, 0.9, 1.1, 1.2, 1.25, 1.5, 1.75]));
    if (L === 1) return { html: `Ativo total ${brl(base)}; Estoques ${brl(item)}. AV dos estoques (%, 2 casas)?`, ans: A.num(r2(item / base * 100)), hint: 'Item ÷ total × 100.', steps: [`<b>${pct(item / base * 100)}</b>`] };
    if (L === 2) return { html: `Vendas: ano 1 ${brl(a1)}; ano 2 ${brl(a2)}. AH (variação %) do ano 2 sobre o ano 1? (queda com −)`, ans: A.num(r2((a2 / a1 - 1) * 100)), hint: '(ano 2 ÷ ano 1 − 1) × 100. Queda dá negativo.', steps: [`<b>${pct((a2 / a1 - 1) * 100)}</b>`] };
    if (L === 3) return { html: `Vendas: ano 1 ${brl(a1)}; ano 2 ${brl(a2)}. Número-índice do ano 2 (ano 1 = 100)?`, ans: A.num(r2(a2 / a1 * 100)), hint: 'ano 2 ÷ ano 1 × 100.', steps: [`<b>${num(a2 / a1 * 100)}</b>`] };
    if (L === 4) { const av = R.pick([12, 15, 20, 25, 35, 40]); return { html: `Na DRE, o CMV representa ${av}% da receita líquida de ${brl(base)}. Qual o valor do CMV?`, ans: A.num(r2(base * av / 100)), hint: 'Item = AV × base.', steps: [`${av}% × ${brl(base)} = <b>${brl(r2(base * av / 100))}</b>`] }; }
    const inf = R.pick([4, 5, 6, 10]), real = r2(((a2 / a1) / (1 + inf / 100) - 1) * 100);
    return { html: `Vendas: ano 1 ${brl(a1)}; ano 2 ${brl(a2)}. Inflação do período ${inf}%. Variação <b>real</b> das vendas (%, 2 casas; queda com −)?`, ans: A.num(real), hint: '(ano2 ÷ ano1) ÷ (1 + inflação) − 1.', steps: [`${num(a2 / a1, 4)} ÷ ${num(1 + inf / 100, 2)} − 1 = <b>${pct(real)}</b>`] };
  },
  guia: { f: [['item ÷ base × 100', 'análise vertical (AV)', 'mesmo ano'], ['(atual ÷ base − 1) × 100', 'análise horizontal (variação %)', 'entre anos'], ['atual ÷ base × 100', 'número-índice', 'base = 100'],
    ['AV × base', 'valor do item', 'problema inverso'], ['(atual ÷ base) ÷ (1 + inflação) − 1', 'variação real', 'tirar a inflação']],
    how: 'Vertical compara com o TOTAL do mesmo ano; horizontal compara com o MESMO item em outro ano.',
    lv: [['AV', 'Item ÷ total.'], ['AH variação', 'Atual ÷ base − 1.'], ['Número-índice', 'Atual ÷ base × 100.'], ['Inverso da AV', '% × base.'], ['AH real', 'Divida pelo fator da inflação.']] } });

topic({ id: 'prazos', mod: 'm7', title: 'Prazos médios e ciclos',
  lesson: `<p>Usando ano comercial de <b>360 dias</b>:</p>
  <table class="tbl"><tr><td><b>PMRE</b> (renovação de estoques)</td><td>Estoque médio ÷ CMV × 360</td></tr>
  <tr><td><b>PMRV</b> (recebimento de vendas)</td><td>Clientes médio ÷ Vendas brutas × 360</td></tr>
  <tr><td><b>PMPC</b> (pagamento de compras)</td><td>Fornecedores médio ÷ Compras × 360</td></tr></table>
  <p class="rule">Ciclo operacional = PMRE + PMRV. &nbsp; Ciclo financeiro (de caixa) = PMRE + PMRV − PMPC.</p>
  <p>Ciclo financeiro alto = a empresa precisa financiar o giro por mais tempo.</p>`,
  gen(L, R) {
    const cmv = R.i(2, 20) * 36000, ven = R.i(3, 30) * 36000, com = R.i(2, 20) * 36000;
    const pre = R.pick([15, 18, 20, 24, 30, 36, 40, 45, 48, 50, 60, 72, 75, 80, 90, 100, 120]), prv = R.pick([15, 18, 20, 24, 28, 30, 35, 36, 40, 42, 45, 50, 60, 72, 90]), ppc = R.pick([10, 15, 20, 25, 28, 30, 35, 40, 45, 50, 60, 75, 90]);
    const est = cmv * pre / 360, cli = ven * prv / 360, forn = com * ppc / 360;
    if (L === 1) return { html: `Estoque médio ${brl(est)}; CMV anual ${brl(cmv)}. PMRE (dias)?`, ans: A.num(pre), hint: 'Estoque ÷ CMV × 360.', steps: [`${brl(est)} ÷ ${brl(cmv)} × 360 = <b>${pre} dias</b>`] };
    if (L === 2) return { html: `Clientes médio ${brl(cli)}; vendas anuais ${brl(ven)}. PMRV (dias)?`, ans: A.num(prv), hint: 'Clientes ÷ vendas × 360.', steps: [`<b>${prv} dias</b>`] };
    if (L === 3) return { html: `Fornecedores médio ${brl(forn)}; compras anuais ${brl(com)}. PMPC (dias)?`, ans: A.num(ppc), hint: 'Fornecedores ÷ compras × 360.', steps: [`<b>${ppc} dias</b>`] };
    if (L === 4) return { html: `PMRE = ${pre} dias; PMRV = ${prv} dias. Ciclo operacional (dias)?`, ans: A.num(pre + prv), hint: 'PMRE + PMRV.', steps: [`<b>${pre + prv} dias</b>`] };
    return { html: `Estoque médio ${brl(est)}, CMV ${brl(cmv)}; clientes médio ${brl(cli)}, vendas ${brl(ven)}; fornecedores médio ${brl(forn)}, compras ${brl(com)}. Ciclo financeiro (dias)?`, ans: A.num(pre + prv - ppc), hint: 'Calcule os três prazos; CF = PMRE + PMRV − PMPC.', steps: [`PMRE = ${pre}; PMRV = ${prv}; PMPC = ${ppc}`, `CF = <b>${pre + prv - ppc} dias</b>`] };
  },
  guia: { f: [['estoque ÷ CMV × 360', 'PMRE', 'dias para vender o estoque'], ['clientes ÷ vendas × 360', 'PMRV', 'dias para receber'], ['fornecedores ÷ compras × 360', 'PMPC', 'dias para pagar'],
    ['PMRE + PMRV', 'ciclo operacional', 'da compra ao recebimento'], ['PMRE + PMRV − PMPC', 'ciclo financeiro', 'tempo que a empresa financia o giro']],
    how: 'Cada prazo é saldo médio ÷ fluxo anual × 360. Cuidado com o par certo: estoque com CMV, clientes com vendas, fornecedores com compras.',
    lv: [['PMRE', 'Estoque ÷ CMV × 360.'], ['PMRV', 'Clientes ÷ vendas × 360.'], ['PMPC', 'Fornecedores ÷ compras × 360.'], ['Ciclo operacional', 'PMRE + PMRV.'], ['Ciclo financeiro', 'Os três prazos.|CO − PMPC.']] } });

// =================== MÓDULO 8 · CUSTOS ===================
const GASTOS = [
  ['Matéria-prima consumida na produção', 'Custo', 'Variável', 'Direto'], ['Salário dos operários que montam o produto', 'Custo', 'Variável', 'Direto'],
  ['Embalagem do produto fabricado', 'Custo', 'Variável', 'Direto'], ['Salário do supervisor da fábrica', 'Custo', 'Fixo', 'Indireto'],
  ['Aluguel do galpão da fábrica', 'Custo', 'Fixo', 'Indireto'], ['Depreciação das máquinas da fábrica (linear)', 'Custo', 'Fixo', 'Indireto'],
  ['Energia elétrica da fábrica (medidor geral)', 'Custo', 'Variável', 'Indireto'], ['Seguro da fábrica', 'Custo', 'Fixo', 'Indireto'],
  ['Comissão dos vendedores', 'Despesa', 'Variável', '—'], ['Salário da secretária do escritório', 'Despesa', 'Fixo', '—'],
  ['Aluguel do escritório administrativo', 'Despesa', 'Fixo', '—'], ['Propaganda', 'Despesa', 'Fixo', '—'], ['Frete para entregar o produto vendido', 'Despesa', 'Variável', '—'],
  ['Compra de uma máquina nova', 'Investimento', '—', '—'], ['Compra de matéria-prima para estoque', 'Investimento', '—', '—'],
  ['Estoque destruído por enchente', 'Perda', '—', '—'], ['Greve que parou a produção (gastos do período parado)', 'Perda', '—', '—'],
  ['Tecido usado na confecção das camisas', 'Custo', 'Variável', 'Direto'], ['Peças compradas e montadas em cada produto', 'Custo', 'Variável', 'Direto'],
  ['Componentes eletrônicos de cada aparelho', 'Custo', 'Variável', 'Direto'], ['Mão de obra paga por peça produzida', 'Custo', 'Variável', 'Direto'],
  ['Madeira usada em cada móvel fabricado', 'Custo', 'Variável', 'Direto'], ['Energia das máquinas medida por produto', 'Custo', 'Variável', 'Direto'],
  ['Salário do gerente de produção', 'Custo', 'Fixo', 'Indireto'], ['IPTU do terreno da fábrica', 'Custo', 'Fixo', 'Indireto'], ['Vigilância da fábrica', 'Custo', 'Fixo', 'Indireto'],
  ['Seguro das máquinas de produção', 'Custo', 'Fixo', 'Indireto'], ['Aluguel mensal fixo de máquina da fábrica', 'Custo', 'Fixo', 'Indireto'], ['Depreciação linear do prédio da fábrica', 'Custo', 'Fixo', 'Indireto'],
  ['Lubrificantes das máquinas da fábrica', 'Custo', '—', 'Indireto'], ['Material de limpeza da fábrica', 'Custo', '—', 'Indireto'], ['Manutenção das máquinas da fábrica', 'Custo', '—', 'Indireto'],
  ['Salário do diretor administrativo', 'Despesa', 'Fixo', '—'], ['Honorários do contador', 'Despesa', 'Fixo', '—'], ['Comissão de 5% sobre cada venda', 'Despesa', 'Variável', '—'],
  ['Depreciação dos computadores do escritório', 'Despesa', 'Fixo', '—'], ['Propaganda em rádio (contrato mensal)', 'Despesa', 'Fixo', '—'], ['Salário fixo dos vendedores', 'Despesa', 'Fixo', '—'],
  ['Aluguel da loja', 'Despesa', 'Fixo', '—'], ['Juros de empréstimo', 'Despesa', '—', '—'], ['Material de expediente do escritório', 'Despesa', '—', '—'], ['Embalagem de presente na entrega da venda', 'Despesa', 'Variável', '—'],
  ['Compra de um computador para o escritório', 'Investimento', '—', '—'], ['Compra de embalagens para estoque', 'Investimento', '—', '—'], ['Construção de um novo galpão', 'Investimento', '—', '—'],
  ['Compra de um software de gestão', 'Investimento', '—', '—'], ['Compra de veículos para entrega', 'Investimento', '—', '—'], ['Compra de tecido para estoque', 'Investimento', '—', '—'],
  ['Mercadorias furtadas do depósito', 'Perda', '—', '—'], ['Máquina destruída por incêndio sem seguro', 'Perda', '—', '—'], ['Matéria-prima vencida por erro de armazenagem', 'Perda', '—', '—'],
  ['Produtos danificados por inundação', 'Perda', '—', '—'], ['Ociosidade anormal por falta de energia na fábrica', 'Perda', '—', '—'],
];
topic({ id: 'custo-class', mod: 'm8', title: 'Classificação dos gastos (custo, despesa, investimento, perda)',
  lesson: `<ul><li><b>Gasto</b>: todo sacrifício financeiro para obter algo.</li><li><b>Investimento</b>: gasto ativado (estoques, máquinas) para benefício futuro.</li>
  <li><b>Custo</b>: gasto relativo à <b>produção</b> de bens ou serviços (fábrica).</li><li><b>Despesa</b>: gasto para <b>vender e administrar</b>; vai direto ao resultado.</li>
  <li><b>Perda</b>: gasto anormal e involuntário (incêndio, enchente, greve).</li></ul>
  <p class="rule"><b>Fixo</b>: não muda com o volume produzido (aluguel). <b>Variável</b>: muda na proporção do volume (matéria-prima).<br>
  <b>Direto</b>: dá para medir quanto foi para cada produto (matéria-prima, mão de obra direta). <b>Indireto</b>: precisa de rateio (supervisor, aluguel da fábrica).</p>`,
  gen(L, R) {
    if (L <= 4 && R.f() < 0.4) { const col = L <= 2 ? 1 : L === 3 ? 2 : 3, pool = GASTOS.filter(x => x[col] !== '—' && (L !== 1 || ['Custo', 'Despesa'].includes(x[1])));
      const k = R.pick([...new Set(pool.map(x => x[col]))]), rot = col === 1 ? k.toLowerCase() : col === 2 ? `gasto ${k.toLowerCase()}` : `custo ${k.toLowerCase()}`;
      const q = qualDestes(R, pool, k, rot, x => x[col]); q.hint = 'Classifique cada opção; só uma é da categoria pedida.'; return q; }
    if (L === 1) { const [g, k] = R.pick(GASTOS.filter(x => x[1] === 'Custo' || x[1] === 'Despesa')); return { html: `<b>${g}</b> é:`, ans: A.choice(R, ['Custo', 'Despesa'], k === 'Custo' ? 0 : 1), hint: 'Acontece na fábrica (produção) → custo. Vender ou administrar → despesa.', steps: [`Resposta: <b>${k}</b>`] }; }
    if (L === 2) { const [g, k] = R.pick(GASTOS); const o = ['Custo', 'Despesa', 'Investimento', 'Perda']; return { html: `<b>${g}</b> é:`, ans: A.choice(R, o, o.indexOf(k)), hint: 'Vai para o ativo (investimento)? É anormal e involuntário (perda)?', steps: [`Resposta: <b>${k}</b>`] }; }
    if (L === 3) { const [g, , f] = R.pick(GASTOS.filter(x => x[2] !== '—')); return { html: `<b>${g}</b>, em relação ao volume produzido/vendido, é:`, ans: A.choice(R, ['Fixo', 'Variável'], f === 'Fixo' ? 0 : 1), hint: 'Se produzir o dobro, esse gasto dobra? Sim → variável.', steps: [`Resposta: <b>${f}</b>`] }; }
    if (L === 4) { const [g, , , d] = R.pick(GASTOS.filter(x => x[3] !== '—')); return { html: `O custo <b>${g}</b> é:`, ans: A.choice(R, ['Direto', 'Indireto'], d === 'Direto' ? 0 : 1), hint: 'Dá para medir quanto foi para cada unidade sem rateio? Sim → direto.', steps: [`Resposta: <b>${d}</b>`] }; }
    const lst = R.shuffle(GASTOS.filter(x => x[1] === 'Custo' || x[1] === 'Despesa')).slice(0, 5).map(x => [x[0], x[1], money(R, 1000, 20000, 500)]);
    const c = soma(lst.filter(x => x[1] === 'Custo').map(x => x[2]));
    return { html: `Gastos do mês de uma indústria:${tab(lst.map(x => [x[0], brl(x[2])]))}Qual o total de <b>custos de produção</b>?`, ans: A.num(c), hint: 'Some só o que é da fábrica.', steps: lst.map(x => `${x[0]} → ${x[1]}`).concat([`Custos = <b>${brl(c)}</b>`]) };
  },
  guia: { f: [['gasto da fábrica', 'Custo', 'produção'], ['gasto para vender/administrar', 'Despesa', 'vai direto ao resultado'], ['gasto ativado para o futuro', 'Investimento', 'estoques, máquinas'], ['gasto anormal e involuntário', 'Perda', 'sinistros, greves'],
    ['não muda com o volume', 'Fixo', 'aluguel, supervisor'], ['acompanha o volume', 'Variável', 'matéria-prima, comissões'], ['medido por produto', 'Direto', 'MP, MOD'], ['precisa de rateio', 'Indireto', 'CIF']],
    how: 'Responda três perguntas: onde acontece (fábrica, venda, administração)? Muda com o volume? Dá para medir por produto?',
    lv: [['Custo × despesa', 'Fábrica → custo.'], ['Investimento e perda', 'Ativado → investimento. Anormal → perda.'], ['Fixo × variável', 'Dobrou a produção, dobrou o gasto?'], ['Direto × indireto', 'Precisa de rateio → indireto.'], ['Somar os custos', 'Classifique e some os custos.']] } });

topic({ id: 'custo-prod', mod: 'm8', title: 'Custo de produção, CPA e CPV',
  lesson: `<p class="rule">MP consumida = EI de MP + compras de MP − EF de MP</p>
  <p class="rule">Custo de produção do período (CPP) = MP consumida + MOD + CIF</p>
  <p class="rule">Custo da produção acabada (CPA) = EI de produtos em elaboração + CPP − EF em elaboração</p>
  <p class="rule">CPV = EI de produtos acabados + CPA − EF de produtos acabados</p>
  <p>MOD = mão de obra direta; CIF = custos indiretos de fabricação.</p>`,
  gen(L, R) {
    const eimp = money(R, 2000, 20000), cmp = money(R, 10000, 80000), efmp = money(R, 1000, eimp + cmp - 5000), mp = eimp + cmp - efmp;
    const mod = money(R, 5000, 50000), cif = money(R, 3000, 40000), cpp = mp + mod + cif;
    if (L === 1) return { html: `EI de matéria-prima ${brl(eimp)}; compras de MP ${brl(cmp)}; EF de MP ${brl(efmp)}. MP consumida?`, ans: A.num(mp), hint: 'EI + compras − EF.', steps: [`<b>${brl(mp)}</b>`] };
    if (L === 2) return { html: `MP consumida ${brl(mp)}; MOD ${brl(mod)}; CIF ${brl(cif)}. Custo de produção do período?`, ans: A.num(cpp), hint: 'MP + MOD + CIF.', steps: [`<b>${brl(cpp)}</b>`] };
    const eipe = money(R, 1000, 20000), efpe = money(R, 1000, eipe + cpp - 1000), cpa = eipe + cpp - efpe;
    if (L === 3) return { html: `CPP ${brl(cpp)}; EI de produtos em elaboração ${brl(eipe)}; EF em elaboração ${brl(efpe)}. Custo da produção acabada?`, ans: A.num(cpa), hint: 'EI elaboração + CPP − EF elaboração.', steps: [`<b>${brl(cpa)}</b>`] };
    const eipa = money(R, 1000, 30000), efpa = money(R, 1000, eipa + cpa - 1000), cpv = eipa + cpa - efpa;
    if (L === 4) return { html: `CPA ${brl(cpa)}; EI de produtos acabados ${brl(eipa)}; EF de acabados ${brl(efpa)}. CPV?`, ans: A.num(cpv), hint: 'EI acabados + CPA − EF acabados.', steps: [`<b>${brl(cpv)}</b>`] };
    return { html: `MP: EI ${brl(eimp)}, compras ${brl(cmp)}, EF ${brl(efmp)}. MOD ${brl(mod)}; CIF ${brl(cif)}. Em elaboração: EI ${brl(eipe)}, EF ${brl(efpe)}. Acabados: EI ${brl(eipa)}, EF ${brl(efpa)}. CPV?`, ans: A.num(cpv),
      hint: 'Faça em cadeia: MP → CPP → CPA → CPV.', steps: [`MP = ${brl(mp)}`, `CPP = ${brl(cpp)}`, `CPA = ${brl(cpa)}`, `CPV = <b>${brl(cpv)}</b>`] };
  },
  guia: { f: [['EI MP + compras − EF MP', 'MP consumida', '1º degrau'], ['MP + MOD + CIF', 'custo de produção do período', '2º degrau'], ['EI elab. + CPP − EF elab.', 'custo da produção acabada', '3º degrau'], ['EI acab. + CPA − EF acab.', 'CPV', 'último degrau']],
    how: 'Todos os degraus têm a mesma forma: estoque inicial + entradas − estoque final. Vá degrau por degrau.',
    lv: [['MP consumida', 'EI + compras − EF.'], ['Custo de produção', 'MP + MOD + CIF.'], ['Produção acabada', 'EI + CPP − EF (em elaboração).'], ['CPV', 'EI + CPA − EF (acabados).'], ['Cadeia completa', 'MP → CPP → CPA → CPV.']] } });

topic({ id: 'rateio', mod: 'm8', title: 'Rateio dos custos indiretos (CIF)',
  lesson: `<p>Os CIF não são medidos por produto, então são <b>rateados</b> por uma base (horas-máquina, horas de MOD, MP consumida…).</p>
  <p class="rule">Taxa de rateio = CIF total ÷ base total. &nbsp; CIF do produto = taxa × base do produto.</p>
  <p>Custo total do produto = custos diretos (MP + MOD) + CIF rateado. Custo unitário = custo total ÷ quantidade.</p>
  <p class="ex">CIF 30.000; horas-máquina: A 600, B 400 → taxa 30 por hora → A recebe 18.000, B 12.000.</p>`,
  gen(L, R) {
    const hA = R.pick([100, 200, 300, 400, 500, 600]), hB = R.pick([100, 200, 250, 400, 800]), tx = R.i(5, 60), cif = tx * (hA + hB);
    if (L === 1) return { html: `CIF ${brl(cif)}; total de ${hA + hB} horas-máquina. Taxa de rateio por hora?`, ans: A.num(tx), hint: 'CIF ÷ horas.', steps: [`<b>${brl(tx)}</b>/h`] };
    if (L === 2) return { html: `CIF ${brl(cif)} rateado por horas-máquina: produto A ${hA} h; produto B ${hB} h. CIF do produto A?`, ans: A.num(tx * hA), hint: 'Taxa × horas de A.', steps: [`Taxa = ${brl(tx)}`, `A = ${hA} × ${brl(tx)} = <b>${brl(tx * hA)}</b>`] };
    const mpA = money(R, 5000, 40000), modA = money(R, 3000, 30000), qA = R.pick([100, 200, 250, 400, 500, 1000]);
    if (L === 3) return { html: `CIF ${brl(cif)} por horas-máquina (A ${hA} h; B ${hB} h). Produto A: MP ${brl(mpA)}, MOD ${brl(modA)}. Custo total de A?`, ans: A.num(mpA + modA + tx * hA), hint: 'Diretos + CIF rateado.', steps: [`CIF A = ${brl(tx * hA)}`, `Total = <b>${brl(mpA + modA + tx * hA)}</b>`] };
    if (L === 4) return { html: `CIF ${brl(cif)} por horas-máquina (A ${hA} h; B ${hB} h). A: MP ${brl(mpA)}, MOD ${brl(modA)}, ${qA} unidades. Custo unitário de A?`, ans: A.num(r2((mpA + modA + tx * hA) / qA)), hint: 'Custo total ÷ unidades.', steps: [`Total = ${brl(mpA + modA + tx * hA)}`, `Unitário = <b>${brl(r2((mpA + modA + tx * hA) / qA))}</b>`] };
    const modB = money(R, 3000, 30000), cif2 = money(R, 10000, 60000, 100), parte = r2(cif2 * modA / (modA + modB));
    return { html: `CIF ${brl(cif2)} rateado pela MOD: A ${brl(modA)}; B ${brl(modB)}. CIF de A?`, ans: A.num(parte), hint: 'Proporção da MOD de A no total.', steps: [`A = ${brl(modA)} ÷ ${brl(modA + modB)} × ${brl(cif2)} = <b>${brl(parte)}</b>`] };
  },
  guia: { f: [['CIF ÷ base total', 'taxa de rateio', 'por hora, por R$ de MOD...'], ['taxa × base do produto', 'CIF do produto', 'rateio'], ['MP + MOD + CIF rateado', 'custo total do produto', 'absorção'], ['total ÷ quantidade', 'custo unitário', 'por unidade']],
    how: 'Ache a taxa (quanto de CIF por unidade da base) e multiplique pela base de cada produto.',
    lv: [['Taxa', 'CIF ÷ base.'], ['CIF do produto', 'Taxa × base do produto.'], ['Custo total', 'Diretos + CIF.'], ['Custo unitário', 'Total ÷ unidades.'], ['Rateio proporcional', 'Parte do produto ÷ total × CIF.']] } });

topic({ id: 'absorcao', mod: 'm8', title: 'Custeio por absorção × custeio variável',
  lesson: `<p><b>Absorção</b> (exigido para balanço e fisco): todos os custos de produção, fixos e variáveis, vão para o produto.</p>
  <p><b>Variável (direto)</b> (gerencial): só os custos variáveis vão para o produto; os custos fixos vão direto ao resultado do período.</p>
  <p class="rule">Diferença de lucro = custo fixo unitário × (unidades produzidas − vendidas) — é o custo fixo que ficou "guardado" no estoque na absorção.</p>
  <p>Se produziu mais do que vendeu → lucro pela absorção é <b>maior</b>.</p>`,
  gen(L, R) {
    const P = R.pick([1000, 2000, 2500, 4000, 5000]), V = Math.round(P * R.pick([0.5, 0.6, 0.75, 0.8, 0.9]) / 10) * 10, cvu = R.i(5, 40), CF = P * R.i(2, 20), pv = cvu + CF / P + R.i(10, 50), dv = money(R, 1000, 20000, 500);
    const cfu = CF / P;
    if (L === 1) return { html: `Produção de ${milhar(P)} un.; custo variável unitário ${brl(cvu)}; custos fixos ${brl(CF)}. Custo unitário pela <b>absorção</b>?`, ans: A.num(r2(cvu + cfu)), hint: 'CV unitário + CF ÷ produção.', steps: [`CF unitário = ${brl(cfu)}`, `<b>${brl(r2(cvu + cfu))}</b>`] };
    if (L === 2) return { html: `Produção de ${milhar(P)} un.; custo variável unitário ${brl(cvu)}; custos fixos ${brl(CF)}. Custo unitário pelo custeio <b>variável</b>?`, ans: A.num(cvu), hint: 'Só o variável vai para o produto.', steps: [`<b>${brl(cvu)}</b>`] };
    const lv = r2(V * (pv - cvu) - CF - dv), la = r2(V * pv - V * (cvu + cfu) - dv);
    const html = `Produziu ${milhar(P)} un. e vendeu ${milhar(V)} un. a ${brl(pv)}; custo variável unitário ${brl(cvu)}; custos fixos de produção ${brl(CF)}; despesas fixas ${brl(dv)}.`;
    if (L === 3) return { html: html + ' Lucro pelo custeio <b>variável</b>? (prejuízo com −)', ans: A.num(lv), hint: 'MC total − custos fixos − despesas fixas.', steps: [`MC = ${V} × (${brl(pv)} − ${brl(cvu)}) = ${brl(V * (pv - cvu))}`, `Lucro = <b>${brl(lv)}</b>`] };
    if (L === 4) return { html: html + ' Lucro pelo custeio por <b>absorção</b>? (prejuízo com −)', ans: A.num(la), hint: 'Receita − CPV (vendidas × custo absorção) − despesas.', steps: [`Custo unit. = ${brl(cvu + cfu)}`, `CPV = ${V} × ${brl(cvu + cfu)} = ${brl(V * (cvu + cfu))}`, `Lucro = <b>${brl(la)}</b>`] };
    return { html: html + ' Quanto o lucro por absorção é maior que o variável?', ans: A.num(r2(la - lv)), hint: 'CF unitário × (produzidas − vendidas).', steps: [`${brl(cfu)} × ${P - V} = <b>${brl(r2(la - lv))}</b>`] };
  },
  guia: { f: [['CVu + CF ÷ produção', 'custo unitário por absorção', 'balanço e fisco'], ['CVu', 'custo unitário variável', 'gerencial'], ['V × (P − CVu) − CF − DF', 'lucro variável', 'fixos no período'],
    ['receita − V × custo absorção − despesas', 'lucro por absorção', 'fixos no estoque'], ['CFu × (produzidas − vendidas)', 'diferença de lucros', 'CF no estoque final']],
    how: 'Ache o custo fixo unitário primeiro (CF ÷ produção). Ele é a única diferença entre os dois métodos.',
    lv: [['Custo por absorção', 'CVu + CF/P.'], ['Custo variável', 'Só o CVu.'], ['Lucro variável', 'MC total − fixos.'], ['Lucro absorção', 'Receita − CPV − despesas.'], ['Diferença', 'CFu × unidades no estoque.']] } });

topic({ id: 'mc', mod: 'm8', title: 'Margem de contribuição',
  lesson: `<p class="rule">MC unitária = preço − custos variáveis unitários − despesas variáveis unitárias</p>
  <p>A MC é quanto cada unidade "contribui" para pagar os gastos fixos e gerar lucro.</p>
  <p class="rule">Lucro = MC total − custos fixos − despesas fixas. &nbsp; Índice de MC = MC ÷ preço.</p>
  <p><b>Fator limitante</b>: se falta um recurso (ex.: horas-máquina), priorize o produto com maior <b>MC por unidade do recurso</b>.</p>`,
  gen(L, R) {
    const p = R.i(40, 300), cv = R.i(10, Math.floor(p * 0.5)), dvp = R.pick([5, 8, 10, 12]), dvu = r2(p * dvp / 100), mcu = r2(p - cv - dvu), q = R.pick([500, 1000, 2000, 3000, 5000]), cf = money(R, 2000, mcu * q * 0.8, 100);
    if (L === 1) return { html: `Preço ${brl(p)}; custo variável unitário ${brl(cv)}. MC unitária (sem despesas variáveis)?`, ans: A.num(p - cv), hint: 'Preço − CV.', steps: [`<b>${brl(p - cv)}</b>`] };
    if (L === 2) return { html: `Preço ${brl(p)}; custo variável unitário ${brl(cv)}; comissão de ${dvp}% sobre o preço. MC unitária?`, ans: A.num(mcu), hint: 'Comissão é despesa variável.', steps: [`Comissão = ${brl(dvu)}`, `MC = ${brl(p)} − ${brl(cv)} − ${brl(dvu)} = <b>${brl(mcu)}</b>`] };
    if (L === 3) return { html: `MC unitária ${brl(mcu)}; vendas de ${q} un.; custos e despesas fixos ${brl(cf)}. Lucro?`, ans: A.num(r2(mcu * q - cf)), hint: 'MC total − fixos.', steps: [`MC total = ${brl(r2(mcu * q))}`, `Lucro = <b>${brl(r2(mcu * q - cf))}</b>`] };
    if (L === 4) return { html: `Preço ${brl(p)}; MC unitária ${brl(mcu)}. Índice de margem de contribuição (%, 2 casas)?`, ans: A.num(r2(mcu / p * 100)), hint: 'MC ÷ preço × 100.', steps: [`<b>${pct(mcu / p * 100)}</b>`] };
    const prods = ['A', 'B', 'C'].map(n => ({ n, mc: R.i(10, 80), h: R.pick([0.5, 1, 2, 3, 4]) }));
    const best = prods.reduce((a, b) => (b.mc / b.h > a.mc / a.h ? b : a));
    if (prods.filter(x => Math.abs(x.mc / x.h - best.mc / best.h) < 1e-9).length > 1) return this.gen(4, R);
    return { html: `Horas-máquina são o fator limitante.${tab(prods.map(x => [`Produto ${x.n}`, `MC ${brl(x.mc)} · ${num(x.h)} h/un.`]))}Qual produto deve ter prioridade?`, ans: A.choice(R, prods.map(x => `Produto ${x.n}`), prods.indexOf(best)),
      hint: 'Calcule MC por hora de cada um.', steps: prods.map(x => `${x.n}: ${brl(x.mc)} ÷ ${num(x.h)} = ${brl(x.mc / x.h)}/h`).concat([`Maior MC por hora: <b>Produto ${best.n}</b>`]) };
  },
  guia: { f: [['preço − CV − DV', 'MC unitária', 'por unidade'], ['MCu × quantidade', 'MC total', 'todas as vendas'], ['MC total − fixos', 'lucro', 'resultado'], ['MC ÷ preço', 'índice de MC', '%'], ['MC ÷ recurso limitante', 'MC por fator', 'prioridade de produção']],
    how: 'Separe variáveis de fixos. Os variáveis saem do preço (MC); os fixos saem da MC total.',
    lv: [['MC simples', 'Preço − CV.'], ['Com despesas variáveis', 'Tire também comissão/impostos variáveis.'], ['Lucro', 'MC × q − fixos.'], ['Índice de MC', 'MC ÷ preço.'], ['Fator limitante', 'MC ÷ horas.|Maior primeiro.']] } });

topic({ id: 'pe', mod: 'm8', title: 'Ponto de equilíbrio e margem de segurança',
  lesson: `<p class="rule">PE contábil (unidades) = (custos + despesas fixos) ÷ MC unitária</p>
  <p><b>PE econômico</b> = (fixos + lucro desejado) ÷ MCu. &nbsp; <b>PE financeiro</b> = (fixos − gastos que não são desembolso, como depreciação) ÷ MCu.</p>
  <p>PE em reais = PE em unidades × preço (ou fixos ÷ índice de MC).</p>
  <p class="rule">Margem de segurança = (vendas atuais − PE) ÷ vendas atuais × 100</p>
  <p class="ex">Fixos 40.000; MCu 20 → PE = 2.000 un. Vendendo 2.500 → MS = 20%.</p>`,
  gen(L, R) {
    const mcu = R.i(5, 60), pe = R.i(5, 200) * 10, cf = mcu * pe, preco = mcu + R.i(5, 80);
    if (L === 1) return { html: `Gastos fixos ${brl(cf)}; MC unitária ${brl(mcu)}. Ponto de equilíbrio contábil (unidades)?`, ans: A.num(pe), hint: 'Fixos ÷ MCu.', steps: [`<b>${pe} un.</b>`] };
    if (L === 2) return { html: `Gastos fixos ${brl(cf)}; preço ${brl(preco)}; MC unitária ${brl(mcu)}. PE contábil em <b>reais</b>?`, ans: A.num(pe * preco), hint: 'PE (un.) × preço.', steps: [`PE = ${pe} un.`, `× ${brl(preco)} = <b>${brl(pe * preco)}</b>`] };
    const luc = mcu * R.i(1, 100) * 10, dep = mcu * R.i(1, pe / 10 - 1) * 10;
    if (L === 3) { const k = R.f() < 0.5; return k ? { html: `Gastos fixos ${brl(cf)}; MCu ${brl(mcu)}; lucro desejado ${brl(luc)}. PE econômico (unidades)?`, ans: A.num((cf + luc) / mcu), hint: '(Fixos + lucro) ÷ MCu.', steps: [`<b>${(cf + luc) / mcu} un.</b>`] }
      : { html: `Gastos fixos ${brl(cf)}, dos quais ${brl(dep)} são depreciação; MCu ${brl(mcu)}. PE financeiro (unidades)?`, ans: A.num((cf - dep) / mcu), hint: '(Fixos − depreciação) ÷ MCu.', steps: [`<b>${(cf - dep) / mcu} un.</b>`] }; }
    const vend = pe + R.i(1, 100) * 10, ms = r2((vend - pe) / vend * 100);
    if (L === 4) return { html: `PE = ${pe} un.; vendas atuais = ${vend} un. Margem de segurança (%, 2 casas)?`, ans: A.num(ms), hint: '(Vendas − PE) ÷ vendas × 100.', steps: [`(${vend} − ${pe}) ÷ ${vend} × 100 = <b>${pct(ms)}</b>`] };
    const imc = R.pick([20, 25, 30, 40, 50]), cf5 = money(R, 10000, 200000, 1000);
    return { html: `Gastos fixos ${brl(cf5)}; índice de margem de contribuição ${imc}%. PE em reais?`, ans: A.num(r2(cf5 / (imc / 100))), hint: 'Fixos ÷ índice de MC.', steps: [`${brl(cf5)} ÷ ${num(imc / 100)} = <b>${brl(r2(cf5 / (imc / 100)))}</b>`] };
  },
  guia: { f: [['fixos ÷ MCu', 'PE contábil (un.)', 'lucro zero'], ['PE × preço', 'PE em R$', 'faturamento mínimo'], ['(fixos + lucro desejado) ÷ MCu', 'PE econômico', 'meta de lucro'],
    ['(fixos − depreciação) ÷ MCu', 'PE financeiro', 'caixa zero'], ['(vendas − PE) ÷ vendas', 'margem de segurança', 'quanto pode cair'], ['fixos ÷ índice MC', 'PE em R$ direto', 'sem dados por unidade']],
    how: 'Todo PE é "o que preciso cobrir ÷ quanto cada unidade contribui". Mude só o numerador conforme o tipo.',
    lv: [['PE contábil', 'Fixos ÷ MCu.'], ['PE em reais', 'PE × preço.'], ['PE econômico e financeiro', 'Some o lucro ou tire a depreciação.'], ['Margem de segurança', '(Vendas − PE) ÷ vendas.'], ['PE por índice de MC', 'Fixos ÷ índice.']] } });

topic({ id: 'alav', mod: 'm8', title: 'Alavancagem operacional',
  lesson: `<p>O <b>grau de alavancagem operacional (GAO)</b> mostra quanto o lucro varia quando as vendas variam.</p>
  <p class="rule">GAO = MC total ÷ lucro operacional &nbsp;&nbsp; ou &nbsp;&nbsp; GAO = Δ% lucro ÷ Δ% vendas</p>
  <p>Variação do lucro = GAO × variação das vendas. Empresas com mais custos fixos têm GAO maior (mais risco e mais potencial).</p>
  <p class="ex">MC 100.000; lucro 25.000 → GAO 4. Vendas +10% → lucro +40%.</p>`,
  gen(L, R) {
    const g = R.pick([2, 2.5, 3, 4, 5]), lucro = money(R, 10000, 100000, 1000), mc = lucro * g;
    if (L === 1) return { html: `MC total ${brl(mc)}; lucro operacional ${brl(lucro)}. GAO?`, ans: A.num(g), hint: 'MC ÷ lucro.', steps: [`<b>${num(g)}</b>`] };
    const dv = R.pick([5, 10, 15, 20]), dv2 = R.pick([2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20, 25]), g2 = R.pick([1.2, 1.5, 1.8, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6]);
    if (L === 2) return { html: `GAO = ${num(g2)}. Se as vendas crescerem ${dv2}%, quanto cresce o lucro (%)?`, ans: A.num(r2(g2 * dv2)), hint: 'GAO × Δ vendas.', steps: [`${num(g2)} × ${dv2}% = <b>${pct(g2 * dv2)}</b>`] };
    if (L === 3) return { html: `GAO = ${num(g)}; lucro atual ${brl(lucro)}. Se as vendas caírem ${dv}%, qual o novo lucro?`, ans: A.num(r2(lucro * (1 - g * dv / 100))), hint: 'Δ lucro = GAO × Δ vendas (negativa).', steps: [`Δ lucro = −${pct(g * dv)}`, `Novo lucro = <b>${brl(r2(lucro * (1 - g * dv / 100)))}</b>`] };
    const dl = g * dv;
    if (L === 4) return { html: `As vendas subiram ${dv2}% e o lucro subiu ${num(g2 * dv2)}%. GAO?`, ans: A.num(g2), hint: 'Δ% lucro ÷ Δ% vendas.', steps: [`${num(g2 * dv2)} ÷ ${dv2} = <b>${num(g2)}</b>`] };
    const q = R.pick([1000, 2000, 5000]), mcu = R.i(10, 50), cf = r2(mcu * q * (1 - 1 / g));
    return { html: `Vendas ${q} un.; MC unitária ${brl(mcu)}; custos e despesas fixos ${brl(cf)}. GAO?`, ans: A.num(g), hint: 'Ache MC total e lucro; divida.', steps: [`MC = ${brl(mcu * q)}; lucro = ${brl(r2(mcu * q - cf))}`, `GAO = <b>${num(g)}</b>`] };
  },
  guia: { f: [['MC total ÷ lucro operacional', 'GAO', 'num ponto'], ['Δ% lucro ÷ Δ% vendas', 'GAO', 'entre dois cenários'], ['GAO × Δ% vendas', 'Δ% lucro', 'previsão'], ['lucro × (1 + Δ% lucro)', 'novo lucro', 'aplicar a variação']],
    how: 'Se tiver MC e lucro, divida. Se tiver variações, divida a do lucro pela das vendas.',
    lv: [['GAO', 'MC ÷ lucro.'], ['Variação do lucro', 'GAO × variação das vendas.'], ['Novo lucro', 'Aplique a variação ao lucro atual.'], ['GAO por variações', 'Δ lucro ÷ Δ vendas.'], ['A partir dos dados', 'MC total, lucro e divida.']] } });

topic({ id: 'markup', mod: 'm8', title: 'Formação de preço: markup',
  lesson: `<p>O <b>markup</b> transforma o custo em preço de venda cobrindo tributos, despesas e lucro definidos em % do <b>preço</b>.</p>
  <p class="rule">Markup divisor = 1 − (tributos% + despesas% + lucro%) &nbsp;&nbsp; Preço = custo ÷ markup divisor</p>
  <p class="rule">Markup multiplicador = 1 ÷ markup divisor &nbsp;&nbsp; Preço = custo × multiplicador</p>
  <p class="ex">Custo 60; tributos 18%, despesas 12%, lucro 10% → divisor 0,60 → preço = 60 ÷ 0,60 = <b>100</b>.</p>
  <p>Cuidado: somar os % ao custo (60 × 1,40 = 84) dá preço errado, porque os % são sobre o preço.</p>`,
  gen(L, R) {
    const t = R.pick([10, 12, 15, 18, 20]), d = R.pick([5, 8, 10, 12, 15]), l = R.pick([5, 10, 15, 20]), div = 1 - (t + d + l) / 100, c = money(R, 10, 900, 1);
    if (L === 1) return { html: `Tributos ${t}%, despesas ${d}% e lucro ${l}% sobre o preço. Markup divisor? (2 casas)`, ans: A.num(r2(div)), hint: '1 − soma dos %.', steps: [`1 − ${num((t + d + l) / 100)} = <b>${num(div)}</b>`] };
    if (L === 2) { const sp = R.i(15, 70), dv3 = r2(1 - sp / 100), mm = r4(1 / dv3); if (R.f() < 0.5) return { html: `Os percentuais sobre o preço (tributos + despesas + lucro) somam ${sp}%. Markup multiplicador? (4 casas)`, ans: A.num(mm), hint: 'Divisor = 1 − soma; multiplicador = 1 ÷ divisor.', steps: [`Divisor = ${num(dv3)}`, `1 ÷ ${num(dv3)} = <b>${num(mm, 4)}</b>`] };
      return { html: `Markup divisor ${num(dv3)}. Markup multiplicador? (4 casas)`, ans: A.num(mm), hint: '1 ÷ divisor.', steps: [`1 ÷ ${num(dv3)} = <b>${num(mm, 4)}</b>`] }; }
    if (L === 3) return { html: `Custo ${brl(c)}; tributos ${t}%, despesas ${d}%, lucro ${l}% sobre o preço. Preço de venda?`, ans: A.num(r2(c / div)), hint: 'Custo ÷ (1 − soma dos %).', steps: [`Divisor = ${num(div)}`, `${brl(c)} ÷ ${num(div)} = <b>${brl(r2(c / div))}</b>`] };
    const p = r2(c / div);
    if (L === 4) { const lr = r2((1 - t / 100 - d / 100 - c / p) * 100); return { html: `Custo ${brl(c)}; preço ${brl(p)}; tributos ${t}% e despesas ${d}% sobre o preço. Qual o lucro em % do preço? (2 casas)`, ans: A.num(lr), hint: 'Custo ÷ preço dá o divisor; lucro% = 1 − divisor − tributos − despesas.', steps: [`Custo/preço = ${num(c / p, 4)}`, `Lucro = 1 − ${num(c / p, 4)} − ${num(t / 100)} − ${num(d / 100)} = <b>${pct(lr)}</b>`] }; }
    const pErr = r2(c * (1 + (t + d + l) / 100));
    return { html: `Custo ${brl(c)}; tributos ${t}%, despesas ${d}%, lucro ${l}% (sobre o preço). Alguém calculou o preço somando os % ao custo: ${brl(pErr)}. Quanto o preço correto é maior?`, ans: A.num(r2(p - pErr)), hint: 'Preço correto = custo ÷ divisor.', steps: [`Correto = ${brl(p)}`, `Diferença = <b>${brl(r2(p - pErr))}</b>`] };
  },
  guia: { f: [['1 − (tributos + despesas + lucro)', 'markup divisor', '% sobre o preço'], ['custo ÷ divisor', 'preço de venda', 'forma direta'], ['1 ÷ divisor', 'markup multiplicador', 'preço = custo × M'],
    ['1 − custo/preço − tributos − despesas', 'lucro % implícito', 'problema inverso']],
    how: 'Some todos os % que incidem sobre o preço, tire de 1 e divida o custo por esse número.',
    lv: [['Divisor', '1 − soma.'], ['Multiplicador', '1 ÷ divisor.'], ['Preço', 'Custo ÷ divisor.'], ['Lucro implícito', 'Custo ÷ preço, depois subtraia.'], ['Erro comum', 'Compare com custo × (1 + soma).']] } });

// =================== MÓDULO 9 · TRIBUTOS E PROFISSÃO ===================
topic({ id: 'icms-ipi', mod: 'm9', title: 'ICMS e IPI: cálculo na nota fiscal',
  lesson: `<p><b>ICMS</b> (estadual) é "<b>por dentro</b>": o imposto faz parte da própria base. <b>IPI</b> (federal, sobre industrializados) é "<b>por fora</b>": é somado ao valor dos produtos.</p>
  <p class="rule">ICMS = base × alíquota (a base já inclui o ICMS). &nbsp; Preço com ICMS a partir do preço sem ICMS = preço sem ÷ (1 − alíquota).</p>
  <p class="rule">IPI = valor dos produtos × alíquota. &nbsp; Total da nota = produtos + IPI.</p>
  <p>Na venda a <b>consumidor final</b>, o IPI <b>integra</b> a base do ICMS. Entre contribuintes, para revenda ou industrialização, não integra.</p>
  <p>Não cumulatividade: ICMS a recolher = débitos (vendas) − créditos (compras).</p>
  <p class="small muted">A Reforma Tributária (EC 132/2023) vai substituir aos poucos ICMS, ISS, PIS e COFINS por IBS e CBS. Aqui estudamos o cálculo do regime atual, que ainda aparece em provas e no dia a dia.</p>`,
  gen(L, R) {
    const v = money(R, 1000, 50000, 100), a = R.pick([7, 12, 17, 18, 19, 20]), ipiA = R.pick([5, 10, 15]);
    if (L === 1) return { html: `Venda de ${brl(v)} (ICMS incluso), alíquota ${a}%. Valor do ICMS destacado?`, ans: A.num(r2(v * a / 100)), hint: 'Base × alíquota.', steps: [`<b>${brl(r2(v * a / 100))}</b>`] };
    if (L === 2) return { html: `Produtos de ${brl(v)}; IPI de ${ipiA}%. Total da nota fiscal?`, ans: A.num(r2(v * (1 + ipiA / 100))), hint: 'IPI é somado (por fora).', steps: [`IPI = ${brl(r2(v * ipiA / 100))}`, `Total = <b>${brl(r2(v * (1 + ipiA / 100)))}</b>`] };
    if (L === 3) { const ps = money(R, 500, 20000, 10), pc = r2(ps / (1 - a / 100)); return { html: `A mercadoria custa ${brl(ps)} sem ICMS. Qual o preço com ICMS de ${a}% "por dentro"?`, ans: A.num(pc), hint: 'Preço sem ÷ (1 − alíquota).', steps: [`${brl(ps)} ÷ ${num(1 - a / 100)} = <b>${brl(pc)}</b>`, `Conferindo: ${a}% × ${brl(pc)} = ${brl(r2(pc * a / 100))}`] }; }
    if (L === 4) { const base = r2(v * (1 + ipiA / 100)); return { html: `Indústria vende a <b>consumidor final</b> produtos de ${brl(v)} com IPI de ${ipiA}%. ICMS de ${a}%. Valor do ICMS?`, ans: A.num(r2(base * a / 100)), hint: 'Para consumidor final o IPI entra na base do ICMS.', steps: [`Base = ${brl(v)} + IPI ${brl(r2(v * ipiA / 100))} = ${brl(base)}`, `ICMS = <b>${brl(r2(base * a / 100))}</b>`] }; }
    const c = money(R, 1000, 40000, 100), deb = r2(v * a / 100), cred = r2(c * a / 100);
    return { html: `No mês: vendas de ${brl(v)} e compras de ${brl(c)}, ambas com ICMS de ${a}%. ICMS a recolher (se der crédito sobrando, responda com −)?`, ans: A.num(r2(deb - cred)), hint: 'Débito das vendas − crédito das compras.', steps: [`Débito = ${brl(deb)}; crédito = ${brl(cred)}`, `<b>${brl(r2(deb - cred))}</b>`] };
  },
  guia: { f: [['base × alíquota', 'ICMS', 'por dentro (já no preço)'], ['preço sem ÷ (1 − a)', 'preço com ICMS', 'gross-up'], ['produtos × alíquota', 'IPI', 'por fora'], ['produtos + IPI', 'total da nota', 'IPI somado'],
    ['(produtos + IPI) × a', 'ICMS para consumidor final', 'IPI na base'], ['débitos − créditos', 'ICMS a recolher', 'não cumulatividade']],
    how: 'Decida se o imposto já está dentro do preço (ICMS) ou é somado (IPI). Para consumidor final, some o IPI antes de calcular o ICMS.',
    lv: [['ICMS destacado', 'Valor × alíquota.'], ['Total com IPI', 'Valor × (1 + alíquota IPI).'], ['Por dentro', '÷ (1 − alíquota).'], ['IPI na base do ICMS', 'Consumidor final: base = produtos + IPI.'], ['ICMS a recolher', 'Débitos − créditos.']] } });

topic({ id: 'pis-cofins', mod: 'm9', title: 'PIS e COFINS: cumulativo × não cumulativo',
  lesson: `<p><b>Regime cumulativo</b> (em geral empresas do lucro presumido): PIS <b>0,65%</b> e COFINS <b>3%</b> sobre a receita, <b>sem créditos</b>.</p>
  <p><b>Regime não cumulativo</b> (em geral lucro real): PIS <b>1,65%</b> e COFINS <b>7,6%</b> (total 9,25%) sobre a receita, <b>com créditos</b> sobre compras de mercadorias, insumos e outros itens previstos em lei.</p>
  <p class="rule">Não cumulativo: a pagar = 9,25% × receita − 9,25% × base dos créditos</p>
  <p class="small muted">A CBS (Reforma Tributária) substitui PIS e COFINS na transição prevista em lei. Os cálculos abaixo seguem o regime atual.</p>`,
  gen(L, R) {
    const rec = money(R, 10000, 500000, 1000), comp = money(R, 5000, rec * 0.8, 1000);
    if (L === 1) return { html: `Receita do mês ${brl(rec)}, regime cumulativo. PIS (0,65%)?`, ans: A.num(r2(rec * 0.0065)), hint: '0,65% da receita.', steps: [`<b>${brl(r2(rec * 0.0065))}</b>`] };
    if (L === 2) return { html: `Receita ${brl(rec)}, regime cumulativo. PIS + COFINS (0,65% + 3%)?`, ans: A.num(r2(rec * 0.0365)), hint: '3,65% da receita.', steps: [`<b>${brl(r2(rec * 0.0365))}</b>`] };
    if (L === 3) return { html: `Receita ${brl(rec)}, regime não cumulativo, sem créditos no mês. PIS + COFINS (1,65% + 7,6%)?`, ans: A.num(r2(rec * 0.0925)), hint: '9,25% da receita.', steps: [`<b>${brl(r2(rec * 0.0925))}</b>`] };
    if (L === 4) return { html: `Não cumulativo: receita ${brl(rec)}; compras de mercadorias que dão crédito ${brl(comp)}. COFINS a pagar (7,6%)?`, ans: A.num(r2(rec * 0.076 - comp * 0.076)), hint: '7,6% × (receita − compras).', steps: [`Débito ${brl(r2(rec * 0.076))} − crédito ${brl(r2(comp * 0.076))} = <b>${brl(r2(rec * 0.076 - comp * 0.076))}</b>`] };
    const nc = r2((rec - comp) * 0.0925), cu = r2(rec * 0.0365);
    return { html: `Receita ${brl(rec)}; compras com crédito ${brl(comp)}. Quanto o PIS + COFINS do regime <b>não cumulativo</b> é maior que o do cumulativo? (se menor, responda com −)`, ans: A.num(r2(nc - cu)), hint: 'Calcule os dois regimes e subtraia.', steps: [`Não cumulativo = 9,25% × ${brl(rec - comp)} = ${brl(nc)}`, `Cumulativo = 3,65% × ${brl(rec)} = ${brl(cu)}`, `Diferença = <b>${brl(r2(nc - cu))}</b>`] };
  },
  guia: { f: [['0,65% e 3% da receita', 'PIS/COFINS cumulativo', 'sem créditos'], ['1,65% e 7,6% da receita', 'PIS/COFINS não cumulativo', 'com créditos'], ['9,25% × (receita − base de créditos)', 'a pagar no não cumulativo', 'débito − crédito'], ['3,65%', 'total cumulativo', 'atalho']],
    how: 'Primeiro descubra o regime. Cumulativo: só receita × alíquota. Não cumulativo: débito sobre receita menos crédito sobre compras.',
    lv: [['PIS cumulativo', '0,65% × receita.'], ['Total cumulativo', '3,65% × receita.'], ['Total não cumulativo', '9,25% × receita.'], ['Com créditos', 'Alíquota × (receita − compras).'], ['Comparar regimes', 'Calcule os dois.|Subtraia.']] } });

topic({ id: 'presumido', mod: 'm9', title: 'Lucro presumido: IRPJ e CSLL',
  lesson: `<p>No <b>lucro presumido</b> a base dos tributos é um percentual fixo da receita bruta, apurado por <b>trimestre</b>.</p>
  <table class="tbl"><tr><th>Atividade</th><th>Presunção IRPJ</th><th>Presunção CSLL</th></tr><tr><td>Comércio e indústria</td><td>8%</td><td>12%</td></tr><tr><td>Serviços em geral</td><td>32%</td><td>32%</td></tr></table>
  <p class="rule">IRPJ = 15% × base + adicional de 10% sobre a parte da base que passar de R$ 60.000 no trimestre. &nbsp; CSLL = 9% × base.</p>
  <p class="small muted">Percentuais básicos da Lei 9.249/95. Há regras novas para empresas com receita anual acima de R$ 5 milhões — confira a legislação vigente. Nas questões, use os percentuais dados.</p>`,
  gen(L, R) {
    const com = R.f() < 0.5, recT = money(R, 100000, 1200000, 1000), pI = com ? 8 : 32, pC = com ? 12 : 32, bI = r2(recT * pI / 100), bC = r2(recT * pC / 100), at = com ? 'comércio' : 'serviços';
    const add = r2(Math.max(0, bI - 60000) * 0.1), irpj = r2(bI * 0.15 + add);
    if (L === 1) return { html: `Empresa de ${at}, receita do trimestre ${brl(recT)}, presunção IRPJ ${pI}%. Base de cálculo do IRPJ?`, ans: A.num(bI), hint: 'Receita × presunção.', steps: [`<b>${brl(bI)}</b>`] };
    if (L === 2) return { html: `Base do IRPJ no trimestre ${brl(bI)}. IRPJ sem adicional (15%)?`, ans: A.num(r2(bI * 0.15)), hint: '15% da base.', steps: [`<b>${brl(r2(bI * 0.15))}</b>`] };
    if (L === 3) { const b3 = money(R, 61000, 400000, 1000); return { html: `Base do IRPJ no trimestre ${brl(b3)}. Adicional de IR (10% do que passar de R$ 60.000)?`, ans: A.num(r2((b3 - 60000) * 0.1)), hint: '(Base − 60.000) × 10%.', steps: [`<b>${brl(r2((b3 - 60000) * 0.1))}</b>`] }; }
    if (L === 4) return { html: `Empresa de ${at}, receita do trimestre ${brl(recT)}, presunção ${pI}%. IRPJ total (15% + adicional)?`, ans: A.num(irpj), hint: 'Base → 15% → adicional sobre o excedente de 60 mil.', steps: [`Base = ${brl(bI)}`, `15% = ${brl(r2(bI * 0.15))}; adicional = ${brl(add)}`, `IRPJ = <b>${brl(irpj)}</b>`] };
    return { html: `Empresa de ${at}, receita do trimestre ${brl(recT)}; presunção CSLL ${pC}%. CSLL (9%)?`, ans: A.num(r2(bC * 0.09)), hint: 'Receita × presunção × 9%.', steps: [`Base = ${brl(bC)}`, `CSLL = <b>${brl(r2(bC * 0.09))}</b>`] };
  },
  guia: { f: [['receita × % presunção', 'base presumida', '8% comércio / 32% serviços (IRPJ)'], ['15% × base', 'IRPJ normal', 'trimestral'], ['10% × (base − 60.000)', 'adicional do IR', 'só o excedente no trimestre'],
    ['receita × 12% ou 32%', 'base da CSLL', 'comércio ou serviços'], ['9% × base CSLL', 'CSLL', 'contribuição']],
    how: 'Ache a base (receita × presunção). Aplique 15%; se a base passar de 60 mil no trimestre, some 10% do excedente.',
    lv: [['Base do IRPJ', 'Receita × presunção.'], ['IRPJ 15%', 'Base × 15%.'], ['Adicional', '(Base − 60.000) × 10%.'], ['IRPJ total', '15% + adicional.'], ['CSLL', 'Receita × presunção CSLL × 9%.']] } });

topic({ id: 'profissao', mod: 'm9', title: 'Profissão contábil, normas e auditoria',
  lesson: `<ul><li><b>CFC</b> (Conselho Federal de Contabilidade) e <b>CRCs</b> (regionais) registram e fiscalizam a profissão; o CFC edita as <b>NBC</b> (Normas Brasileiras de Contabilidade).</li>
  <li><b>CPC</b> (Comitê de Pronunciamentos Contábeis) emite os pronunciamentos convergentes com as <b>IFRS</b>; o CFC e os reguladores (CVM etc.) os aprovam.</li>
  <li><b>Lei 6.404/76</b> (S.A.) com a <b>Lei 11.638/07</b>: base legal das demonstrações e da convergência às IFRS.</li>
  <li>Para obter registro no CRC é exigido o <b>Exame de Suficiência</b>.</li>
  <li><b>Auditoria independente</b> (NBC TA): opinião <b>não modificada</b> (sem ressalva) ou modificada: <b>com ressalva</b>, <b>adversa</b> ou <b>abstenção de opinião</b>.</li>
  <li><b>Código de Ética Profissional do Contador</b>: sigilo, zelo, independência; o contador não pode assinar trabalho que não fez ou orientou.</li></ul>`,
  gen: teoria(BANCO_PROFISSAO, 'Separe: quem edita normas (CFC/CPC), quem registra e fiscaliza (CRC), quem elabora (administração), quem opina (auditor). Auditoria: é relevante? é generalizado? faltou evidência?'),
  guia: { f: [['CFC', 'edita as NBC; órgão máximo', 'federal'], ['CRC', 'registra e fiscaliza', 'regional'], ['CPC', 'pronunciamentos convergentes às IFRS', 'técnico'], ['Lei 6.404/76 + 11.638/07', 'base legal das demonstrações', 'S.A.'],
    ['sem distorção relevante', 'opinião não modificada', 'auditoria'], ['relevante, não generalizada', 'com ressalva', 'auditoria'], ['relevante e generalizada', 'adversa', 'auditoria'], ['sem evidência, generalizado', 'abstenção', 'auditoria']],
    how: 'Para auditoria, faça duas perguntas: o problema é relevante? É generalizado? (ou: faltou evidência?) A combinação dá o tipo de opinião.',
    lv: [['Órgãos da profissão', 'CFC edita, CRC fiscaliza, CPC emite pronunciamentos.'], ['Leis e ética', 'Lei 11.638 = convergência. Sigilo = ética.'], ['Tipos de opinião', 'Relevante? Generalizado?'],
      ['Abstenção e responsabilidades', 'Administração elabora; auditor opina com independência.'], ['Casos de prova', 'Assinar sem fazer/revisar é infração.|Ênfase não modifica a opinião.']] } });
