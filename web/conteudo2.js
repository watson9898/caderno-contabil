// ===== Conteúdo — Módulos 4 a 6 (demonstrações, ajustes, matemática financeira) =====
'use strict';

// =================== MÓDULO 4 · DEMONSTRAÇÕES ===================
topic({ id: 'bp', mod: 'm4', title: 'Balanço Patrimonial: montar e totalizar',
  lesson: `<p>O <b>Balanço Patrimonial (BP)</b> mostra a posição da empresa numa data. Do lado esquerdo o <b>Ativo</b>; do direito o <b>Passivo + PL</b>.</p>
  <table class="tbl"><tr><th>Ativo</th><th>Passivo e PL</th></tr><tr><td>Circulante</td><td>Circulante</td></tr><tr><td>Não circulante: RLP, Investimentos, Imobilizado, Intangível</td><td>Não circulante</td></tr><tr><td></td><td>Patrimônio líquido</td></tr></table>
  <p>As contas do ativo vêm em <b>ordem decrescente de liquidez</b> (do mais fácil de virar dinheiro ao mais difícil); as do passivo, por ordem de <b>exigibilidade</b>.</p>
  <p class="rule">Imobilizado líquido = custo − depreciação acumulada. Total do Ativo = Total do Passivo + PL.</p>`,
  gen(L, R) {
    const ac = [['Caixa', money(R, 1000, 10000)], ['Bancos', money(R, 2000, 30000)], ['Clientes', money(R, 5000, 40000)], ['Estoques', money(R, 5000, 50000)]];
    const anc = [['Veículos', money(R, 20000, 90000, 1000)], ['Móveis e utensílios', money(R, 3000, 20000)]];
    const pc = [['Fornecedores', money(R, 5000, 40000)], ['Salários a pagar', money(R, 2000, 15000)], ['Impostos a recolher', money(R, 1000, 8000)]];
    const pnc = [['Financiamentos de longo prazo', money(R, 10000, 50000, 1000)]];
    const dep = money(R, 2000, anc[0][1] / 2, 100);
    if (soma(ac.map(x => x[1])) + soma(anc.map(x => x[1])) - dep - soma(pc.map(x => x[1])) - pnc[0][1] < 15000) anc[0][1] += money(R, 30000, 80000, 1000);
    const AC = soma(ac.map(x => x[1])), ANC = soma(anc.map(x => x[1])) - (L >= 3 ? dep : 0), AT = AC + ANC, PC = soma(pc.map(x => x[1])), PNC = soma(pnc.map(x => x[1]));
    const lista = R.shuffle(ac.concat(anc, pc, pnc)).map(x => [x[0], brl(x[1])]).concat(L >= 3 ? [['Depreciação acumulada', brl(dep)]] : []);
    const html = `Saldos em 31/12:${tab(lista)}`;
    if (L === 1) return { html: html + 'Qual o total do <b>Ativo circulante</b>?', ans: A.num(AC), hint: 'Dinheiro, clientes e estoques.', steps: [`${ac.map(x => brl(x[1])).join(' + ')} = <b>${brl(AC)}</b>`] };
    if (L === 2) return { html: html + 'Qual o total do <b>Ativo</b>?', ans: A.num(AT), hint: 'AC + ANC.', steps: [`AC = ${brl(AC)}`, `ANC = ${brl(ANC)}`, `Ativo = <b>${brl(AT)}</b>`] };
    if (L === 3) return { html: html + 'Qual o <b>Ativo não circulante líquido</b>?', ans: A.num(ANC), hint: 'Some o imobilizado e tire a depreciação acumulada (redutora).', steps: [`${anc.map(x => brl(x[1])).join(' + ')} − ${brl(dep)} = <b>${brl(ANC)}</b>`] };
    if (L === 4) return { html: html + 'Qual o <b>Patrimônio líquido</b>?', ans: A.num(AT - PC - PNC), hint: 'PL = Ativo (líquido da depreciação) − Passivo (PC + PNC).', steps: [`Ativo = ${brl(AC)} + ${brl(ANC)} = ${brl(AT)}`, `Passivo = ${brl(PC)} + ${brl(PNC)} = ${brl(PC + PNC)}`, `PL = <b>${brl(AT - PC - PNC)}</b>`] };
    const res = money(R, 1000, 10000), cap = AT - PC - PNC - res;
    return { html: html + `O PL é formado por Capital social e Reservas de lucros de ${brl(res)}. Qual o Capital social?`, ans: A.num(cap), hint: 'Ache o PL e tire as reservas.', steps: [`PL = ${brl(AT)} − ${brl(PC + PNC)} = ${brl(AT - PC - PNC)}`, `Capital = ${brl(AT - PC - PNC)} − ${brl(res)} = <b>${brl(cap)}</b>`] };
  },
  guia: { f: [['AC', 'caixa + bancos + clientes + estoques + desp. antecipadas', 'curto prazo'], ['ANC', 'RLP + investimentos + imobilizado + intangível − depreciação/amortização acumuladas', 'longo prazo'],
    ['Ativo total', 'AC + ANC', 'lado esquerdo'], ['Passivo', 'PC + PNC', 'dívidas'], ['PL', 'Ativo − Passivo', 'lado direito, parte dos sócios'], ['ordem do ativo', 'liquidez decrescente', 'caixa primeiro']],
    how: 'Classifique cada conta numa coluna (AC, ANC, PC, PNC, PL). Lembre de subtrair as redutoras. Depois use A = P + PL.',
    lv: [['Ativo circulante', 'Some caixa, bancos, clientes, estoques.'], ['Ativo total', 'AC + ANC.'], ['Imobilizado líquido', 'Custo − depreciação acumulada.'], ['PL', 'Ativo − Passivo.'], ['Capital social', 'PL − reservas.']] } });

function dreDados(R) {
  const RB = money(R, 100000, 600000, 1000), ded = r2(RB * R.pick([0.1, 0.15, 0.2, 0.25])), RL = r2(RB - ded), CMV = r2(RL * R.pick([0.4, 0.45, 0.5, 0.55, 0.6]));
  const LB = r2(RL - CMV), dv = money(R, 5000, LB * 0.2, 100), da = money(R, 5000, LB * 0.2, 100), rf = money(R, 500, 8000, 100), df = money(R, 1000, 15000, 100);
  const ROp = r2(LB - dv - da), LAIR = r2(ROp + rf - df), al = R.pick([15, 24, 34]), IR = r2(Math.max(LAIR, 0) * al / 100), LL = r2(LAIR - IR);
  return { RB, ded, RL, CMV, LB, dv, da, rf, df, ROp, LAIR, al, IR, LL };
}
topic({ id: 'dre', mod: 'm4', title: 'DRE: demonstração do resultado',
  lesson: `<p>A <b>DRE</b> mostra como a empresa chegou ao lucro ou prejuízo do período (regime de competência):</p>
  <table class="tbl"><tr><td>Receita bruta</td><td>(−) Deduções (devoluções, abatimentos, tributos sobre vendas)</td></tr>
  <tr><td>= <b>Receita líquida</b></td><td>(−) CMV / CPV / CSP</td></tr><tr><td>= <b>Lucro bruto</b></td><td>(−) Despesas com vendas, administrativas, outras</td></tr>
  <tr><td>= Resultado antes do resultado financeiro</td><td>(+) Receitas financeiras (−) Despesas financeiras</td></tr>
  <tr><td>= <b>LAIR</b> (lucro antes do IR e CSLL)</td><td>(−) IR e CSLL</td></tr><tr><td>(−) Participações</td><td>= <b>Lucro líquido</b></td></tr></table>
  <p class="ex">Truque: sempre pare em cada "=" e anote o subtotal antes de seguir.</p>`,
  gen(L, R) {
    const d = dreDados(R);
    const linhas = [['Receita bruta de vendas', brl(d.RB)], ['Deduções da receita', brl(d.ded)], ['CMV', brl(d.CMV)], ['Despesas com vendas', brl(d.dv)], ['Despesas administrativas', brl(d.da)], ['Receitas financeiras', brl(d.rf)], ['Despesas financeiras', brl(d.df)]];
    const html = `Dados do ano:${tab(R.shuffle(linhas))}`;
    if (L === 1) return { html: html + 'Qual a <b>receita líquida</b>?', ans: A.num(d.RL), hint: 'RB − deduções.', steps: [`${brl(d.RB)} − ${brl(d.ded)} = <b>${brl(d.RL)}</b>`] };
    if (L === 2) return { html: html + 'Qual o <b>lucro bruto</b>?', ans: A.num(d.LB), hint: 'RL − CMV.', steps: [`RL = ${brl(d.RL)}`, `LB = ${brl(d.RL)} − ${brl(d.CMV)} = <b>${brl(d.LB)}</b>`] };
    if (L === 3) return { html: html + 'Qual o resultado <b>antes do resultado financeiro</b> (operacional)?', ans: A.num(d.ROp), hint: 'LB − despesas com vendas − administrativas.', steps: [`LB = ${brl(d.LB)}`, `${brl(d.LB)} − ${brl(d.dv)} − ${brl(d.da)} = <b>${brl(d.ROp)}</b>`] };
    if (L === 4) return { html: html + 'Qual o <b>LAIR</b>?', ans: A.num(d.LAIR), hint: 'Resultado operacional + receitas financeiras − despesas financeiras.', steps: [`RL ${brl(d.RL)} → LB ${brl(d.LB)} → operacional ${brl(d.ROp)}`, `LAIR = ${brl(d.ROp)} + ${brl(d.rf)} − ${brl(d.df)} = <b>${brl(d.LAIR)}</b>`] };
    return { html: html + `IR e CSLL: ${d.al}% do LAIR. Qual o <b>lucro líquido</b>?`, ans: A.num(d.LL), hint: 'Desça a DRE inteira até o LAIR e tire o IR/CSLL.', steps: [`LAIR = ${brl(d.LAIR)}`, `IR/CSLL = ${d.al}% = ${brl(d.IR)}`, `LL = <b>${brl(d.LL)}</b>`] };
  },
  guia: { f: [['RL = RB − deduções', 'receita líquida', '1º subtotal'], ['LB = RL − CMV', 'lucro bruto', '2º subtotal'], ['LB − despesas operacionais', 'resultado antes do financeiro', '3º subtotal'],
    ['± resultado financeiro', 'LAIR', '4º subtotal'], ['LAIR − IR/CSLL − participações', 'lucro líquido', 'final']],
    how: 'Desça a DRE de cima para baixo, anotando cada subtotal. Cada nível do exercício pede um degrau a mais.',
    lv: [['Receita líquida', 'RB − deduções.'], ['Lucro bruto', 'RL − CMV.'], ['Resultado operacional', 'LB − vendas − administrativas.'], ['LAIR', '+ receitas financeiras − despesas financeiras.'], ['Lucro líquido', 'LAIR − IR/CSLL.']] } });

topic({ id: 'dre-class', mod: 'm4', title: 'Onde cada item entra na DRE',
  lesson: `<p>Saber <b>em que linha</b> cada gasto ou ganho entra evita erros na montagem da DRE.</p>
  <ul><li><b>Deduções da receita</b>: devoluções e cancelamentos, abatimentos, descontos incondicionais, ICMS/PIS/COFINS/ISS sobre vendas.</li>
  <li><b>CMV/CPV</b>: custo do que foi vendido.</li>
  <li><b>Despesas com vendas</b>: comissões de vendedores, propaganda, frete na entrega, perdas estimadas com clientes (PECLD).</li>
  <li><b>Despesas administrativas</b>: salários do escritório, aluguel do escritório, material de expediente, depreciação de bens do escritório.</li>
  <li><b>Resultado financeiro</b>: juros pagos/recebidos, descontos condicionais concedidos/obtidos, rendimentos de aplicações.</li>
  <li><b>Outras receitas/despesas</b>: ganho ou perda na venda de imobilizado.</li></ul>`,
  gen(L, R) {
    const dica = 'Pergunte: reduz a venda (dedução)? É custo do que foi vendido? Gasto para vender ou para administrar? Juro ou desconto por prazo (financeiro)? Venda de imobilizado (outras)?';
    if (R.f() < 0.25) return teoria({ q: [], ...BANCO_DRE }, dica)(L, R);
    const pool = DRE_ITENS.filter(x => x[2] <= L), linhas = [...new Set(pool.map(x => x[1]))];
    const classif = () => { const nv = pool.filter(x => x[2] === L); const [it, k] = R.pick(nv.length && R.f() < 0.6 ? nv : pool);
      const opts = [k, ...R.shuffle(linhas.filter(x => x !== k)).slice(0, 3)];
      return { html: `<b>${it}</b> entra na DRE como:`, ans: A.choice(R, opts.map(x => DRE_L[x]), 0), hint: dica, steps: [`${it} → <b>${DRE_L[k]}</b>`] }; };
    if (L <= 3) return classif();
    if (L === 4 || R.f() < 0.4) { if (R.f() < 0.5) return classif(); const q = qualDestes(R, pool, DRE_L[R.pick(pool)[1]], '', x => DRE_L[x[1]]);
      const k = DRE_ITENS.find(x => x[0] === q.ans.o[q.ans.c])[1]; q.html = `Qual destes itens é <b>${DRE_L[k]}</b>?`; q.steps[0] = `${q.ans.o[q.ans.c]} → <b>${DRE_L[k]}</b>`; q.hint = dica; return q; }
    const nome = k => R.pick(DRE_ITENS.filter(x => x[1] === k && (k !== 'CUS' || x[0].startsWith('Custo'))))[0];
    const rb = money(R, 100000, 900000, 1000), ded = Math.round(rb * R.pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2]) / 100) * 100, rl = rb - ded;
    const cus = Math.round(rl * R.pick([0.4, 0.45, 0.5, 0.55, 0.6, 0.65]) / 100) * 100, lb = rl - cus;
    const dv = money(R, 5000, lb * 0.35, 100), da = money(R, 5000, lb * 0.35, 100), op = lb - dv - da, rf = money(R, 500, 20000, 100), df = money(R, 500, 30000, 100), lair = op + rf - df;
    const rows = R.shuffle([[nome('RB'), rb], [nome('DED'), ded], [nome('CUS'), cus], [nome('DV'), dv], [nome('DA'), da], [nome('RF'), rf], [nome('DF'), df]]);
    const pede = R.pick([['a receita líquida', rl, 1], ['o lucro bruto', lb, 2], ['o resultado antes do resultado financeiro', op, 3], ['o lucro antes do IR e da CSLL (LAIR)', lair, 4]]);
    const st = [`Receita líquida = ${brl(rb)} − ${brl(ded)} = ${brl(rl)}`, `Lucro bruto = ${brl(rl)} − ${brl(cus)} = ${brl(lb)}`, `Antes do financeiro = ${brl(lb)} − ${brl(dv)} − ${brl(da)} = ${brl(op)}`, `LAIR = ${brl(op)} + ${brl(rf)} − ${brl(df)} = ${brl(lair)}`].slice(0, pede[2]);
    return { html: `Itens do mês (fora de ordem):${tab(rows.map(r => [r[0], brl(r[1])]))}Qual é ${pede[0]}? (prejuízo com −)`, ans: A.num(pede[1]),
      hint: 'Classifique cada item na sua linha da DRE e desça: RB − deduções = RL; − custo = LB; − despesas = operacional; ± financeiro = LAIR.', steps: [...st, `Resposta: <b>${brl(pede[1])}</b>`] };
  },
  guia: { f: [['devolução, abatimento, desc. incondicional, tributos s/ venda', 'Deduções da receita', 'topo'], ['custo do que foi vendido', 'CMV/CPV', 'abaixo da RL'], ['comissões, propaganda, frete na venda, PECLD', 'Despesas com vendas', 'operacional'],
    ['escritório: salários, aluguel, depreciação', 'Despesas administrativas', 'operacional'], ['juros, desconto condicional, aplicações', 'Resultado financeiro', 'antes do LAIR'], ['ganho/perda na venda de imobilizado', 'Outras receitas/despesas', 'operacional']],
    how: 'Ache a palavra-chave do item (devolução, comissão, juros, escritório, desconto condicional...) e procure a linha.',
    lv: [['Itens básicos', 'Devolução → dedução. Comissão → vendas. Juros → financeiro.'], ['Tributos e descontos', 'Tributo sobre venda → dedução. Desconto condicional → financeiro.'], ['PECLD e aplicações', 'PECLD → vendas. Rendimento → receita financeira.'],
      ['Casos de prova', 'Frete na venda é despesa; na compra é custo.'], ['Ordem da DRE', 'RL → LB → operacional → LAIR → LL.']] } });

const FLUXOS = [['Recebimento de clientes', 'Operacional'], ['Pagamento a fornecedores', 'Operacional'], ['Pagamento de salários', 'Operacional'], ['Pagamento de impostos sobre vendas', 'Operacional'],
  ['Compra de máquinas à vista', 'Investimento'], ['Venda de um veículo usado da empresa', 'Investimento'], ['Compra de ações de outra empresa (participação)', 'Investimento'], ['Compra de um terreno para a fábrica', 'Investimento'],
  ['Empréstimo bancário obtido', 'Financiamento'], ['Aumento de capital em dinheiro pelos sócios', 'Financiamento'], ['Pagamento do principal de empréstimo', 'Financiamento'], ['Pagamento de dividendos aos sócios', 'Financiamento'],
  ['Pagamento do aluguel do escritório', 'Operacional'], ['Pagamento da conta de energia', 'Operacional'], ['Recebimento por serviços prestados', 'Operacional'], ['Pagamento de imposto de renda', 'Operacional'],
  ['Pagamento de fornecedores de matéria-prima', 'Operacional'], ['Adiantamento recebido de clientes', 'Operacional'], ['Pagamento de comissões a vendedores', 'Operacional'], ['Pagamento de seguros', 'Operacional'],
  ['Pagamento de propaganda', 'Operacional'], ['Recolhimento de INSS e FGTS', 'Operacional'],
  ['Compra de software (intangível)', 'Investimento'], ['Venda de máquina usada', 'Investimento'], ['Empréstimo concedido a empresa coligada', 'Investimento'], ['Recebimento do principal de empréstimo concedido a terceiros', 'Investimento'],
  ['Pagamentos da construção de um galpão próprio', 'Investimento'], ['Venda de participação em outra empresa', 'Investimento'], ['Compra de imóvel para alugar a terceiros', 'Investimento'], ['Compra de veículos para entregas', 'Investimento'],
  ['Captação por emissão de debêntures', 'Financiamento'], ['Recompra de ações da própria empresa', 'Financiamento'], ['Pagamento do principal de arrendamento', 'Financiamento'], ['Emissão de novas ações em dinheiro', 'Financiamento'],
  ['Pagamento do principal de debêntures', 'Financiamento'], ['Financiamento bancário obtido para comprar máquinas', 'Financiamento']];
topic({ id: 'dfc', mod: 'm4', title: 'DFC: demonstração dos fluxos de caixa',
  lesson: `<p>A <b>DFC</b> (CPC 03) explica por que o caixa mudou, em três atividades:</p>
  <ul><li><b>Operacionais</b>: o dia a dia — recebimentos de clientes, pagamentos a fornecedores, salários, impostos.</li>
  <li><b>De investimento</b>: compra e venda de ativos de longo prazo — imobilizado, intangível, participações.</li>
  <li><b>De financiamento</b>: dinheiro dos sócios e de credores — empréstimos obtidos/pagos, aumento de capital, dividendos pagos.</li></ul>
  <p class="rule">Variação do caixa = FC operacional + FC investimento + FC financiamento. Saldo final = saldo inicial + variação.</p>
  <p><b>Método indireto</b>: parte do lucro líquido, soma despesas que não mexem no caixa (depreciação) e ajusta as variações do capital de giro (aumento de clientes e estoques <b>diminui</b> o caixa; aumento de fornecedores <b>aumenta</b>).</p>`,
  gen(L, R) {
    if (L <= 2) { const pool = L === 1 ? FLUXOS.filter((_, i) => i % 4 < 2) : FLUXOS, o = ['Operacional', 'Investimento', 'Financiamento'];
      if (R.f() < 0.45) { const k = R.pick(o); const q = qualDestes(R, pool, k, ''); q.html = `Qual destes é fluxo das atividades <b>${k === 'Operacional' ? 'operacionais' : 'de ' + k.toLowerCase()}</b>?`; q.hint = 'Dia a dia → operacional. Ativo de longo prazo → investimento. Sócios e credores de empréstimo → financiamento.'; return q; }
      const [f, k] = R.pick(pool);
      return { html: `<b>${f}</b> é fluxo de caixa de atividade:`, ans: A.choice(R, o, o.indexOf(k)), hint: 'Dia a dia → operacional. Ativo de longo prazo → investimento. Sócios e credores de empréstimo → financiamento.', steps: [`Resposta: <b>${k}</b>`] }; }
    const fo = money(R, -20000, 80000, 500), fi = -money(R, 5000, 60000, 500), ff = money(R, -30000, 40000, 500), v = fo + fi + ff;
    if (L === 3) return { html: `FC operacional ${brl(fo)}; FC de investimento ${brl(fi)}; FC de financiamento ${brl(ff)}. Qual a variação do caixa? (use − se diminuiu)`, ans: A.num(v), hint: 'Some os três com sinal.', steps: [`${brl(fo)} + (${brl(fi)}) + (${brl(ff)}) = <b>${brl(v)}</b>`] };
    if (L === 4) { const si = money(R, Math.max(1000, -v + 1000), Math.max(5000, -v + 50000), 500); return { html: `Caixa inicial ${brl(si)}. No ano: FC operacional ${brl(fo)}, de investimento ${brl(fi)}, de financiamento ${brl(ff)}. Qual o caixa final?`, ans: A.num(si + v), hint: 'Saldo final = inicial + variação.', steps: [`Variação = ${brl(v)}`, `Final = ${brl(si)} + (${brl(v)}) = <b>${brl(si + v)}</b>`] }; }
    const LL = money(R, 5000, 60000), dep = money(R, 1000, 15000), cli = money(R, -10000, 10000, 500), est = money(R, -10000, 10000, 500), forn = money(R, -8000, 8000, 500);
    const fco = LL + dep - cli - est + forn;
    const sg = x => (x >= 0 ? 'aumento' : 'redução') + ' de ' + brl(Math.abs(x));
    return { html: `Lucro líquido ${brl(LL)}; depreciação do ano ${brl(dep)}; Clientes: ${sg(cli)}; Estoques: ${sg(est)}; Fornecedores: ${sg(forn)}. Qual o fluxo de caixa operacional (método indireto)? (negativo com −)`, ans: A.num(fco),
      hint: 'LL + depreciação − aumento de ativos operacionais + aumento de passivos operacionais.', steps: [`${brl(LL)} + ${brl(dep)}`, `Clientes: ${cli >= 0 ? '−' : '+'} ${brl(Math.abs(cli))}; Estoques: ${est >= 0 ? '−' : '+'} ${brl(Math.abs(est))}; Fornecedores: ${forn >= 0 ? '+' : '−'} ${brl(Math.abs(forn))}`, `FCO = <b>${brl(fco)}</b>`] };
  },
  guia: { f: [['clientes, fornecedores, salários, impostos', 'Operacional', 'dia a dia'], ['compra/venda de imobilizado, intangível, participações', 'Investimento', 'longo prazo'], ['empréstimos, capital, dividendos', 'Financiamento', 'sócios e credores'],
    ['ΔCaixa = FCO + FCI + FCF', 'variação do caixa', 'soma com sinais'], ['Final = inicial + ΔCaixa', 'saldo final', 'conferência com o BP'], ['FCO = LL + depreciação − ↑ativos operac. + ↑passivos operac.', 'método indireto', 'ajuste do lucro']],
    how: 'Para classificar, pergunte quem está do outro lado: cliente/fornecedor/empregado → operacional; um bem de longo prazo → investimento; sócio ou banco (principal) → financiamento.',
    lv: [['Classificação básica', 'Dia a dia, bem de longo prazo ou sócios/credores?'], ['Todos os fluxos', 'Dividendos pagos e empréstimos → financiamento.'], ['Variação do caixa', 'Some os três fluxos com sinal.'],
      ['Saldo final', 'Inicial + variação.'], ['Método indireto', 'LL + depreciação.|Ativo operacional subiu → tira; passivo subiu → soma.']] } });

topic({ id: 'dmpl', mod: 'm4', title: 'DMPL, reserva legal e dividendos',
  lesson: `<p>A <b>DMPL</b> mostra o que mudou em cada conta do PL: aumentos de capital, lucro do ano, reservas, dividendos.</p>
  <p class="rule">PL final = PL inicial + aumento de capital + lucro líquido − dividendos (± outros ajustes).</p>
  <p><b>Reserva legal</b> (Lei 6.404, art. 193): <b>5% do lucro líquido</b>, até atingir <b>20% do capital social</b>.</p>
  <p><b>Dividendo mínimo obrigatório</b> (art. 202): o percentual do estatuto; se o estatuto for omisso, <b>50%</b> do lucro líquido <b>ajustado</b> (lucro − reserva legal, em geral).</p>
  <p class="ex">LL 100.000 → reserva legal 5.000 → lucro ajustado 95.000 → dividendo 25% = 23.750.</p>`,
  gen(L, R) {
    const PLi = money(R, 50000, 400000, 1000), cap = money(R, 0, 50000, 1000), LL = money(R, 10000, 150000, 1000), div = Math.round(LL * R.pick([0.25, 0.3, 0.5]) / 100) * 100;
    if (L === 1) return { html: `PL inicial ${brl(PLi)}; aumento de capital em dinheiro ${brl(cap)}; lucro líquido ${brl(LL)}; dividendos ${brl(div)}. Qual o PL final?`, ans: A.num(PLi + cap + LL - div), hint: 'Some o que entra, tire os dividendos.', steps: [`${brl(PLi)} + ${brl(cap)} + ${brl(LL)} − ${brl(div)} = <b>${brl(PLi + cap + LL - div)}</b>`] };
    if (L === 2) return { html: `Lucro líquido do ano: ${brl(LL)}. Qual a reserva legal (5%)? (o limite de 20% do capital não foi atingido)`, ans: A.num(r2(LL * 0.05)), hint: '5% do lucro líquido.', steps: [`5% × ${brl(LL)} = <b>${brl(r2(LL * 0.05))}</b>`] };
    const capS = money(R, 100000, 500000, 10000), lim = capS * 0.2, saldoRL = r2(lim - R.pick([0.2, 0.4, 0.6, 1.5, 3]) * LL * 0.05), rl = r2(Math.max(0, Math.min(LL * 0.05, lim - saldoRL)));
    if (L === 3) return { html: `Capital social ${brl(capS)}; saldo atual da reserva legal ${brl(saldoRL)}; lucro líquido ${brl(LL)}. Quanto deve ser constituído de reserva legal?`, ans: A.num(rl),
      hint: 'Calcule 5% do lucro, mas a reserva não pode passar de 20% do capital.', steps: [`5% × LL = ${brl(r2(LL * 0.05))}`, `Limite: 20% × ${brl(capS)} = ${brl(lim)}; falta ${brl(r2(lim - saldoRL))}`, `Constituir o menor: <b>${brl(rl)}</b>`] };
    const p = R.pick([25, 30, 35, 50]), aj = r2(LL * 0.95), dmo = r2(aj * p / 100);
    if (L === 4) return { html: `Lucro líquido ${brl(LL)}; reserva legal de 5%. O estatuto fixa dividendo mínimo de ${p}% do lucro ajustado (LL − reserva legal). Qual o dividendo mínimo?`, ans: A.num(dmo),
      hint: 'Lucro ajustado = LL − 5% do LL.', steps: [`Reserva legal = ${brl(r2(LL * 0.05))}`, `Lucro ajustado = ${brl(aj)}`, `Dividendo = ${p}% × ${brl(aj)} = <b>${brl(dmo)}</b>`] };
    const dm = r2(aj * 0.5), PLf = r2(PLi + cap + LL - dm);
    return { html: `PL inicial ${brl(PLi)}; aumento de capital ${brl(cap)}; lucro líquido ${brl(LL)}; reserva legal 5%; estatuto omisso sobre dividendos (paga-se o mínimo legal, a ser registrado como dividendos a pagar). Qual o PL final?`, ans: A.num(PLf),
      hint: 'Estatuto omisso → 50% do lucro ajustado. Reserva legal fica dentro do PL; os dividendos saem do PL (viram passivo).', steps: [`Lucro ajustado = ${brl(aj)}; dividendo = 50% = ${brl(dm)}`, `A reserva legal só muda de conta dentro do PL.`, `PL final = ${brl(PLi)} + ${brl(cap)} + ${brl(LL)} − ${brl(dm)} = <b>${brl(PLf)}</b>`] };
  },
  guia: { f: [['PL final = PL inicial + capital + LL − dividendos', 'DMPL', 'variação do PL'], ['5% × LL', 'reserva legal', 'até 20% do capital social'], ['20% × capital − saldo da reserva', 'quanto ainda cabe', 'limite da reserva legal'],
    ['LL − reserva legal', 'lucro ajustado (simplificado)', 'base do dividendo'], ['% do estatuto × lucro ajustado (omisso: 50%)', 'dividendo mínimo obrigatório', 'art. 202']],
    how: 'Reserva legal: calcule 5% e compare com o que ainda cabe até 20% do capital (fica o menor). Dividendo: tire a reserva do lucro e aplique o percentual.',
    lv: [['PL final', 'Inicial + capital + lucro − dividendos.'], ['Reserva legal', '5% do lucro líquido.'], ['Limite de 20%', 'Ache quanto falta até 20% do capital.|Constitua o menor valor.'],
      ['Dividendo mínimo', 'Lucro ajustado = LL − reserva.|× percentual do estatuto.'], ['Tudo junto', 'Omisso → 50%.|Reserva não muda o PL total; dividendo diminui.']] } });

// =================== MÓDULO 5 · AJUSTES, IMOBILIZADO E FOLHA ===================
topic({ id: 'deprec', mod: 'm5', title: 'Depreciação pelo método linear',
  lesson: `<p><b>Depreciação</b> é a perda de valor do imobilizado pelo uso, desgaste ou obsolescência, distribuída ao longo da vida útil (CPC 27).</p>
  <p class="rule">Depreciação anual = (custo − valor residual) ÷ vida útil (em anos). Mensal = anual ÷ 12.</p>
  <p>O valor <b>depreciável</b> é custo − valor residual. Terrenos <b>não</b> são depreciados. A depreciação começa quando o bem está pronto para uso.</p>
  <p class="ex">Máquina de R$ 50.000, residual R$ 5.000, vida útil 10 anos → (50.000 − 5.000) ÷ 10 = <b>R$ 4.500 por ano</b>.</p>
  <p>Lançamento: <code>D – Despesa de depreciação / C – Depreciação acumulada</code>.</p>`,
  gen(L, R) {
    const vu = R.pick([4, 5, 8, 10, 20, 25]), anual = money(R, 500, 9000, 100), res = L >= 2 ? money(R, 0, anual * 2, 100) : 0, custo = anual * vu + res;
    if (L <= 2) return { html: `Bem de ${brl(custo)}, vida útil de ${vu} anos${res ? `, valor residual de ${brl(res)}` : ', sem valor residual'}. Depreciação anual?`, ans: A.num(anual),
      hint: '(Custo − residual) ÷ vida útil.', steps: [`(${brl(custo)} − ${brl(res)}) ÷ ${vu} = <b>${brl(anual)}</b>`] };
    if (L === 3) { const m = R.i(2, 11), meses = 12 - m + 1, d = r2(anual / 12 * meses); return { html: `Bem de ${brl(custo)}, vida útil ${vu} anos, residual ${brl(res)}, comprado e posto em uso em 1º de ${['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'][m - 1]}. Depreciação desse <b>primeiro ano</b> (até 31/12)?`, ans: A.num(d),
      hint: 'Calcule a anual, divida por 12 e multiplique pelos meses de uso.', steps: [`Anual = ${brl(anual)}`, `Meses de uso = ${meses}`, `${brl(anual)} ÷ 12 × ${meses} = <b>${brl(d)}</b>`] }; }
    if (L === 4) { const n = R.i(1, vu - 1); return { html: `Bem de ${brl(custo)}, vida útil ${vu} anos, residual ${brl(res)}. Após <b>${n} anos</b> completos, qual o valor contábil (custo − depreciação acumulada)?`, ans: A.num(custo - anual * n),
      hint: 'Acumulada = anual × anos.', steps: [`Anual = ${brl(anual)}`, `Acumulada = ${n} × ${brl(anual)} = ${brl(anual * n)}`, `Valor contábil = <b>${brl(custo - anual * n)}</b>`] }; }
    const taxa = R.pick([4, 10, 20, 25]), c = money(R, 10000, 200000, 1000);
    return { html: `Veículo de ${brl(c)} depreciado à taxa de ${taxa}% ao ano (sem residual). Depreciação <b>mensal</b>?`, ans: A.num(r2(c * taxa / 100 / 12)), hint: 'Anual = custo × taxa. Mensal = anual ÷ 12.', steps: [`Anual = ${taxa}% × ${brl(c)} = ${brl(c * taxa / 100)}`, `Mensal = <b>${brl(r2(c * taxa / 100 / 12))}</b>`] };
  },
  guia: { f: [['(custo − residual) ÷ vida útil', 'depreciação anual', 'método linear'], ['anual ÷ 12', 'depreciação mensal', 'por mês'], ['custo × taxa anual', 'depreciação anual por taxa', 'quando dão a taxa'],
    ['anual × anos', 'depreciação acumulada', 'balanço'], ['custo − acumulada', 'valor contábil', 'imobilizado líquido'], ['100% ÷ vida útil', 'taxa anual', 'ex.: 10 anos → 10% a.a.']],
    how: 'Ache primeiro o valor depreciável (custo − residual). Divida pela vida útil. Para meses, divida por 12 e multiplique pelos meses.',
    lv: [['Sem residual', 'Custo ÷ vida útil.'], ['Com residual', '(Custo − residual) ÷ vida útil.'], ['Ano incompleto', 'Conte os meses de uso.|Anual ÷ 12 × meses.'], ['Valor contábil', 'Custo − anual × anos.'], ['Por taxa', 'Custo × taxa ÷ 12.']] } });

topic({ id: 'sdd', mod: 'm5', title: 'Depreciação: soma dos dígitos dos anos',
  lesson: `<p>Na <b>soma dos dígitos</b> (método acelerado), a depreciação é maior nos primeiros anos.</p>
  <p class="rule">Soma S = 1 + 2 + … + n = n(n + 1) ÷ 2. &nbsp;Ano k (decrescente): fração = (n − k + 1) ÷ S.</p>
  <p class="ex">Vida útil 5 anos → S = 15. Ano 1: 5/15; ano 2: 4/15; ano 3: 3/15… Valor depreciável 30.000 → ano 1 = 10.000; ano 2 = 8.000.</p>
  <p>O CPC 27 permite qualquer método que reflita o padrão de consumo dos benefícios (linear, soma dos dígitos, unidades produzidas).</p>`,
  gen(L, R) {
    const n = R.pick([3, 4, 5, 6, 8, 10]), S = n * (n + 1) / 2, base = S * money(R, 100, 3000, 100), res = L >= 5 ? money(R, 500, 5000, 100) : 0, custo = base + res;
    if (L === 1) { const n1 = R.i(3, 25), S1 = n1 * (n1 + 1) / 2; if (R.f() < 0.5) return { html: `Vida útil de ${n1} anos. Qual a soma dos dígitos?`, ans: A.num(S1), hint: 'n(n + 1) ÷ 2.', steps: [`${n1} × ${n1 + 1} ÷ 2 = <b>${S1}</b>`] };
      const k = R.i(1, n1), fr = r2((n1 - k + 1) / S1 * 100); return { html: `Vida útil de ${n1} anos, soma dos dígitos decrescente. Que percentual do valor depreciável vai para o <b>${k}º ano</b>? (%, 2 casas)`, ans: A.num(fr), hint: 'Fração do ano k = (n − k + 1) ÷ S.', steps: [`S = ${S1}`, `(${n1} − ${k} + 1) ÷ ${S1} = ${n1 - k + 1}/${S1} = <b>${pct(fr)}</b>`] }; }
    if (L === 2) return { html: `Bem de ${brl(custo)}, sem residual, vida útil de ${n} anos, soma dos dígitos decrescente. Depreciação do <b>1º ano</b>?`, ans: A.num(base * n / S), hint: `Fração do 1º ano = ${n}/S.`, steps: [`S = ${S}`, `${n}/${S} × ${brl(base)} = <b>${brl(base * n / S)}</b>`] };
    const k = R.i(2, n);
    if (L === 3) return { html: `Bem de ${brl(custo)}, sem residual, vida útil ${n} anos, soma dos dígitos decrescente. Depreciação do <b>${k}º ano</b>?`, ans: A.num(base * (n - k + 1) / S), hint: 'Fração do ano k = (n − k + 1)/S.', steps: [`S = ${S}`, `Fração = ${n - k + 1}/${S}`, `= <b>${brl(base * (n - k + 1) / S)}</b>`] };
    const kk = R.i(1, n - 1), acum = base * (n * kk - kk * (kk - 1) / 2) / S;
    if (L === 4) return { html: `Bem de ${brl(custo)}, sem residual, vida útil ${n} anos, soma dos dígitos decrescente. Depreciação <b>acumulada</b> ao fim do ${kk}º ano?`, ans: A.num(acum), hint: 'Some as frações dos anos 1 até k.', steps: [`Frações: ${Array.from({ length: kk }, (_, i) => `${n - i}/${S}`).join(' + ')}`, `Acumulada = <b>${brl(acum)}</b>`] };
    return { html: `Bem de ${brl(custo)}, residual ${brl(res)}, vida útil ${n} anos, soma dos dígitos decrescente. Valor contábil ao fim do ${kk}º ano?`, ans: A.num(custo - acum), hint: 'Use o valor depreciável (custo − residual) nas frações.', steps: [`Depreciável = ${brl(base)}`, `Acumulada = ${brl(acum)}`, `Valor contábil = ${brl(custo)} − ${brl(acum)} = <b>${brl(custo - acum)}</b>`] };
  },
  guia: { f: [['S = n(n + 1) ÷ 2', 'soma dos dígitos', 'n = vida útil'], ['(n − k + 1) ÷ S × depreciável', 'depreciação do ano k (decrescente)', 'acelerado'], ['n ÷ S', 'fração do 1º ano', 'a maior'],
    ['soma das frações até k', 'acumulada', 'valor contábil'], ['depreciável = custo − residual', 'base das frações', 'sempre']],
    how: 'Calcule S, escreva as frações do maior para o menor (n/S, (n−1)/S, ...) e multiplique pelo valor depreciável.',
    lv: [['Soma dos dígitos', 'n(n+1)/2.'], ['1º ano', 'n/S × depreciável.'], ['Ano k', '(n − k + 1)/S.'], ['Acumulada', 'Some as frações dos anos.'], ['Com residual', 'Use custo − residual.|Valor contábil = custo − acumulada.']] } });

topic({ id: 'baixa', mod: 'm5', title: 'Venda (baixa) de imobilizado: ganho ou perda',
  lesson: `<p>Ao vender um bem do imobilizado, comparamos o preço com o <b>valor contábil</b>:</p>
  <p class="rule">Resultado = preço de venda − (custo − depreciação acumulada)</p>
  <p>Positivo → <b>ganho</b> (outras receitas). Negativo → <b>perda</b> (outras despesas).</p>
  <p class="ex">Veículo de 60.000 com depreciação acumulada de 36.000 (valor contábil 24.000) vendido por 28.000 → ganho de <b>4.000</b>.</p>`,
  gen(L, R) {
    const custo = money(R, 20000, 150000, 1000), acum = money(R, 2000, custo * 0.9, 500), vc = custo - acum, pv = money(R, Math.max(1000, vc * 0.6), vc * 1.4, 500), res = pv - vc;
    if (L === 1) return { html: `Custo ${brl(custo)}; depreciação acumulada ${brl(acum)}. Qual o valor contábil?`, ans: A.num(vc), hint: 'Custo − acumulada.', steps: [`<b>${brl(vc)}</b>`] };
    if (L === 2) return { html: `Bem com custo ${brl(custo)} e depreciação acumulada ${brl(acum)} vendido por ${brl(pv)}. Resultado da venda? (perda com −)`, ans: A.num(res), hint: 'Preço − valor contábil.', steps: [`VC = ${brl(vc)}`, `${brl(pv)} − ${brl(vc)} = <b>${brl(res)}</b>`] };
    const vu = R.pick([5, 10]), anual = money(R, 1000, 8000, 100), c3 = anual * vu, anos = R.i(1, vu - 1), vc3 = c3 - anual * anos, pv3 = money(R, Math.max(500, vc3 * 0.5), vc3 * 1.5, 100);
    if (L === 3) return { html: `Máquina comprada por ${brl(c3)}, vida útil ${vu} anos (linear, sem residual), vendida após ${anos} anos completos por ${brl(pv3)}. Resultado? (perda com −)`, ans: A.num(pv3 - vc3), hint: 'Calcule a acumulada pelos anos de uso.', steps: [`Anual = ${brl(anual)}; acumulada = ${brl(anual * anos)}`, `VC = ${brl(vc3)}`, `Resultado = <b>${brl(pv3 - vc3)}</b>`] };
    const meses = R.i(13, vu * 12 - 1), acM = r2(c3 / (vu * 12) * meses), vcM = r2(c3 - acM), pvM = money(R, Math.max(500, vcM * 0.5), vcM * 1.5, 100);
    if (L === 4) return { html: `Bem de ${brl(c3)}, vida útil ${vu} anos, linear, sem residual. Vendido após ${meses} meses de uso por ${brl(pvM)}. Resultado? (perda com −)`, ans: A.num(r2(pvM - vcM)), hint: 'Depreciação mensal × meses.', steps: [`Mensal = ${brl(r2(c3 / (vu * 12)))}; acumulada = ${brl(acM)}`, `VC = ${brl(vcM)}`, `Resultado = <b>${brl(r2(pvM - vcM))}</b>`] };
    return { html: `Bem de custo ${brl(custo)} e depreciação acumulada ${brl(acum)} foi vendido com <b>${res >= 0 ? 'ganho' : 'perda'}</b> de ${brl(Math.abs(res))}. Por quanto foi vendido?`, ans: A.num(pv), hint: 'Preço = valor contábil ± resultado.', steps: [`VC = ${brl(vc)}`, `Preço = ${brl(vc)} ${res >= 0 ? '+' : '−'} ${brl(Math.abs(res))} = <b>${brl(pv)}</b>`] };
  },
  guia: { f: [['custo − depreciação acumulada', 'valor contábil', 'base da comparação'], ['preço − valor contábil', 'ganho (+) ou perda (−)', 'outras receitas/despesas'], ['preço = VC + ganho (ou − perda)', 'preço de venda', 'problema inverso']],
    how: 'Sempre ache o valor contábil na data da venda e compare com o preço.',
    lv: [['Valor contábil', 'Custo − acumulada.'], ['Ganho ou perda', 'Preço − VC.'], ['Acumulada por anos', 'Anual × anos de uso.'], ['Acumulada por meses', 'Mensal × meses.'], ['Problema inverso', 'Preço = VC ± resultado.']] } });

topic({ id: 'pecld', mod: 'm5', title: 'Perdas estimadas com clientes (PECLD)',
  lesson: `<p>Parte dos clientes não vai pagar. A <b>PECLD</b> (perdas estimadas com créditos de liquidação duvidosa, antiga PDD) reconhece essa perda esperada como despesa, numa conta <b>redutora</b> de Clientes.</p>
  <p class="rule">Saldo necessário = % estimado × saldo de Clientes. Complemento = necessário − saldo existente (se negativo, é reversão).</p>
  <p>Quando um cliente é dado como incobrável e já existe PECLD: <code>D – PECLD / C – Clientes</code> (não gera nova despesa).</p>
  <p class="ex">Clientes 200.000; estimativa 3% → necessário 6.000. Saldo existente 2.500 → complementar <b>3.500</b>.</p>`,
  gen(L, R) {
    const cli = money(R, 20000, 500000, 1000), p = R.pick([1, 2, 2.5, 3, 4, 5]), nec = r2(cli * p / 100);
    if (L === 1) return { html: `Clientes ${brl(cli)}; perda estimada de ${num(p)}%. Qual o saldo necessário da PECLD?`, ans: A.num(nec), hint: '% × clientes.', steps: [`${num(p)}% × ${brl(cli)} = <b>${brl(nec)}</b>`] };
    const ex = r2(nec * R.pick([0.2, 0.4, 0.5, 0.7]));
    if (L === 2) return { html: `Clientes ${brl(cli)}; estimativa ${num(p)}%; saldo atual da PECLD ${brl(ex)}. Qual o complemento (despesa do período)?`, ans: A.num(r2(nec - ex)), hint: 'Necessário − existente.', steps: [`Necessário = ${brl(nec)}`, `Complemento = ${brl(nec)} − ${brl(ex)} = <b>${brl(r2(nec - ex))}</b>`] };
    const exAlto = r2(nec * R.pick([1.2, 1.5, 2]));
    if (L === 3) return { html: `Clientes ${brl(cli)}; estimativa ${num(p)}%; saldo atual da PECLD ${brl(exAlto)}. Qual o valor da reversão?`, ans: A.num(r2(exAlto - nec)), hint: 'Existente maior que o necessário → reverte a diferença.', steps: [`Necessário = ${brl(nec)}`, `Reversão = ${brl(exAlto)} − ${brl(nec)} = <b>${brl(r2(exAlto - nec))}</b>`] };
    const baixa = r2(ex * R.pick([0.3, 0.5, 0.8]));
    if (L === 4) return { html: `PECLD com saldo de ${brl(ex)}. Um cliente de ${brl(baixa)} foi considerado incobrável e baixado contra a PECLD. Qual o novo saldo da PECLD?`, ans: A.num(r2(ex - baixa)), hint: 'A baixa usa a PECLD (D – PECLD / C – Clientes).', steps: [`${brl(ex)} − ${brl(baixa)} = <b>${brl(r2(ex - baixa))}</b>`] };
    return { html: `Clientes ${brl(cli)}; estimativa ${num(p)}%. Qual o valor <b>líquido</b> de Clientes no balanço?`, ans: A.num(r2(cli - nec)), hint: 'Clientes − PECLD.', steps: [`PECLD = ${brl(nec)}`, `Líquido = ${brl(cli)} − ${brl(nec)} = <b>${brl(r2(cli - nec))}</b>`] };
  },
  guia: { f: [['% × clientes', 'PECLD necessária', 'estimativa'], ['necessária − existente', 'complemento (despesa)', 'quando falta'], ['existente − necessária', 'reversão (receita)', 'quando sobra'],
    ['D – PECLD / C – Clientes', 'baixa de incobrável', 'usa a estimativa'], ['clientes − PECLD', 'clientes líquido', 'balanço']],
    how: 'Ache sempre o saldo NECESSÁRIO primeiro; depois compare com o que já existe.',
    lv: [['Saldo necessário', '% × clientes.'], ['Complemento', 'Necessário − existente.'], ['Reversão', 'Existente − necessário.'], ['Baixa', 'Saldo − cliente baixado.'], ['Clientes líquido', 'Clientes − PECLD.']] } });

topic({ id: 'folha', mod: 'm5', title: 'Folha de pagamento e encargos',
  lesson: `<p>Na folha, separe o que é <b>desconto do empregado</b> do que é <b>encargo da empresa</b>:</p>
  <ul><li><b>Descontos do empregado</b> (saem do salário): INSS do empregado (tabela progressiva — aqui usamos uma alíquota dada), IRRF, vale-transporte (até <b>6% do salário-base</b>), faltas.</li>
  <li><b>Encargos da empresa</b> (custo a mais): <b>FGTS 8%</b> sobre a remuneração, INSS patronal (em geral 20%), RAT e terceiros.</li></ul>
  <p class="rule">Salário líquido = bruto − descontos do empregado. Custo da empresa = bruto + encargos.</p>
  <p><b>Hora extra</b>: valor-hora = salário ÷ 220 (jornada de 44 h semanais), com adicional mínimo de <b>50%</b>. <b>Férias</b>: salário + 1/3. <b>13º proporcional</b>: salário ÷ 12 × meses trabalhados (15 dias ou mais contam o mês).</p>`,
  gen(L, R) {
    const sal = money(R, 1800, 9000, L === 1 ? 10 : 100);
    if (L === 1) return { html: `Salário bruto ${brl(sal)}. Qual o FGTS que a empresa deposita (8%)?`, ans: A.num(r2(sal * 0.08)), hint: '8% do salário; não é descontado do empregado.', steps: [`8% × ${brl(sal)} = <b>${brl(r2(sal * 0.08))}</b>`] };
    const inssA = R.pick([7.5, 9, 11, 12]), ir = money(R, 0, sal * 0.08, 10);
    if (L === 2) { const liq = r2(sal - sal * inssA / 100 - ir); return { html: `Salário bruto ${brl(sal)}. INSS do empregado: considere ${num(inssA)}%. IRRF: ${brl(ir)}. Salário líquido?`, ans: A.num(liq), hint: 'Bruto − INSS − IRRF. FGTS não é descontado.', steps: [`INSS = ${brl(r2(sal * inssA / 100))}`, `Líquido = ${brl(sal)} − ${brl(r2(sal * inssA / 100))} − ${brl(ir)} = <b>${brl(liq)}</b>`] }; }
    const h = R.i(2, 20), vh = sal / 220, he = r2(vh * 1.5 * h);
    if (L === 3) return { html: `Salário ${brl(sal)} (220 h/mês). O empregado fez ${h} horas extras com adicional de 50%. Valor das horas extras?`, ans: A.num(he), hint: 'Valor-hora = salário ÷ 220; extra = valor-hora × 1,5 × horas.', steps: [`Valor-hora = ${brl(r2(vh))}`, `${brl(r2(vh))} × 1,5 × ${h} = <b>${brl(he)}</b>`] };
    if (L === 4) { const m = R.i(1, 11), d13 = r2(sal / 12 * m), fer = r2(sal * 4 / 3); const qual = R.f() < 0.5;
      return qual ? { html: `Salário ${brl(sal)}. Empregado admitido trabalhou ${m} meses no ano. 13º salário proporcional?`, ans: A.num(d13), hint: 'Salário ÷ 12 × meses.', steps: [`${brl(sal)} ÷ 12 × ${m} = <b>${brl(d13)}</b>`] }
        : { html: `Salário ${brl(sal)}. Quanto o empregado recebe de férias (salário + 1/3)?`, ans: A.num(fer), hint: 'Salário × 4/3.', steps: [`${brl(sal)} + ${brl(r2(sal / 3))} = <b>${brl(fer)}</b>`] }; }
    const pat = R.pick([20, 27.8]), custo = r2(sal * (1 + 0.08 + pat / 100));
    return { html: `Salário bruto ${brl(sal)}. Encargos da empresa: FGTS 8% e INSS patronal + outros ${num(pat)}%. Custo mensal total da empresa com este empregado (sem provisões)?`, ans: A.num(custo), hint: 'Bruto + FGTS + INSS patronal. Os descontos do empregado não mudam o custo da empresa.', steps: [`FGTS = ${brl(r2(sal * 0.08))}; patronal = ${brl(r2(sal * pat / 100))}`, `Custo = <b>${brl(custo)}</b>`] };
  },
  guia: { f: [['8% × remuneração', 'FGTS (encargo da empresa)', 'não desconta do empregado'], ['bruto − INSS empregado − IRRF − VT − faltas', 'salário líquido', 'o que o empregado recebe'], ['salário ÷ 220', 'valor-hora', 'jornada 44 h/semana'],
    ['valor-hora × 1,5 × horas', 'horas extras (50%)', 'adicional mínimo'], ['salário × 4/3', 'férias com 1/3', 'gozo de férias'], ['salário ÷ 12 × meses', '13º proporcional', '≥ 15 dias conta o mês'], ['bruto + FGTS + INSS patronal', 'custo da empresa', 'encargos']],
    how: 'Antes de calcular, separe: isto sai do bolso do empregado (desconto) ou é a empresa que paga a mais (encargo)?',
    lv: [['FGTS', '8% do salário.'], ['Salário líquido', 'Bruto − INSS − IRRF.'], ['Horas extras', 'Salário ÷ 220 × 1,5 × horas.'], ['13º e férias', '13º: ÷12 × meses. Férias: × 4/3.'], ['Custo da empresa', 'Bruto + todos os encargos.']] } });

// =================== MÓDULO 6 · MATEMÁTICA FINANCEIRA ===================
topic({ id: 'jsimples', mod: 'm6', title: 'Juros simples',
  lesson: `<p>Nos <b>juros simples</b>, os juros de cada período são calculados sempre sobre o capital inicial.</p>
  <p class="rule">J = C · i · n &nbsp;&nbsp; M = C · (1 + i · n)</p>
  <p>C = capital, i = taxa (na forma decimal: 2% = 0,02), n = prazo. <b>Taxa e prazo na mesma unidade!</b> (taxa mensal com prazo em meses.)</p>
  <p class="ex">C = 10.000, i = 2% a.m., n = 6 meses → J = 10.000 × 0,02 × 6 = <b>1.200</b>; M = <b>11.200</b>.</p>`,
  gen(L, R) {
    const C = money(R, 1000, 100000, 100), i = R.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), n = R.i(2, 24), J = r2(C * i / 100 * n);
    if (L === 1) return { html: `C = ${brl(C)}, i = ${num(i)}% a.m., n = ${n} meses. Juros simples?`, ans: A.num(J), hint: 'J = C · i · n (i em decimal).', steps: [`${brl(C)} × ${num(i / 100, 4)} × ${n} = <b>${brl(J)}</b>`] };
    if (L === 2) return { html: `C = ${brl(C)}, i = ${num(i)}% a.m., n = ${n} meses. Montante (juros simples)?`, ans: A.num(r2(C + J)), hint: 'M = C + J.', steps: [`J = ${brl(J)}`, `M = <b>${brl(r2(C + J))}</b>`] };
    if (L === 3) { const ia = i * 12; return { html: `C = ${brl(C)}, taxa de ${num(ia)}% <b>ao ano</b>, prazo ${n} <b>meses</b>. Juros simples?`, ans: A.num(J), hint: 'Converta: taxa anual ÷ 12 = mensal (juros simples: taxas proporcionais).', steps: [`i = ${num(ia)}% ÷ 12 = ${num(i)}% a.m.`, `J = <b>${brl(J)}</b>`] }; }
    if (L === 4) return { html: `Capital de ${brl(C)} rendeu ${brl(J)} de juros simples em ${n} meses. Qual a taxa mensal (%)?`, ans: A.num(i), hint: 'i = J ÷ (C · n).', steps: [`i = ${brl(J)} ÷ (${brl(C)} × ${n}) = ${num(i / 100, 4)} = <b>${num(i)}%</b>`] };
    const M = r2(C + J);
    return { html: `Que capital, aplicado a ${num(i)}% a.m. em juros simples por ${n} meses, gera montante de ${brl(M)}?`, ans: A.num(C), hint: 'C = M ÷ (1 + i·n).', steps: [`1 + ${num(i / 100, 4)} × ${n} = ${num(1 + i / 100 * n, 4)}`, `C = ${brl(M)} ÷ ${num(1 + i / 100 * n, 4)} = <b>${brl(C)}</b>`] };
  },
  guia: { f: [['J = C·i·n', 'juros simples', 'i em decimal'], ['M = C·(1 + i·n)', 'montante', 'capital + juros'], ['i = J ÷ (C·n)', 'taxa', 'quando dão os juros'], ['C = M ÷ (1 + i·n)', 'capital (valor presente)', 'problema inverso'],
    ['taxa anual ÷ 12', 'taxa mensal proporcional', 'só em juros simples']],
    how: 'Antes de usar a fórmula, ponha a taxa em decimal e na mesma unidade do prazo.',
    lv: [['Juros', 'J = C·i·n.'], ['Montante', 'M = C + J.'], ['Converter a taxa', 'Anual ÷ 12 = mensal.'], ['Achar a taxa', 'i = J ÷ (C·n).'], ['Achar o capital', 'C = M ÷ (1 + i·n).']] } });

topic({ id: 'jcompostos', mod: 'm6', title: 'Juros compostos',
  lesson: `<p>Nos <b>juros compostos</b>, os juros de cada período entram no capital e passam a render juros ("juros sobre juros").</p>
  <p class="rule">M = C · (1 + i)<sup>n</sup> &nbsp;&nbsp; C = M ÷ (1 + i)<sup>n</sup> &nbsp;&nbsp; J = M − C</p>
  <p>É o regime usado em financiamentos, aplicações e no mercado em geral. Use a calculadora: (1 + i) elevado a n.</p>
  <p class="ex">10.000 a 2% a.m. por 3 meses: M = 10.000 × 1,02³ = 10.000 × 1,061208 = <b>10.612,08</b>.</p>`,
  gen(L, R) {
    const C = money(R, 1000, 50000, 100), i = R.pick([1, 1.5, 2, 2.5, 3, 5, 8, 10]), n = R.i(2, 12), f = Math.pow(1 + i / 100, n), M = r2(C * f);
    if (L === 1) { const n2 = R.i(2, 3), M2 = r2(C * Math.pow(1 + i / 100, n2)); return { html: `C = ${brl(C)}, i = ${num(i)}% a.m., n = ${n2} meses. Montante (juros compostos)?`, ans: A.num(M2), hint: 'M = C · (1 + i)ⁿ.', steps: [`(1 + ${num(i / 100, 4)})<sup>${n2}</sup> = ${num(Math.pow(1 + i / 100, n2), 6)}`, `M = <b>${brl(M2)}</b>`] }; }
    if (L === 2) return { html: `C = ${brl(C)}, i = ${num(i)}% a.m., n = ${n} meses. Montante?`, ans: A.num(M), hint: 'M = C · (1 + i)ⁿ.', steps: [`Fator = ${num(f, 6)}`, `M = <b>${brl(M)}</b>`] };
    if (L === 3) return { html: `C = ${brl(C)}, i = ${num(i)}% a.m., n = ${n} meses. Quanto de <b>juros</b> (compostos)?`, ans: A.num(r2(M - C)), hint: 'J = M − C.', steps: [`M = ${brl(M)}`, `J = <b>${brl(r2(M - C))}</b>`] };
    if (L === 4) { const Mv = money(R, 5000, 80000, 100), Cv = r2(Mv / f); return { html: `Quanto aplicar hoje, a ${num(i)}% a.m. (compostos), para ter ${brl(Mv)} daqui a ${n} meses?`, ans: A.num(Cv), hint: 'C = M ÷ (1 + i)ⁿ.', steps: [`Fator = ${num(f, 6)}`, `C = ${brl(Mv)} ÷ ${num(f, 6)} = <b>${brl(Cv)}</b>`] }; }
    const k = R.i(2, 8), base = R.pick([1000, 2000, 2500, 4000, 5000, 8000, 10000, 20000]), ii = R.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]);
    return { html: `Um capital de ${brl(base)} virou ${brl(r2(base * Math.pow(1 + ii / 100, k)))} a juros compostos de ${ii}% ao período. Quantos períodos?`, ans: A.num(k), hint: 'n = ln(M/C) ÷ ln(1 + i).', steps: [`M/C = ${num(Math.pow(1 + ii / 100, k), 6)}`, `n = ln(${num(Math.pow(1 + ii / 100, k), 6)}) ÷ ln(${num(1 + ii / 100, 2)}) = <b>${k}</b>`] };
  },
  guia: { f: [['M = C·(1 + i)ⁿ', 'montante composto', 'juros sobre juros'], ['C = M ÷ (1 + i)ⁿ', 'valor presente', 'trazer para hoje'], ['J = M − C', 'juros', 'depois do montante'], ['n = ln(M/C) ÷ ln(1 + i)', 'prazo', 'quando falta o tempo']],
    how: 'Calcule primeiro o fator (1 + i)ⁿ com bastante casas decimais; depois multiplique (futuro) ou divida (presente).',
    lv: [['Montante em poucos períodos', 'Fator (1 + i)ⁿ.|× C.'], ['Montante', 'Mesmo método.'], ['Juros', 'M − C.'], ['Valor presente', 'M ÷ fator.'], ['Prazo', 'Use logaritmo.']] } });

topic({ id: 'desconto', mod: 'm6', title: 'Desconto de duplicatas (desconto simples)',
  lesson: `<p>Descontar uma duplicata é receber hoje, do banco, um título que vence no futuro, pagando um desconto.</p>
  <p class="rule"><b>Desconto comercial (por fora)</b>: D = N · d · n &nbsp; Valor líquido = N − D</p>
  <p><b>Desconto racional (por dentro)</b>: D = N · i · n ÷ (1 + i · n) — é o juro simples sobre o valor atual.</p>
  <p>N = valor nominal (de face), d = taxa de desconto, n = prazo até o vencimento. O banco ainda pode cobrar tarifas.</p>
  <p class="ex">Duplicata de 20.000 descontada 3 meses antes a 2% a.m. (comercial) → D = 20.000 × 0,02 × 3 = <b>1.200</b>; líquido 18.800.</p>`,
  gen(L, R) {
    const N = money(R, 2000, 80000, 100), d = R.pick([1, 1.5, 2, 2.5, 3, 4]), n = R.i(1, 6), D = r2(N * d / 100 * n);
    if (L === 1) return { html: `Duplicata de ${brl(N)}, descontada ${n} mês(es) antes do vencimento, taxa ${num(d)}% a.m. (desconto comercial). Valor do desconto?`, ans: A.num(D), hint: 'D = N · d · n.', steps: [`${brl(N)} × ${num(d / 100, 4)} × ${n} = <b>${brl(D)}</b>`] };
    if (L === 2) return { html: `Duplicata de ${brl(N)}, ${n} mês(es) antes do vencimento, ${num(d)}% a.m. (comercial). Valor líquido recebido?`, ans: A.num(r2(N - D)), hint: 'N − D.', steps: [`D = ${brl(D)}`, `Líquido = <b>${brl(r2(N - D))}</b>`] };
    const dias = R.pick([30, 45, 60, 72, 90, 120]), Dd = r2(N * d / 100 / 30 * dias), tar = money(R, 10, 80, 5);
    if (L === 3) return { html: `Duplicata de ${brl(N)} descontada ${dias} dias antes do vencimento, a ${num(d)}% a.m. (comercial, mês de 30 dias), com tarifa de ${brl(tar)}. Valor líquido?`, ans: A.num(r2(N - Dd - tar)), hint: 'Taxa diária = mensal ÷ 30.', steps: [`D = ${brl(N)} × ${num(d / 100, 4)} ÷ 30 × ${dias} = ${brl(Dd)}`, `Líquido = ${brl(N)} − ${brl(Dd)} − ${brl(tar)} = <b>${brl(r2(N - Dd - tar))}</b>`] };
    const Dr = r2(N * d / 100 * n / (1 + d / 100 * n));
    if (L === 4) return { html: `Título de ${brl(N)} resgatado ${n} mês(es) antes, taxa ${num(d)}% a.m., <b>desconto racional simples</b>. Valor do desconto?`, ans: A.num(Dr), hint: 'D = N·i·n ÷ (1 + i·n).', steps: [`N·i·n = ${brl(D)}`, `÷ ${num(1 + d / 100 * n, 4)} = <b>${brl(Dr)}</b>`] };
    const ief = r2(D / (N - D) / n * 100);
    return { html: `Duplicata de ${brl(N)} descontada ${n} mês(es) antes a ${num(d)}% a.m. (comercial). Qual a taxa <b>efetiva</b> mensal de juros simples paga (juros ÷ valor líquido ÷ prazo), em %?`, ans: A.num(ief), hint: 'O desconto é o juro; o valor líquido é o capital realmente recebido.', steps: [`D = ${brl(D)}; líquido = ${brl(r2(N - D))}`, `i = ${brl(D)} ÷ ${brl(r2(N - D))} ÷ ${n} = <b>${pct(ief)}</b> a.m.`] };
  },
  guia: { f: [['D = N·d·n', 'desconto comercial (por fora)', 'bancos'], ['VL = N − D', 'valor líquido', 'o que a empresa recebe'], ['d ÷ 30 × dias', 'taxa por dias', 'prazo em dias'],
    ['D = N·i·n ÷ (1 + i·n)', 'desconto racional (por dentro)', 'juros sobre o valor atual'], ['i efetiva = D ÷ VL ÷ n', 'taxa efetiva', 'custo real da operação']],
    how: 'Identifique se o desconto é comercial (por fora, sobre o nominal) ou racional (por dentro). Converta o prazo para a unidade da taxa.',
    lv: [['Desconto comercial', 'N × d × n.'], ['Valor líquido', 'N − D.'], ['Prazo em dias e tarifa', 'Taxa ÷ 30 × dias.|Tire a tarifa também.'], ['Desconto racional', 'N·i·n ÷ (1 + i·n).'], ['Taxa efetiva', 'D ÷ VL ÷ n.']] } });

topic({ id: 'taxas', mod: 'm6', title: 'Taxas equivalentes, nominais e efetivas',
  lesson: `<p><b>Taxas equivalentes</b> (juros compostos) geram o mesmo montante em prazos diferentes:</p>
  <p class="rule">(1 + i<sub>anual</sub>) = (1 + i<sub>mensal</sub>)<sup>12</sup></p>
  <p><b>Taxa nominal</b>: dita num período, mas capitalizada em outro (ex.: 12% a.a. capitalizada mensalmente). A taxa efetiva do período de capitalização é a <b>proporcional</b>: 12% ÷ 12 = 1% a.m.; a efetiva anual fica (1,01)<sup>12</sup> − 1 = <b>12,68%</b>.</p>
  <p><b>Taxa real</b> (descontando a inflação): (1 + aparente) = (1 + real) · (1 + inflação).</p>`,
  gen(L, R) {
    const PER = [['anual', 12], ['semestral', 6], ['trimestral', 3], ['bimestral', 2]];
    if (L === 1) { const im = R.pick([0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.5, 4, 4.5, 5]), [nm, k] = R.pick(PER);
      if (R.f() < 0.5) return { html: `Juros <b>simples</b>: qual a taxa ${nm} proporcional a ${num(im)}% a.m.?`, ans: A.num(r2(im * k)), hint: `Simples: multiplique pelo número de meses (${k}).`, steps: [`${num(im)}% × ${k} = <b>${pct(im * k)}</b>`] };
      return { html: `Juros <b>simples</b>: qual a taxa mensal proporcional a ${num(im * k)}% ao período ${nm.replace('al', 'al')} (${k} meses)?`, ans: A.num(im), hint: `Simples: divida por ${k}.`, steps: [`${num(im * k)}% ÷ ${k} = <b>${pct(im)}</b>`] }; }
    if (L === 2) { const im = R.i(5, 50) / 10, [nm, k] = R.pick(PER), ie = r2((Math.pow(1 + im / 100, k) - 1) * 100);
      return { html: `Juros compostos: qual a taxa ${nm} equivalente a ${num(im)}% a.m.? (%, 2 casas)`, ans: A.num(ie), hint: `(1 + i)^${k} − 1.`, steps: [`(1 + ${num(im / 100, 4)})<sup>${k}</sup> = ${num(1 + ie / 100, 6)}`, `− 1 → <b>${pct(ie)}</b>`] }; }
    if (L === 3) { const [nm, k] = R.pick(PER.slice(0, 3)), ip = R.i(k === 12 ? 12 : 6, k === 12 ? 90 : 40) / 2, imq = r2((Math.pow(1 + ip / 100, 1 / k) - 1) * 100);
      return { html: `Juros compostos: qual a taxa mensal equivalente a ${num(ip)}% ao período ${nm} (${k} meses)? (%, 2 casas)`, ans: A.num(imq), hint: `(1 + i do período)^(1/${k}) − 1.`, steps: [`(${num(1 + ip / 100, 4)})<sup>1/${k}</sup> − 1 = <b>${pct(imq)}</b> a.m.`] }; }
    if (L === 4) { const nom = R.i(6, 48), [cap, k] = R.pick([['mensalmente', 12], ['bimestralmente', 6], ['trimestralmente', 4], ['semestralmente', 2]]), ip = nom / k, ef = r2((Math.pow(1 + ip / 100, k) - 1) * 100);
      return { html: `Taxa nominal de ${nom}% a.a. capitalizada ${cap}. Qual a taxa efetiva anual? (%, 2 casas)`, ans: A.num(ef), hint: `Taxa do período = nominal ÷ ${k}; depois (1 + i)^${k} − 1.`, steps: [`Taxa do período = ${num(ip, 4)}%`, `(1 + ${num(ip / 100, 6)})<sup>${k}</sup> − 1 = <b>${pct(ef)}</b>`] }; }
    const ap = R.i(6, 25), inf = R.i(4, 20) / 2, real = r2(((1 + ap / 100) / (1 + inf / 100) - 1) * 100);
    if (R.f() < 0.35) { const rr = R.i(2, 12), apa = r2(((1 + rr / 100) * (1 + inf / 100) - 1) * 100);
      return { html: `Quer-se ganho real de ${rr}% num ano com inflação de ${num(inf)}%. Qual deve ser a taxa aparente (nominal)? (%, 2 casas)`, ans: A.num(apa), hint: '(1 + real) × (1 + inflação) − 1.', steps: [`${num(1 + rr / 100, 4)} × ${num(1 + inf / 100, 4)} − 1 = <b>${pct(apa)}</b>`] }; }
    return { html: `Uma aplicação rendeu ${num(ap)}% no ano e a inflação foi de ${num(inf)}%. Qual a taxa <b>real</b>? (%, 2 casas; negativa com −)`, ans: A.num(real), hint: '(1 + aparente) ÷ (1 + inflação) − 1.', steps: [`${num(1 + ap / 100, 4)} ÷ ${num(1 + inf / 100, 4)} − 1 = <b>${pct(real)}</b>`] };
  },
  guia: { f: [['i simples anual = i mensal × 12', 'taxa proporcional', 'juros simples'], ['(1 + ia) = (1 + im)¹²', 'taxas equivalentes', 'juros compostos'], ['im = (1 + ia)^(1/12) − 1', 'mensal equivalente', 'de anual para mensal'],
    ['nominal ÷ períodos', 'taxa efetiva do período', 'capitalização'], ['(1 + ap) = (1 + real)(1 + inf)', 'taxa real (Fisher)', 'tirar a inflação']],
    how: 'Pergunte: simples ou composto? Simples → multiplique/divida. Composto → potência ou raiz.',
    lv: [['Proporcional (simples)', 'Mensal × 12.'], ['Equivalente anual', '(1 + i)¹² − 1.'], ['Equivalente mensal', 'Raiz 12 de (1 + anual) − 1.'], ['Nominal → efetiva', 'Divida a nominal por 12.|Capitalize 12 vezes.'], ['Taxa real', '(1 + ap)/(1 + inf) − 1.']] } });

topic({ id: 'price', mod: 'm6', title: 'Financiamento: Tabela Price',
  lesson: `<p>Na <b>Tabela Price</b> (sistema francês) as prestações são <b>iguais</b>. No começo a maior parte é juro; com o tempo, a amortização cresce.</p>
  <p class="rule">PMT = PV · i ÷ [1 − (1 + i)<sup>−n</sup>]</p>
  <p>Em cada parcela: juros = saldo devedor anterior × i; amortização = PMT − juros; novo saldo = saldo − amortização.</p>
  <p class="ex">PV 10.000, 2% a.m., 12 parcelas → PMT ≈ 945,60. 1º mês: juros 200,00; amortização 745,60.</p>`,
  gen(L, R) {
    const PV = money(R, 2000, 100000, 500), i = R.pick([1, 1.5, 2, 2.5, 3]) / 100, n = R.pick([3, 4, 5, 6, 10, 12, 24]);
    const pmt = r2(PV * i / (1 - Math.pow(1 + i, -n))), j1 = r2(PV * i), a1 = r2(pmt - j1);
    if (L === 1) return { html: `Financiamento de ${brl(PV)} a ${num(i * 100)}% a.m. Juros da 1ª parcela?`, ans: A.num(j1), hint: 'Juros = saldo × i.', steps: [`${brl(PV)} × ${num(i, 4)} = <b>${brl(j1)}</b>`] };
    if (L === 2) return { html: `Financiamento de ${brl(PV)}, ${n} parcelas mensais iguais (Price), ${num(i * 100)}% a.m. Valor da prestação?`, ans: A.num(pmt), hint: 'PMT = PV·i ÷ [1 − (1 + i)^−n].', steps: [`(1 + i)<sup>−${n}</sup> = ${num(Math.pow(1 + i, -n), 6)}`, `PMT = ${brl(PV)} × ${num(i, 4)} ÷ ${num(1 - Math.pow(1 + i, -n), 6)} = <b>${brl(pmt)}</b>`] };
    if (L === 3) return { html: `Price: ${brl(PV)}, ${n} parcelas de ${brl(pmt)}, ${num(i * 100)}% a.m. Amortização da 1ª parcela?`, ans: A.num(a1), hint: 'Amortização = PMT − juros.', steps: [`Juros = ${brl(j1)}`, `Amortização = ${brl(pmt)} − ${brl(j1)} = <b>${brl(a1)}</b>`] };
    if (L === 4) return { html: `Price: ${brl(PV)}, ${n} parcelas de ${brl(pmt)}, ${num(i * 100)}% a.m. Saldo devedor após a 1ª parcela?`, ans: A.num(r2(PV - a1)), hint: 'Saldo − amortização.', steps: [`Amortização = ${brl(a1)}`, `Saldo = <b>${brl(r2(PV - a1))}</b>`] };
    return { html: `Price: ${brl(PV)}, ${n} parcelas de ${brl(pmt)}. Total de juros pagos no financiamento?`, ans: A.num(r2(n * pmt - PV)), hint: 'Total pago − valor financiado.', steps: [`Total pago = ${n} × ${brl(pmt)} = ${brl(r2(n * pmt))}`, `Juros = <b>${brl(r2(n * pmt - PV))}</b>`] };
  },
  guia: { f: [['PMT = PV·i ÷ [1 − (1 + i)^−n]', 'prestação Price', 'parcelas iguais'], ['saldo × i', 'juros da parcela', 'sobre o saldo anterior'], ['PMT − juros', 'amortização', 'quanto abate da dívida'],
    ['saldo − amortização', 'novo saldo devedor', 'depois de pagar'], ['n·PMT − PV', 'total de juros', 'custo do financiamento']],
    how: 'Calcule a prestação uma vez. Depois, a cada mês: juros sobre o saldo, amortização = PMT − juros, saldo diminui.',
    lv: [['Juros da 1ª parcela', 'PV × i.'], ['Prestação', 'Use a fórmula com (1 + i)^−n.'], ['Amortização', 'PMT − juros.'], ['Saldo devedor', 'PV − amortização.'], ['Total de juros', 'n × PMT − PV.']] } });

topic({ id: 'sac', mod: 'm6', title: 'Financiamento: SAC',
  lesson: `<p>No <b>SAC</b> (sistema de amortização constante) a amortização é igual todo mês; os juros caem e a prestação <b>diminui</b>.</p>
  <p class="rule">A = PV ÷ n &nbsp; Juros da parcela k = saldo antes dela × i &nbsp; Prestação k = A + juros k</p>
  <p>Saldo antes da parcela k = PV − (k − 1)·A. Total de juros = i · A · n(n + 1) ÷ 2.</p>
  <p class="ex">PV 12.000, 1% a.m., 12 meses → A = 1.000. 1ª prestação = 1.000 + 120 = 1.120; 2ª = 1.000 + 110 = 1.110.</p>`,
  gen(L, R) {
    const n = R.pick([4, 5, 6, 8, 10, 12, 20, 24]), A0 = money(R, 200, 5000, 50), PV = A0 * n, i = R.pick([0.5, 1, 1.5, 2, 3]) / 100;
    if (L === 1) return { html: `SAC: ${brl(PV)} em ${n} parcelas. Amortização mensal?`, ans: A.num(A0), hint: 'PV ÷ n.', steps: [`<b>${brl(A0)}</b>`] };
    if (L === 2) return { html: `SAC: ${brl(PV)}, ${n} parcelas, ${num(i * 100)}% a.m. Valor da 1ª prestação?`, ans: A.num(r2(A0 + PV * i)), hint: 'A + juros sobre o saldo inicial.', steps: [`A = ${brl(A0)}; juros = ${brl(r2(PV * i))}`, `1ª = <b>${brl(r2(A0 + PV * i))}</b>`] };
    const k = R.i(2, n), sk = PV - (k - 1) * A0, jk = r2(sk * i);
    if (L === 3) return { html: `SAC: ${brl(PV)}, ${n} parcelas, ${num(i * 100)}% a.m. Juros da ${k}ª parcela?`, ans: A.num(jk), hint: 'Saldo antes da parcela k = PV − (k − 1)·A.', steps: [`Saldo = ${brl(PV)} − ${k - 1} × ${brl(A0)} = ${brl(sk)}`, `Juros = <b>${brl(jk)}</b>`] };
    if (L === 4) return { html: `SAC: ${brl(PV)}, ${n} parcelas, ${num(i * 100)}% a.m. Valor da ${k}ª prestação?`, ans: A.num(r2(A0 + jk)), hint: 'A + juros da parcela k.', steps: [`Juros = ${brl(jk)}`, `Prestação = <b>${brl(r2(A0 + jk))}</b>`] };
    return { html: `SAC: ${brl(PV)}, ${n} parcelas, ${num(i * 100)}% a.m. Total de juros pagos?`, ans: A.num(r2(i * A0 * n * (n + 1) / 2)), hint: 'Os saldos formam uma PA: total = i·A·n(n+1)/2.', steps: [`${num(i, 4)} × ${brl(A0)} × ${n}×${n + 1}/2 = <b>${brl(r2(i * A0 * n * (n + 1) / 2))}</b>`] };
  },
  guia: { f: [['A = PV ÷ n', 'amortização constante', 'SAC'], ['PV − (k − 1)·A', 'saldo antes da parcela k', 'base dos juros'], ['saldo × i', 'juros da parcela', 'decrescem'], ['A + juros', 'prestação', 'decresce'], ['i·A·n(n + 1)/2', 'total de juros', 'soma da PA']],
    how: 'Ache A uma vez. Para a parcela k: saldo antes dela → juros → prestação.',
    lv: [['Amortização', 'PV ÷ n.'], ['1ª prestação', 'A + PV × i.'], ['Juros da parcela k', 'Saldo antes de k × i.'], ['Prestação k', 'A + juros k.'], ['Total de juros', 'Use a fórmula da PA.']] } });

topic({ id: 'vpl', mod: 'm6', title: 'Análise de investimentos: VPL, payback e TIR',
  lesson: `<p><b>VPL</b> (valor presente líquido): traz todos os fluxos para hoje com a taxa mínima de atratividade (TMA) e subtrai o investimento.</p>
  <p class="rule">VPL = −I + FC₁/(1 + i) + FC₂/(1 + i)² + … &nbsp; VPL &gt; 0 → aceitar.</p>
  <p><b>Payback simples</b>: tempo para recuperar o investimento somando os fluxos (sem descontar).</p>
  <p><b>TIR</b>: a taxa que faz o VPL = 0. Se TIR &gt; TMA, o projeto é atrativo.</p>
  <p class="ex">I = 10.000 e um único retorno de 12.100 em 2 anos → TIR: (1 + i)² = 1,21 → i = <b>10%</b>.</p>`,
  gen(L, R) {
    const I = money(R, 10000, 100000, 1000), fc = money(R, I / 5, I / 2, 500), n = R.i(3, 5), i = R.pick([8, 10, 12, 15]) / 100;
    if (L === 1) { const p = r2(I / fc); return { html: `Investimento ${brl(I)}; fluxos anuais iguais de ${brl(fc)}. Payback simples (anos, 2 casas)?`, ans: A.num(p), hint: 'I ÷ fluxo anual.', steps: [`${brl(I)} ÷ ${brl(fc)} = <b>${num(p)} anos</b>`] }; }
    if (L === 2) { const f1 = money(R, 2000, I / 2, 500), f2 = money(R, 2000, I / 2, 500), f3 = money(R, I - f1 - f2 + 1000, I, 500), falta = I - f1 - f2, p = r2(2 + falta / f3);
      return { html: `Investimento ${brl(I)}; fluxos: ano 1 ${brl(f1)}, ano 2 ${brl(f2)}, ano 3 ${brl(f3)}. Payback simples (anos, 2 casas)?`, ans: A.num(p), hint: 'Some até faltar pouco; a fração do ano seguinte é falta ÷ fluxo daquele ano.', steps: [`Após 2 anos recuperou ${brl(f1 + f2)}; falta ${brl(falta)}`, `Fração = ${brl(falta)} ÷ ${brl(f3)} = ${num(falta / f3)}`, `Payback = <b>${num(p)} anos</b>`] }; }
    const pv = r2(soma(Array.from({ length: n }, (_, t) => fc / Math.pow(1 + i, t + 1)))), vpl = r2(pv - I);
    if (L === 3) { const f = money(R, 2000, 50000, 500), t = R.i(1, 4), v = r2(f / Math.pow(1 + i, t)); return { html: `Valor presente de ${brl(f)} recebidos daqui a ${t} ano(s), com TMA de ${num(i * 100)}% a.a.?`, ans: A.num(v), hint: 'FC ÷ (1 + i)ᵗ.', steps: [`${brl(f)} ÷ ${num(Math.pow(1 + i, t), 6)} = <b>${brl(v)}</b>`] }; }
    if (L === 4) return { html: `Investimento ${brl(I)}; ${n} fluxos anuais de ${brl(fc)}; TMA ${num(i * 100)}% a.a. Qual o VPL? (negativo com −)`, ans: A.num(vpl), hint: 'Traga cada fluxo a valor presente, some e tire o investimento.', steps: Array.from({ length: n }, (_, t) => `Ano ${t + 1}: ${brl(fc)} ÷ ${num(Math.pow(1 + i, t + 1), 6)} = ${brl(r2(fc / Math.pow(1 + i, t + 1)))}`).concat([`Soma = ${brl(pv)}`, `VPL = ${brl(pv)} − ${brl(I)} = <b>${brl(vpl)}</b>`]) };
    const tir = R.i(3, 30), t = R.pick([1, 2]), Iv = R.pick([10000, 15000, 20000, 25000, 40000, 50000, 80000, 100000]), F = r2(Iv * Math.pow(1 + tir / 100, t));
    return { html: `Projeto: investe ${brl(Iv)} hoje e recebe ${brl(F)} daqui a ${t} ano(s). Qual a TIR (% a.a.)?`, ans: A.num(tir), hint: '(1 + TIR)ᵗ = F ÷ I.', steps: [`F ÷ I = ${num(F / Iv, 4)}`, `TIR = ${t === 1 ? `${num(F / Iv, 4)} − 1` : `√${num(F / Iv, 4)} − 1`} = <b>${tir}%</b>`] };
  },
  guia: { f: [['VPL = −I + Σ FCₜ/(1 + i)ᵗ', 'valor presente líquido', 'VPL > 0 → aceita'], ['FC ÷ (1 + i)ᵗ', 'valor presente de um fluxo', 'trazer para hoje'], ['I ÷ FC anual', 'payback simples (fluxos iguais)', 'tempo de retorno'],
    ['anos inteiros + falta ÷ fluxo do ano', 'payback (fluxos diferentes)', 'interpolação'], ['taxa com VPL = 0', 'TIR', 'TIR > TMA → aceita']],
    how: 'Payback: some sem descontar. VPL: desconte cada fluxo pelo seu ano. TIR: ache a taxa que zera o VPL.',
    lv: [['Payback com fluxos iguais', 'I ÷ fluxo.'], ['Payback com fluxos diferentes', 'Acumule ano a ano.|Fração = falta ÷ fluxo do ano.'], ['Valor presente', 'FC ÷ (1 + i)ᵗ.'], ['VPL', 'Some os VP.|− investimento.'], ['TIR com um fluxo', '(F/I)^(1/t) − 1.']] } });
