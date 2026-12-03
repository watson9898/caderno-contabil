// ===== Conteúdo — Módulos 1 a 3 (patrimônio, escrituração, mercadorias) =====
'use strict';

// =================== MÓDULO 1 · PATRIMÔNIO E FUNDAMENTOS ===================
const BDO = [
  ['Dinheiro no caixa da loja', 'Bem'], ['Mercadorias para revenda', 'Bem'], ['Veículo de entregas', 'Bem'], ['Computadores do escritório', 'Bem'],
  ['Prédio onde funciona a empresa', 'Bem'], ['Marca registrada da empresa', 'Bem'], ['Software comprado', 'Bem'], ['Terreno da fábrica', 'Bem'],
  ['Duplicatas a receber de clientes', 'Direito'], ['Saldo em conta bancária', 'Direito'], ['Aluguel pago adiantado (ainda vai usar)', 'Direito'],
  ['Valor a receber pela venda de um terreno', 'Direito'], ['ICMS pago na compra (a recuperar)', 'Direito'], ['Aplicação financeira em CDB', 'Direito'],
  ['Contas a pagar a fornecedores', 'Obrigação'], ['Salários dos empregados a pagar', 'Obrigação'], ['Impostos a recolher', 'Obrigação'],
  ['Empréstimo bancário a pagar', 'Obrigação'], ['Aluguel do mês a pagar', 'Obrigação'], ['Valor recebido adiantado de cliente (mercadoria ainda não entregue)', 'Obrigação'],
];
topic({ id: 'pat-bdo', mod: 'm1', title: 'Patrimônio: bens, direitos e obrigações',
  lesson: `<p><b>Patrimônio</b> é o conjunto de <b>bens, direitos e obrigações</b> de uma entidade (empresa, associação, pessoa).</p>
  <ul><li><b>Bens</b>: coisas que a empresa <b>possui</b> e usa ou vende — dinheiro, mercadorias, veículos, máquinas, imóveis, marcas, softwares.</li>
  <li><b>Direitos</b>: valores que a empresa tem <b>a receber</b> de terceiros — clientes, saldo em banco, aplicações, despesas pagas adiantadas.</li>
  <li><b>Obrigações</b>: valores que a empresa <b>deve</b> a terceiros — fornecedores, salários, impostos, empréstimos.</li></ul>
  <p class="rule">Bens + Direitos = <b>parte positiva</b> (Ativo). Obrigações = <b>parte negativa</b> (Passivo exigível).</p>
  <p class="ex">Dica de prova: termina em "a receber" → direito; termina em "a pagar" ou "a recolher" → obrigação.</p>`,
  gen(L, R) {
    if (L <= 3) {
      const pool = L === 1 ? BDO.filter(b => !/adiantad|banc|ICMS|CDB/.test(b[0])) : BDO;
      const [item, k] = R.pick(pool);
      return { html: `<b>${item}</b> é:`, ans: A.choice(R, ['Bem', 'Direito', 'Obrigação'], ['Bem', 'Direito', 'Obrigação'].indexOf(k)),
        hint: 'É algo que a empresa tem (bem), tem a receber (direito) ou deve (obrigação)?',
        steps: [k === 'Bem' ? 'A empresa possui e usa/vende isso → bem.' : k === 'Direito' ? 'É um valor que a empresa tem a receber ou a usufruir → direito.' : 'É um valor que a empresa deve a alguém → obrigação.', `Resposta: <b>${k}</b>`] };
    }
    const items = R.shuffle(BDO).slice(0, L === 4 ? 4 : 6).map(([n, k]) => [n, k, money(R, 500, 20000, 100)]);
    const pos = soma(items.filter(i => i[1] !== 'Obrigação').map(i => i[2])), neg = soma(items.filter(i => i[1] === 'Obrigação').map(i => i[2]));
    const html = `Uma empresa tem:${tab(items.map(i => [i[0], brl(i[2])]))}`;
    if (L === 4) return { html: html + 'Qual é o total de <b>bens + direitos</b>?', ans: A.num(pos),
      hint: 'Some só o que a empresa possui ou tem a receber. Deixe de fora o que ela deve.',
      steps: items.map(i => `${i[0]}: ${i[1]}${i[1] !== 'Obrigação' ? ' → entra' : ' → fica fora'}`).concat([`Total = <b>${brl(pos)}</b>`]) };
    return { html: html + 'Qual é o valor do <b>patrimônio líquido</b> (bens + direitos − obrigações)?', ans: A.num(pos - neg),
      hint: 'Separe em duas colunas: o que tem (bens e direitos) e o que deve (obrigações). Subtraia.',
      steps: [`Bens + direitos = ${brl(pos)}`, `Obrigações = ${brl(neg)}`, `PL = ${brl(pos)} − ${brl(neg)} = <b>${brl(pos - neg)}</b>`] };
  },
  guia: { f: [['algo que a empresa possui', 'Bem', 'dinheiro, estoque, veículo, imóvel, marca'], ['valor "a receber" ou pago adiantado', 'Direito', 'clientes, banco, aplicações, seguro a vencer'],
    ['valor "a pagar" ou "a recolher"', 'Obrigação', 'fornecedores, salários, impostos, empréstimos'], ['Bens + Direitos', 'Ativo', 'parte positiva do patrimônio'],
    ['Bens + Direitos − Obrigações', 'Patrimônio líquido (situação líquida)', 'o que sobra para os donos']],
    how: 'Leia o item e pergunte: a empresa TEM isso, VAI RECEBER isso ou DEVE isso? A resposta escolhe a linha do formulário.',
    lv: [['Reconhecer bens e obrigações simples', 'Leia o item.|Possui? Bem. Deve? Obrigação.'], ['Reconhecer direitos', 'Procure "a receber", "saldo em banco", "adiantado".|Esses são direitos.'],
      ['Todos os tipos misturados', 'Pergunte: tem, vai receber ou deve?|Cuidado: dinheiro recebido adiantado de cliente é obrigação (falta entregar).'],
      ['Somar bens e direitos', 'Marque cada item como B, D ou O.|Some só B e D.'], ['Calcular o patrimônio líquido', 'Some B + D.|Some O.|PL = (B + D) − O.']] } });

topic({ id: 'eq-pat', mod: 'm1', title: 'Equação patrimonial: Ativo = Passivo + PL',
  lesson: `<p>Todo patrimônio obedece à <b>equação fundamental</b>:</p>
  <p class="rule"><b>Ativo = Passivo + Patrimônio Líquido</b> &nbsp;(A = P + PL)</p>
  <p><b>Ativo</b> = bens e direitos (onde o dinheiro está aplicado). <b>Passivo</b> = obrigações com terceiros (capital de terceiros). <b>PL</b> = capital dos donos + lucros guardados (capital próprio).</p>
  <p>Passivo + PL mostram de <b>onde veio</b> o dinheiro (origens); o Ativo mostra <b>onde foi aplicado</b> (aplicações). Por isso os dois lados sempre fecham.</p>
  <p class="ex">Exemplo: Ativo R$ 80.000 e Passivo R$ 30.000 → PL = 80.000 − 30.000 = <b>R$ 50.000</b>.</p>`,
  gen(L, R) {
    const At = money(R, 20000, 300000, 1000), P = money(R, 5000, At * 0.8, 1000), PL = At - P;
    if (L === 1) return { html: `Ativo = ${brl(At)} e Passivo = ${brl(P)}. Qual é o PL?`, ans: A.num(PL), hint: 'PL = A − P.', steps: [`PL = ${brl(At)} − ${brl(P)} = <b>${brl(PL)}</b>`] };
    if (L === 2) return { html: `Passivo = ${brl(P)} e PL = ${brl(PL)}. Qual é o Ativo?`, ans: A.num(At), hint: 'A = P + PL.', steps: [`A = ${brl(P)} + ${brl(PL)} = <b>${brl(At)}</b>`] };
    if (L === 3) return { html: `Ativo = ${brl(At)} e PL = ${brl(PL)}. Qual é o Passivo?`, ans: A.num(P), hint: 'P = A − PL.', steps: [`P = ${brl(At)} − ${brl(PL)} = <b>${brl(P)}</b>`] };
    if (L === 4) {
      const c = money(R, 2000, 30000, 500), f = money(R, 1000, 20000, 500), e = money(R, 3000, 40000, 500), v = money(R, 10000, 60000, 1000), s = money(R, 500, 8000, 100), em = money(R, 2000, 30000, 500);
      const at = c + f + e + v, ps = s + em;
      return { html: `Caixa ${brl(c)}; Clientes ${brl(f)}; Estoques ${brl(e)}; Veículos ${brl(v)}; Salários a pagar ${brl(s)}; Empréstimos ${brl(em)}. Qual é o PL?`, ans: A.num(at - ps),
        hint: 'Some o Ativo (bens e direitos) e o Passivo (o que se deve). PL = A − P.',
        steps: [`A = ${brl(c)} + ${brl(f)} + ${brl(e)} + ${brl(v)} = ${brl(at)}`, `P = ${brl(s)} + ${brl(em)} = ${brl(ps)}`, `PL = <b>${brl(at - ps)}</b>`] };
    }
    const comp = money(R, 2000, 20000, 500), avista = R.f() < 0.5;
    const A2 = avista ? At : At + comp, P2 = avista ? P : P + comp;
    return { html: `Ativo = ${brl(At)}, Passivo = ${brl(P)}. A empresa compra mercadorias de ${brl(comp)} <b>${avista ? 'à vista' : 'a prazo'}</b>. Qual o PL depois da compra?`, ans: A.num(A2 - P2),
      hint: avista ? 'À vista: sai caixa, entra estoque. O ativo total muda?' : 'A prazo: entra estoque (ativo) e nasce uma dívida (passivo) do mesmo valor.',
      steps: [avista ? 'Estoque +, Caixa − do mesmo valor: o Ativo total não muda.' : `Ativo vai a ${brl(A2)} e Passivo a ${brl(P2)}.`, `PL = ${brl(A2)} − ${brl(P2)} = <b>${brl(A2 - P2)}</b> (compra não altera o PL)`] };
  },
  guia: { f: [['A = P + PL', 'equação fundamental', 'sempre vale'], ['PL = A − P', 'patrimônio líquido', 'quando dão ativo e passivo'], ['A = P + PL', 'ativo total', 'quando dão passivo e PL'],
    ['P = A − PL', 'passivo', 'quando dão ativo e PL'], ['compra, pagamento de dívida, recebimento', 'não mudam o PL', 'trocas entre ativo e passivo (fatos permutativos)']],
    how: 'Identifique quais dois valores o problema deu e use a forma da equação que isola o terceiro.',
    lv: [['Achar o PL', 'PL = Ativo − Passivo.'], ['Achar o Ativo', 'A = P + PL.'], ['Achar o Passivo', 'P = A − PL.'],
      ['Montar ativo e passivo a partir de contas', 'Separe as contas: bens e direitos (A) e dívidas (P).|Some cada lado.|PL = A − P.'],
      ['Efeito de uma operação', 'Veja o que entra e o que sai em cada lado.|Recalcule A e P.|PL = A − P (compras não mudam o PL).']] } });

topic({ id: 'sit-liq', mod: 'm1', title: 'Situação líquida do patrimônio',
  lesson: `<p><b>Situação líquida (SL)</b> = Ativo − Passivo exigível = PL.</p>
  <table class="tbl"><tr><th>Caso</th><th>Situação</th></tr>
  <tr><td>A &gt; P</td><td>SL <b>positiva</b> (superavitária): o ativo cobre as dívidas e sobra</td></tr>
  <tr><td>A = P</td><td>SL <b>nula</b>: tudo o que tem é dos credores</td></tr>
  <tr><td>A &lt; P</td><td>SL <b>negativa</b> = <b>passivo a descoberto</b> (deficitária)</td></tr>
  <tr><td>P = 0</td><td>SL = A: <b>inexistência de dívidas</b> (todo o ativo é capital próprio)</td></tr></table>
  <p class="ex">Passivo a descoberto: o valor que falta para cobrir as dívidas é P − A.</p>`,
  gen(L, R) {
    const cases = ['Positiva, com dívidas (A > P > 0)', 'Nula (A = P)', 'Negativa — passivo a descoberto (A < P)', 'Inexistência de passivo (P = 0)'];
    const At = money(R, 10000, 200000, 1000);
    const k = L <= 2 ? R.i(0, 3) : -1;
    if (L <= 2) {
      const P = [money(R, 1000, At - 1000, 1000), At, At + money(R, 1000, 50000, 1000), 0][k];
      return { html: `Ativo = ${brl(At)} e Passivo exigível = ${brl(P)}. A situação líquida é:`, ans: A.choice(R, cases.map(c => c.replace('<', '&lt;').replace('>', '&gt;')), k),
        hint: 'Compare o Ativo com o Passivo.', steps: [`SL = ${brl(At)} − ${brl(P)} = ${brl(At - P)}`, `Resposta: <b>${cases[k].replace('<', '&lt;').replace('>', '&gt;')}</b>`] };
    }
    if (L === 3) { const P = At + money(R, 1000, 50000, 500); return { html: `Ativo = ${brl(At)}, Passivo = ${brl(P)}. De quanto é o passivo a descoberto?`, ans: A.num(P - At), hint: 'Passivo a descoberto = P − A.', steps: [`${brl(P)} − ${brl(At)} = <b>${brl(P - At)}</b>`] }; }
    if (L === 4) { const P = money(R, 1000, 300000, 1000); return { html: `Ativo = ${brl(At)}, Passivo = ${brl(P)}. Qual é a situação líquida? (negativa com sinal −)`, ans: A.num(At - P), hint: 'SL = A − P (pode dar negativo).', steps: [`SL = ${brl(At)} − ${brl(P)} = <b>${brl(At - P)}</b>`] }; }
    const P = At - money(R, 1000, At / 2, 500), prej = money(R, 1000, 60000, 500), A2 = At - prej;
    return { html: `Uma empresa tinha Ativo ${brl(At)} e Passivo ${brl(P)}. No ano teve prejuízo de ${brl(prej)} (pago com dinheiro do caixa). Qual a nova situação líquida? (use − se negativa)`, ans: A.num(A2 - P),
      hint: 'O prejuízo pago reduz o ativo (caixa) e o PL; o passivo continua igual.', steps: [`Novo ativo = ${brl(At)} − ${brl(prej)} = ${brl(A2)}`, `SL = ${brl(A2)} − ${brl(P)} = <b>${brl(A2 - P)}</b>${A2 - P < 0 ? ' (passivo a descoberto)' : ''}`] };
  },
  guia: { f: [['SL = A − P', 'situação líquida (= PL)', 'sempre'], ['A > P', 'SL positiva', 'o ativo cobre as dívidas e sobra'], ['A = P', 'SL nula', 'nada sobra para os donos'],
    ['A < P', 'passivo a descoberto', 'dívidas maiores que o ativo'], ['P = 0', 'SL = A', 'sem dívidas'], ['P − A', 'valor do passivo a descoberto', 'quando A < P']],
    how: 'Calcule A − P. O sinal do resultado diz qual é a situação; o valor (sem sinal) diz quanto sobra ou quanto falta.',
    lv: [['Reconhecer a situação', 'Compare A com P.|Use a tabela da lição.'], ['Todos os casos (inclusive P = 0)', 'Se P = 0, a SL é igual ao ativo.'], ['Calcular o passivo a descoberto', 'Faça P − A.'],
      ['Calcular a SL com sinal', 'SL = A − P.|Se der negativo, mantenha o sinal.'], ['Efeito de um prejuízo', 'Prejuízo pago diminui o ativo.|Recalcule A.|SL = A − P.']] } });

topic({ id: 'grupos', mod: 'm1', title: 'Grupos do Balanço Patrimonial',
  lesson: `<p>O Balanço separa as contas em grupos (Lei 6.404/76, com as mudanças da Lei 11.638/07):</p>
  <ul><li><b>Ativo circulante (AC)</b>: dinheiro e o que vira dinheiro ou é consumido em até 12 meses — caixa, bancos, clientes, estoques, despesas antecipadas.</li>
  <li><b>Ativo não circulante (ANC)</b>: <b>Realizável a longo prazo</b> (a receber depois de 12 meses), <b>Investimentos</b> (participações, bens que não são usados na atividade), <b>Imobilizado</b> (bens físicos de uso: veículos, máquinas, móveis, terrenos usados) e <b>Intangível</b> (marcas, patentes, softwares).</li>
  <li><b>Passivo circulante (PC)</b>: dívidas que vencem em até 12 meses. <b>Passivo não circulante (PNC)</b>: vencem depois de 12 meses.</li>
  <li><b>Patrimônio líquido (PL)</b>: capital social, reservas, ajustes de avaliação, ações em tesouraria, prejuízos acumulados.</li></ul>
  <p class="rule">Regra do prazo: <b>até o fim do exercício seguinte (12 meses)</b> → circulante; depois → não circulante.</p>`,
  gen(L, R) {
    if (L <= 2) {
      const pool = CONTAS.filter(c => ['AC', 'ANC', 'PC', 'PNC', 'PL'].includes(c[1]) && (L === 2 || !/longo|4 anos|3 anos|coligada|arte|Reserva/.test(c[0])));
      const [n, g] = R.pick(pool); const opts = ['AC', 'ANC', 'PC', 'PNC', 'PL'];
      return { html: `Em que grupo do Balanço fica a conta <b>${n}</b>?`, ans: A.choice(R, opts.map(o => GRUPO_NOME[o]), opts.indexOf(g)), hint: 'Tem ou deve? Se tem: vira dinheiro em até 12 meses? Se deve: vence em até 12 meses? É dos sócios?',
        steps: [`${n} → <b>${GRUPO_NOME[g]}</b>`] };
    }
    if (L === 3) {
      const pool = CONTAS.filter(c => c[1] === 'ANC'); const [n, , , sub] = R.pick(pool); const subs = ['Realizável a longo prazo', 'Investimentos', 'Imobilizado', 'Intangível'];
      return { html: `<b>${n}</b> fica em qual subgrupo do Ativo não circulante?`, ans: A.choice(R, subs, subs.indexOf(sub)), hint: 'Vai receber depois de 12 meses? Participação ou bem sem uso na atividade? Bem físico de uso? Bem sem corpo físico?',
        steps: [`${n} → <b>${sub}</b>`] };
    }
    if (L === 4) {
      const prazo = R.pick([3, 6, 10, 11, 14, 18, 24, 30]), tipo = R.pick(['Empréstimo bancário a pagar', 'Duplicata a receber']);
      const g = tipo.includes('pagar') ? (prazo <= 12 ? 'Passivo circulante' : 'Passivo não circulante') : (prazo <= 12 ? 'Ativo circulante' : 'Ativo não circulante (realizável a longo prazo)');
      const opts = ['Ativo circulante', 'Ativo não circulante (realizável a longo prazo)', 'Passivo circulante', 'Passivo não circulante'];
      return { html: `${tipo} que vence daqui a <b>${prazo} meses</b> (balanço de 31/12). Onde classificar?`, ans: A.choice(R, opts, opts.indexOf(g)), hint: 'Até 12 meses (fim do exercício seguinte) → circulante.', steps: [`${prazo} meses ${prazo <= 12 ? '≤' : '&gt;'} 12 → <b>${g}</b>`] };
    }
    const contas = R.shuffle(CONTAS.filter(c => ['AC', 'ANC', 'PC', 'PNC'].includes(c[1]))).slice(0, 6).map(c => [c[0], c[1], money(R, 1000, 30000, 500)]);
    const alvo = R.pick(['AC', 'ANC', 'PC']); while (!contas.some(c => c[1] === alvo)) contas[0] = [R.pick(CONTAS.filter(c => c[1] === alvo))[0], alvo, money(R, 1000, 30000, 500)];
    const tot = soma(contas.filter(c => c[1] === alvo).map(c => c[2]));
    return { html: `Contas da empresa:${tab(contas.map(c => [c[0], brl(c[2])]))}Qual é o total do <b>${GRUPO_NOME[alvo]}</b>?`, ans: A.num(tot), hint: 'Classifique cada conta e some só as do grupo pedido.',
      steps: contas.map(c => `${c[0]} → ${c[1]}`).concat([`Total ${alvo} = <b>${brl(tot)}</b>`]) };
  },
  guia: { f: [['vira dinheiro em até 12 meses', 'Ativo circulante', 'caixa, bancos, clientes, estoques'], ['a receber depois de 12 meses', 'Realizável a longo prazo (ANC)', 'empréstimos a sócios, clientes LP'],
    ['participações / bens fora da atividade', 'Investimentos (ANC)', 'ações de outras empresas, obras de arte, imóveis para renda'], ['bem físico usado na atividade', 'Imobilizado (ANC)', 'veículos, máquinas, móveis, terrenos'],
    ['bem sem corpo físico', 'Intangível (ANC)', 'marcas, patentes, softwares'], ['dívida que vence em até 12 meses', 'Passivo circulante', 'fornecedores, salários, impostos'],
    ['dívida que vence depois de 12 meses', 'Passivo não circulante', 'financiamentos, debêntures LP'], ['recursos dos sócios', 'Patrimônio líquido', 'capital, reservas']],
    how: 'Primeiro decida ativo (tem) ou passivo/PL (deve/é dos sócios). Depois use o prazo de 12 meses para circulante × não circulante.',
    lv: [['Classificar contas comuns', 'Tem ou deve?|Curto prazo → circulante.'], ['Incluir longo prazo e PL', 'Leia o prazo no nome da conta.|Reservas e capital → PL.'], ['Subgrupos do ANC', 'Use as linhas 2 a 5 do formulário.'],
      ['Classificar pelo prazo', 'Conte os meses até o vencimento.|≤ 12 → circulante; &gt; 12 → não circulante.'], ['Somar um grupo', 'Classifique cada conta.|Some só o grupo pedido.']] } });

topic({ id: 'natureza', mod: 'm1', title: 'Natureza das contas (devedora × credora)',
  lesson: `<p>Cada conta tem uma <b>natureza</b>: o lado em que ela normalmente tem saldo.</p>
  <p class="rule"><b>Devedora</b>: Ativo e Despesas. &nbsp; <b>Credora</b>: Passivo, PL e Receitas.</p>
  <p><b>Contas redutoras (retificadoras)</b> têm a natureza <b>contrária</b> ao grupo em que aparecem:</p>
  <ul><li>Depreciação acumulada, Amortização acumulada, PECLD → <b>credoras</b> dentro do Ativo.</li>
  <li>Capital a integralizar, Ações em tesouraria, Prejuízos acumulados → <b>devedoras</b> dentro do PL.</li>
  <li>Devoluções de vendas → <b>devedora</b> que reduz a Receita. Encargos financeiros a transcorrer → <b>devedora</b> que reduz o Passivo.</li></ul>`,
  gen(L, R) {
    if (L <= 3) {
      const pool = L === 1 ? CONTAS.filter(c => ['AC', 'ANC', 'PC', 'PNC', 'PL'].includes(c[1])) : L === 2 ? CONTAS : REDUTORAS;
      const [n, g, nat] = R.pick(pool);
      return { html: `A conta <b>${n}</b> tem natureza:`, ans: A.choice(R, ['Devedora', 'Credora'], nat === 'D' ? 0 : 1),
        hint: L === 3 ? 'Conta redutora: natureza contrária à do grupo onde aparece.' : 'Ativo e despesa → devedora. Passivo, PL e receita → credora.',
        steps: [L === 3 ? `É redutora (${REDUTORAS.find(r => r[0] === n)[3]}): natureza contrária ao grupo.` : `${n} é ${GRUPO_NOME[g]}.`, `Resposta: <b>${nat === 'D' ? 'Devedora' : 'Credora'}</b>`] };
    }
    if (L === 4) {
      const [n, g, , why] = R.pick(REDUTORAS); const opts = ['Ativo', 'Passivo', 'Patrimônio líquido', 'Resultado (receita)'];
      const k = g === 'AC' || g === 'ANC' ? 0 : g === 'PC' ? 1 : g === 'PL' ? 2 : 3;
      return { html: `A conta redutora <b>${n}</b> aparece em qual grupo?`, ans: A.choice(R, opts, k), hint: 'Pense em qual conta ela diminui.', steps: [`${n} ${why}.`, `Resposta: <b>${opts[k]}</b>`] };
    }
    const lst = R.shuffle(CONTAS.concat(REDUTORAS)).slice(0, 6); const dev = lst.filter(c => c[2] === 'D').length;
    return { html: `Quantas destas contas são de natureza <b>devedora</b>?<ul>${lst.map(c => `<li>${c[0]}</li>`).join('')}</ul>`, ans: A.num(dev), hint: 'Marque D ou C ao lado de cada uma; cuidado com as redutoras.',
      steps: lst.map(c => `${c[0]}: ${c[2] === 'D' ? 'devedora' : 'credora'}`).concat([`Total devedoras = <b>${dev}</b>`]) };
  },
  guia: { f: [['Ativo', 'devedora', 'bens e direitos'], ['Despesa', 'devedora', 'consumo de recursos'], ['Passivo', 'credora', 'dívidas'], ['Patrimônio líquido', 'credora', 'capital e reservas'],
    ['Receita', 'credora', 'vendas, serviços, juros recebidos'], ['Redutora do ativo (depreciação acumulada, PECLD)', 'credora', 'diminui um ativo'], ['Redutora do PL (prejuízos, ações em tesouraria, capital a integralizar)', 'devedora', 'diminui o PL']],
    how: 'Ache o grupo da conta e leia a natureza. Se o nome indica que ela DIMINUI outra conta, ela é redutora: inverta.',
    lv: [['Contas patrimoniais', 'Ativo → D; Passivo e PL → C.'], ['Incluir receitas e despesas', 'Despesa → D; Receita → C.'], ['Contas redutoras', 'Ela diminui o quê?|Natureza contrária a esse grupo.'],
      ['Onde aparece a redutora', 'Veja a conta que ela diminui.|Ela aparece no mesmo grupo dessa conta.'], ['Contar devedoras numa lista', 'Marque D/C em cada uma.|Conte os D.']] } });

topic({ id: 'fatos', mod: 'm1', title: 'Fatos contábeis: permutativos, modificativos e mistos',
  lesson: `<p><b>Fato contábil</b> é todo acontecimento que muda o patrimônio. Classificação:</p>
  <ul><li><b>Permutativo</b>: troca entre contas patrimoniais, <b>sem mudar o PL</b>. Ex.: compra de mercadoria, pagamento de fornecedor, empréstimo obtido.</li>
  <li><b>Modificativo aumentativo</b>: <b>aumenta</b> o PL (receita). Ex.: prestação de serviço recebida em dinheiro.</li>
  <li><b>Modificativo diminutivo</b>: <b>diminui</b> o PL (despesa). Ex.: pagamento de aluguel do mês.</li>
  <li><b>Misto</b>: permutação + receita ou despesa juntas. Ex.: pagar uma dívida <b>com juros</b>; receber de cliente <b>com desconto</b>.</li></ul>
  <p class="ex">Ato administrativo (contratar alguém, assinar contrato) <b>não</b> muda o patrimônio: não é fato contábil.</p>`,
  gen: quiz([
    [1, 'Compra de mercadorias à vista é fato:', 'Permutativo', 'Modificativo aumentativo', 'Modificativo diminutivo', 'Misto', 'Sai caixa e entra estoque do mesmo valor: o PL não muda.'],
    [1, 'Pagamento do aluguel do mês é fato:', 'Modificativo diminutivo', 'Permutativo', 'Modificativo aumentativo', 'Misto', 'É uma despesa: diminui o PL.'],
    [1, 'Prestação de serviço recebida à vista é fato:', 'Modificativo aumentativo', 'Permutativo', 'Modificativo diminutivo', 'Misto', 'É receita: aumenta o PL.'],
    [2, 'Pagamento de duplicata a fornecedor com juros é fato:', 'Misto (diminutivo)', 'Permutativo', 'Modificativo aumentativo', 'Misto (aumentativo)', 'Baixa a dívida (permuta) e paga juros (despesa).'],
    [2, 'Recebimento de cliente com juros de atraso é fato:', 'Misto (aumentativo)', 'Misto (diminutivo)', 'Permutativo', 'Modificativo diminutivo', 'Recebe o crédito (permuta) e ganha juros (receita).'],
    [2, 'Obtenção de empréstimo bancário é fato:', 'Permutativo', 'Modificativo aumentativo', 'Misto', 'Não é fato contábil', 'Entra dinheiro (ativo) e nasce a dívida (passivo): o PL não muda.'],
    [3, 'Contratação de um novo funcionário (ainda sem trabalhar) é:', 'Ato administrativo, não é fato contábil', 'Fato permutativo', 'Fato modificativo diminutivo', 'Fato misto', 'Nada mudou no patrimônio ainda.'],
    [3, 'Recebimento de cliente com desconto concedido é fato:', 'Misto (diminutivo)', 'Misto (aumentativo)', 'Permutativo', 'Modificativo aumentativo', 'Recebe o crédito e concede desconto (despesa).'],
    [3, 'Depreciação do mês de um veículo é fato:', 'Modificativo diminutivo', 'Permutativo', 'Misto', 'Ato administrativo', 'Registra despesa de depreciação: diminui o PL.'],
    [4, 'Integralização de capital em dinheiro pelos sócios:', 'Aumenta ativo e PL; não é receita', 'É receita da empresa', 'É fato permutativo entre ativos', 'Diminui o passivo', 'Entra caixa e aumenta o capital social (PL), mas capital não é receita.'],
    [4, 'Pagamento de salários que já estavam registrados em "Salários a pagar":', 'Permutativo (diminui ativo e passivo)', 'Modificativo diminutivo', 'Misto', 'Modificativo aumentativo', 'A despesa já foi reconhecida antes; agora só baixa a dívida com o caixa.'],
    [4, 'Venda de mercadoria com lucro (registrando receita e CMV) é fato:', 'Misto (aumentativo)', 'Permutativo', 'Modificativo diminutivo', 'Ato administrativo', 'Troca estoque por dinheiro/clientes e gera lucro: misto aumentativo.'],
    [5, 'Qual operação NÃO altera o total do ativo?', 'Compra de mercadoria à vista', 'Compra de mercadoria a prazo', 'Pagamento de fornecedor', 'Empréstimo obtido', 'À vista: um ativo sobe e outro desce do mesmo valor.'],
    [5, 'Qual operação diminui ativo e passivo ao mesmo tempo, sem mexer no PL?', 'Pagamento de dívida sem juros', 'Pagamento de aluguel', 'Compra a prazo', 'Recebimento de cliente', 'Sai caixa e some a dívida: permutativo diminutivo de ativo e passivo.'],
    [5, 'Qual operação aumenta ativo e passivo ao mesmo tempo?', 'Compra de veículo a prazo', 'Venda à vista', 'Pagamento de fornecedor', 'Depreciação', 'Entra o veículo e nasce o financiamento.'],
  ], 'O PL mudou? Não → permutativo. Só aumentou/diminuiu → modificativo. As duas coisas juntas → misto.'),
  guia: { f: [['troca entre contas, PL igual', 'Permutativo', 'compras, pagamentos e recebimentos sem juros'], ['só receita', 'Modificativo aumentativo', 'PL aumenta'], ['só despesa', 'Modificativo diminutivo', 'PL diminui'],
    ['troca + receita ou despesa', 'Misto', 'pagamento/recebimento com juros ou desconto'], ['não muda o patrimônio', 'Ato administrativo', 'contratar, assinar contrato, avalizar']],
    how: 'Pergunte: o PL mudou? Depois: houve também troca entre contas? As duas respostas escolhem a linha.',
    lv: [['Permutativo × modificativo', 'O PL mudou?|Receita → aumentativo; despesa → diminutivo.'], ['Fatos mistos', 'Procure juros ou descontos junto com pagamento/recebimento.'], ['Atos administrativos e depreciação', 'Nada mudou no patrimônio → ato administrativo.'],
      ['Casos de prova', 'Capital não é receita.|Pagar dívida já registrada não é despesa de novo.'], ['Efeito em ativo e passivo', 'Escreva o que entra e o que sai.|Veja o que sobe e o que desce.']] } });

topic({ id: 'estrutura', mod: 'm1', title: 'Estrutura Conceitual (CPC 00)',
  lesson: `<p>A <b>Estrutura Conceitual</b> (CPC 00) é a base de todas as normas. Pontos que caem em prova:</p>
  <ul><li><b>Objetivo</b> do relatório financeiro: fornecer informações úteis a <b>investidores, credores por empréstimos e outros credores</b>, existentes e potenciais, para tomarem decisões.</li>
  <li><b>Características qualitativas fundamentais</b>: <b>relevância</b> (inclui materialidade) e <b>representação fidedigna</b> (completa, neutra, livre de erro).</li>
  <li><b>De melhoria</b>: <b>comparabilidade, verificabilidade, tempestividade e compreensibilidade</b>.</li>
  <li><b>Pressuposto básico</b>: <b>continuidade</b> — a entidade vai continuar operando no futuro previsível.</li>
  <li><b>Ativo</b>: recurso econômico presente <b>controlado</b> pela entidade como resultado de eventos passados. <b>Passivo</b>: obrigação presente de transferir um recurso econômico como resultado de eventos passados. <b>PL</b>: interesse residual nos ativos depois de deduzidos os passivos.</li>
  <li><b>Regime de competência</b>: receitas e despesas são reconhecidas quando acontecem, não quando o dinheiro entra ou sai.</li></ul>`,
  gen: quiz([
    [1, 'São características qualitativas FUNDAMENTAIS:', 'Relevância e representação fidedigna', 'Comparabilidade e tempestividade', 'Verificabilidade e compreensibilidade', 'Prudência e custo', 'O CPC 00 define só duas fundamentais.'],
    [1, 'O pressuposto básico das demonstrações contábeis é:', 'Continuidade', 'Prudência', 'Custo histórico', 'Materialidade', 'Presume-se que a entidade continuará operando.'],
    [1, 'Os usuários primários do relatório financeiro são:', 'Investidores e credores, existentes e potenciais', 'Apenas a Receita Federal', 'Somente os administradores', 'Os empregados e o sindicato', 'O objetivo é atender quem fornece recursos à entidade.'],
    [2, 'Comparabilidade, verificabilidade, tempestividade e compreensibilidade são:', 'Características qualitativas de melhoria', 'Características fundamentais', 'Pressupostos básicos', 'Elementos das demonstrações', 'Elas melhoram a utilidade de uma informação já relevante e fidedigna.'],
    [2, 'A materialidade é um aspecto da:', 'Relevância', 'Tempestividade', 'Compreensibilidade', 'Continuidade', 'Informação material é a que pode influenciar decisões: aspecto da relevância.'],
    [2, 'Para a representação fidedigna, a informação deve ser:', 'Completa, neutra e livre de erro', 'Rápida, barata e resumida', 'Comparável e verificável', 'Conservadora e pessimista', 'Esses são os três atributos da representação fidedigna.'],
    [3, 'Ativo, pela Estrutura Conceitual, é:', 'Recurso econômico presente controlado pela entidade, resultado de eventos passados', 'Todo bem de propriedade jurídica da empresa', 'Qualquer valor a receber no futuro', 'Recurso que certamente gerará lucro', 'O critério é CONTROLE, não propriedade jurídica.'],
    [3, 'Passivo é:', 'Obrigação presente de transferir recurso econômico, resultado de eventos passados', 'Qualquer gasto futuro planejado', 'Toda despesa do exercício', 'O capital investido pelos sócios', 'Precisa ser obrigação PRESENTE, vinda de evento passado.'],
    [3, 'Patrimônio líquido é:', 'O interesse residual nos ativos após deduzir os passivos', 'A soma de todas as receitas', 'O valor de mercado das ações', 'O saldo do caixa', 'PL = Ativo − Passivo.'],
    [4, 'Uma informação dada tarde demais para influenciar a decisão fere a:', 'Tempestividade', 'Verificabilidade', 'Neutralidade', 'Continuidade', 'Tempestividade = ter a informação a tempo.'],
    [4, 'Prudência, na Estrutura Conceitual, serve para apoiar a:', 'Neutralidade', 'Tempestividade', 'Comparabilidade', 'Materialidade', 'Prudência é cautela nos julgamentos sob incerteza, apoiando a neutralidade (sem subestimar nem superestimar de propósito).'],
    [4, 'Reconhecer a receita no mês em que o serviço foi prestado, mesmo recebendo depois, segue o:', 'Regime de competência', 'Regime de caixa', 'Princípio do custo histórico', 'Pressuposto da continuidade', 'Competência: registra no período em que o fato ocorre.'],
    [5, 'Veículo usado pela empresa por arrendamento, controlado por ela, mas de propriedade do banco:', 'Pode ser ativo da empresa, pois o critério é controle', 'Nunca é ativo, pois não é propriedade', 'É passivo da empresa', 'É despesa antecipada obrigatoriamente', 'Essência sobre a forma: o que importa é o controle dos benefícios.'],
    [5, 'Duas empresas usam o mesmo método contábil para que o usuário possa compará-las. Isso atende à:', 'Comparabilidade', 'Relevância', 'Tempestividade', 'Continuidade', 'Comparabilidade permite identificar semelhanças e diferenças.'],
    [5, 'Se a empresa vai encerrar as atividades, o pressuposto que deixa de valer é:', 'Continuidade', 'Competência', 'Materialidade', 'Verificabilidade', 'Sem continuidade, os ativos passam a ser avaliados por valor de liquidação.'],
  ], 'Lembre: 2 fundamentais (relevância, representação fidedigna), 4 de melhoria e 1 pressuposto (continuidade).'),
  guia: { f: [['relevância + representação fidedigna', 'características fundamentais', 'as duas mais importantes'], ['comparabilidade, verificabilidade, tempestividade, compreensibilidade', 'características de melhoria', '"CVTC"'],
    ['continuidade', 'pressuposto básico', 'a empresa vai continuar operando'], ['materialidade', 'aspecto da relevância', 'pode influenciar a decisão'], ['completa, neutra, livre de erro', 'representação fidedigna', 'retrata a realidade'],
    ['recurso presente controlado, evento passado', 'Ativo', 'critério é controle'], ['obrigação presente, evento passado', 'Passivo', 'transferir recurso econômico'], ['A − P', 'PL (interesse residual)', 'sobra para os donos']],
    how: 'Ache a palavra-chave da pergunta (fundamental, melhoria, pressuposto, controle, obrigação...) e procure a linha que a contém.',
    lv: [['Características e pressuposto', 'Decore: 2 fundamentais e 1 pressuposto.'], ['Melhoria, materialidade, fidedignidade', 'Use o mnemônico CVTC.'], ['Definições de ativo, passivo e PL', 'Ativo: controle. Passivo: obrigação presente. PL: residual.'],
      ['Aplicar os conceitos', 'Leia o caso e ache qual característica foi ferida ou usada.'], ['Casos de prova', 'Essência sobre a forma: controle vale mais que propriedade.']] } });

// =================== MÓDULO 2 · ESCRITURAÇÃO ===================
topic({ id: 'debcred', mod: 'm2', title: 'Débito e crédito: quando aumenta, quando diminui',
  lesson: `<p>No método das <b>partidas dobradas</b>, todo lançamento tem um <b>débito</b> e um <b>crédito</b> de mesmo valor. Débito e crédito não são "bom" ou "ruim": são lados.</p>
  <table class="tbl"><tr><th>Conta</th><th>Aumenta com</th><th>Diminui com</th></tr>
  <tr><td>Ativo</td><td>Débito</td><td>Crédito</td></tr><tr><td>Despesa</td><td>Débito</td><td>Crédito</td></tr>
  <tr><td>Passivo</td><td>Crédito</td><td>Débito</td></tr><tr><td>PL</td><td>Crédito</td><td>Débito</td></tr><tr><td>Receita</td><td>Crédito</td><td>Débito</td></tr></table>
  <p class="rule">A conta aumenta do <b>lado da sua natureza</b>: devedora aumenta com débito, credora aumenta com crédito.</p>
  <p class="ex">Entrou dinheiro no caixa → Caixa aumenta → <b>débito</b> em Caixa.</p>`,
  gen(L, R) {
    const pool = L === 1 ? CONTAS.filter(c => ['AC', 'ANC'].includes(c[1])) : L === 2 ? CONTAS.filter(c => ['PC', 'PNC', 'PL'].includes(c[1])) : CONTAS;
    if (L <= 3) {
      const [n, , nat] = R.pick(pool); const up = R.f() < 0.5;
      const k = (nat === 'D') === up ? 0 : 1;
      return { html: `Para <b>${up ? 'aumentar' : 'diminuir'}</b> a conta <b>${n}</b>, lançamos:`, ans: A.choice(R, ['Débito', 'Crédito'], k), hint: 'Qual a natureza da conta? Ela aumenta do lado da natureza.',
        steps: [`${n} tem natureza ${nat === 'D' ? 'devedora' : 'credora'}.`, `${up ? 'Aumentar' : 'Diminuir'} → <b>${k ? 'Crédito' : 'Débito'}</b>`] };
    }
    if (L === 4) {
      const [n, , nat] = R.pick(REDUTORAS.filter(r => r[1] !== 'REC')); const up = R.f() < 0.5; const k = (nat === 'D') === up ? 0 : 1;
      return { html: `Para <b>${up ? 'aumentar' : 'diminuir'}</b> a conta redutora <b>${n}</b>, lançamos:`, ans: A.choice(R, ['Débito', 'Crédito'], k), hint: 'Redutora tem natureza contrária ao grupo. Ela aumenta do lado da própria natureza.',
        steps: [`${n} é ${nat === 'D' ? 'devedora' : 'credora'}.`, `Resposta: <b>${k ? 'Crédito' : 'Débito'}</b>`] };
    }
    const ev = R.pick([['Pagou fornecedor em dinheiro', 'Caixa', 'Crédito', 'saiu dinheiro: ativo diminui'], ['Recebeu de cliente em dinheiro', 'Clientes', 'Crédito', 'o direito acabou: ativo diminui'],
      ['Pagou fornecedor em dinheiro', 'Fornecedores', 'Débito', 'a dívida acabou: passivo diminui'], ['Comprou mercadoria a prazo', 'Fornecedores', 'Crédito', 'nasceu uma dívida: passivo aumenta'],
      ['Vendeu serviço à vista', 'Receita de serviços', 'Crédito', 'receita aumenta com crédito'], ['Pagou o aluguel do mês', 'Despesa de aluguel', 'Débito', 'despesa aumenta com débito'],
      ['Tomou empréstimo no banco', 'Bancos conta movimento', 'Débito', 'entrou dinheiro no banco'], ['Sócios integralizaram capital em dinheiro', 'Capital social', 'Crédito', 'PL aumenta com crédito']]);
    return { html: `Operação: <b>${ev[0]}</b>. Nesse lançamento, a conta <b>${ev[1]}</b> é:`, ans: A.choice(R, ['Debitada', 'Creditada'], ev[2] === 'Débito' ? 0 : 1),
      hint: 'A conta aumentou ou diminuiu? Qual é a natureza dela?', steps: [`${ev[1]}: ${ev[3]}.`, `Resposta: <b>${ev[2] === 'Débito' ? 'Debitada' : 'Creditada'}</b>`] };
  },
  guia: { f: [['Ativo ↑', 'Débito', 'entrou bem ou direito'], ['Ativo ↓', 'Crédito', 'saiu bem ou direito'], ['Passivo ↑', 'Crédito', 'nova dívida'], ['Passivo ↓', 'Débito', 'dívida paga'],
    ['PL ↑', 'Crédito', 'capital, lucro'], ['Receita', 'Crédito', 'sempre que reconhece receita'], ['Despesa', 'Débito', 'sempre que reconhece despesa']],
    how: 'Descubra o grupo da conta e se ela aumentou ou diminuiu. A linha correspondente diz o lado.',
    lv: [['Contas do ativo', 'Ativo aumenta com débito.'], ['Passivo e PL', 'Passivo e PL aumentam com crédito.'], ['Todos os grupos', 'Natureza devedora → aumenta com débito; credora → com crédito.'],
      ['Contas redutoras', 'Ache a natureza da redutora (contrária ao grupo).|Aumenta do lado da natureza.'], ['Dentro de uma operação', 'Veja o que aconteceu com a conta (subiu/desceu).|Aplique a tabela.']] } });

const EVENTOS = [
  ['Sócios integralizaram o capital em dinheiro', 'Caixa', 'Capital social'], ['Compra de mercadorias à vista', 'Mercadorias em estoque', 'Caixa'],
  ['Compra de mercadorias a prazo', 'Mercadorias em estoque', 'Fornecedores'], ['Pagamento a fornecedor em dinheiro', 'Fornecedores', 'Caixa'],
  ['Venda de serviços a prazo', 'Clientes', 'Receita de serviços'], ['Venda de serviços à vista', 'Caixa', 'Receita de serviços'],
  ['Recebimento de cliente em dinheiro', 'Caixa', 'Clientes'], ['Pagamento do aluguel do mês', 'Despesa de aluguel', 'Caixa'],
  ['Depósito do dinheiro do caixa no banco', 'Bancos conta movimento', 'Caixa'], ['Empréstimo bancário creditado na conta', 'Bancos conta movimento', 'Empréstimos a pagar'],
  ['Compra de veículo financiado', 'Veículos', 'Financiamentos a pagar'], ['Salários do mês, a pagar no mês seguinte', 'Despesa de salários', 'Salários a pagar'],
  ['Pagamento dos salários que estavam a pagar', 'Salários a pagar', 'Caixa'], ['Depreciação do mês', 'Despesa de depreciação', 'Depreciação acumulada'],
  ['Pagamento antecipado de seguro anual', 'Seguros a vencer', 'Caixa'], ['Apropriação do seguro do mês', 'Despesa de seguros', 'Seguros a vencer'],
  ['Cliente pagou adiantado por mercadoria que será entregue depois', 'Caixa', 'Adiantamento de clientes'], ['Juros recebidos em dinheiro', 'Caixa', 'Receita de juros'],
  ['Conta de energia do mês paga pelo banco', 'Despesa de energia', 'Bancos conta movimento'], ['Constituição de perdas estimadas com clientes', 'Despesa com PECLD', 'PECLD'],
];
topic({ id: 'lanc', mod: 'm2', title: 'Lançamentos contábeis (partidas dobradas)',
  lesson: `<p>Lançar é dizer <b>qual conta é debitada</b> e <b>qual é creditada</b>. Roteiro:</p>
  <ol><li>Quais contas mudaram?</li><li>Cada uma aumentou ou diminuiu?</li><li>Use a tabela de débito e crédito.</li></ol>
  <p class="rule">Em todo lançamento: soma dos débitos = soma dos créditos.</p>
  <p class="ex">Compra de mercadoria a prazo: Mercadorias (ativo ↑) → <b>D</b>; Fornecedores (passivo ↑) → <b>C</b>.<br>
  <code>D – Mercadorias em estoque<br>C – Fornecedores</code></p>
  <p>Fórmulas de lançamento: <b>1ª</b> (1 débito, 1 crédito), <b>2ª</b> (1 débito, vários créditos), <b>3ª</b> (vários débitos, 1 crédito), <b>4ª</b> (vários débitos e vários créditos).</p>`,
  gen(L, R) {
    const pool = L === 1 ? EVENTOS.slice(0, 8) : L === 2 ? EVENTOS.slice(0, 14) : EVENTOS;
    if (L <= 3) {
      const [ev, d, c] = R.pick(pool); const v = money(R, 500, 30000, 100);
      const o = (x, y) => `D: ${x} / C: ${y}`;
      const contas = [...new Set(EVENTOS.flatMap(e => [e[1], e[2]]))].filter(x => x !== d && x !== c && !['Caixa', 'Bancos conta movimento'].includes(x));
      const [x1, x2] = R.shuffle(contas);
      return { html: `${ev} — ${brl(v)}. Qual é o lançamento?`, ans: A.choice(R, [o(d, c), o(c, d), o(d, x1), o(x2, c)], 0),
        hint: 'Liste as duas contas que mudaram. Para cada uma: aumentou ou diminuiu? Qual é o grupo?', steps: [`${d}: debitada (ativo/despesa ↑ ou passivo ↓)`, `${c}: creditada`, `Resposta: <b>${o(d, c)}</b>`] };
    }
    if (L === 4) {
      const v = money(R, 2000, 40000, 100), e = Math.round(v * R.pick([0.2, 0.25, 0.3, 0.4, 0.5]) / 100) * 100;
      return { html: `Compra de um veículo por ${brl(v)}: ${brl(e)} de entrada em dinheiro e o resto financiado. Quanto vai a crédito em <b>Financiamentos a pagar</b>?`, ans: A.num(v - e),
        hint: 'Lançamento de 2ª fórmula: um débito (Veículos) e dois créditos (Caixa e Financiamentos).', steps: [`D – Veículos ${brl(v)}`, `C – Caixa ${brl(e)}`, `C – Financiamentos a pagar ${brl(v)} − ${brl(e)} = <b>${brl(v - e)}</b>`] };
    }
    const d = money(R, 1000, 20000, 100), j = Math.round(d * R.pick([0.02, 0.03, 0.05, 0.1]) * 100) / 100;
    return { html: `Pagamento de uma duplicata de ${brl(d)} a fornecedor, com ${brl(j)} de juros por atraso, em dinheiro. Qual o valor creditado em <b>Caixa</b>?`, ans: A.num(d + j),
      hint: 'Lançamento de 3ª fórmula: dois débitos (Fornecedores e Despesa de juros) e um crédito (Caixa).', steps: [`D – Fornecedores ${brl(d)}`, `D – Despesa de juros ${brl(j)}`, `C – Caixa = <b>${brl(d + j)}</b>`] };
  },
  guia: { f: [['entrou dinheiro', 'D – Caixa/Bancos', 'recebimentos, vendas à vista, empréstimos'], ['saiu dinheiro', 'C – Caixa/Bancos', 'pagamentos, compras à vista'],
    ['nova dívida', 'C – conta do passivo', 'compras a prazo, empréstimos'], ['despesa', 'D – conta de despesa', 'aluguel, salários, juros pagos'], ['receita', 'C – conta de receita', 'vendas, serviços, juros recebidos'],
    ['1ª fórmula', '1 débito e 1 crédito', 'a maioria'], ['2ª fórmula', '1 débito e 2+ créditos', 'compra com entrada + financiamento'], ['3ª fórmula', '2+ débitos e 1 crédito', 'pagamento com juros']],
    how: 'Comece pelo dinheiro (entrou → débito em Caixa, saiu → crédito). Depois ache a conta do outro lado e confira se débitos = créditos.',
    lv: [['Operações básicas', 'Ache as duas contas.|Aumentou ou diminuiu?|Use a tabela.'], ['Salários, depreciação, empréstimos', 'Despesa sempre vai a débito.|A contrapartida pode ser uma conta "a pagar" ou "acumulada".'],
      ['Todas as operações', 'Atenção a adiantamentos: dinheiro recebido antes de entregar é passivo.'], ['Lançamento com dois créditos', 'Débitos = créditos.|O que falta é o valor da conta pedida.'], ['Lançamento com dois débitos', 'Some todos os débitos para achar o crédito.']] } });

topic({ id: 'razonete', mod: 'm2', title: 'Razonetes: apurar o saldo de uma conta',
  lesson: `<p>O <b>razonete</b> (conta em T) junta todos os lançamentos de uma conta: débitos à esquerda, créditos à direita.</p>
  <p class="rule">Saldo = maior lado − menor lado. Se o débito é maior → <b>saldo devedor</b>; se o crédito é maior → <b>saldo credor</b>.</p>
  <p class="ex">Caixa: débitos 5.000 + 2.000; crédito 3.000 → saldo devedor de <b>4.000</b>.</p>
  <p>Contas do ativo terminam com saldo devedor; do passivo e PL, credor. Se Caixa ficar credor, há erro (estouro de caixa).</p>`,
  gen(L, R) {
    const nd = L <= 2 ? 2 : 3, nc = L === 1 ? 1 : L <= 3 ? 2 : 3;
    const credora = L === 3 || (L >= 4 && R.f() < 0.5);
    let deb = Array.from({ length: nd }, () => money(R, 500, 9000, 100)), cred = Array.from({ length: nc }, () => money(R, 500, 9000, 100));
    if (!credora && soma(cred) >= soma(deb)) deb[0] += soma(cred) - soma(deb) + money(R, 500, 3000, 100);
    if (credora && soma(deb) >= soma(cred)) cred[0] += soma(deb) - soma(cred) + money(R, 500, 3000, 100);
    const nome = credora ? R.pick(['Fornecedores', 'Salários a pagar', 'Empréstimos a pagar']) : R.pick(['Caixa', 'Bancos conta movimento', 'Clientes']);
    const s = Math.abs(soma(deb) - soma(cred));
    const steps = [`Débitos: ${deb.map(brl).join(' + ')} = ${brl(soma(deb))}`, `Créditos: ${cred.map(brl).join(' + ')} = ${brl(soma(cred))}`, `Saldo ${credora ? 'credor' : 'devedor'} = <b>${brl(s)}</b>`];
    if (L <= 4) return { html: `Qual é o saldo da conta?${razonete(nome, deb, cred)}`, ans: A.num(s, credora ? 'Saldo credor =' : 'Saldo devedor ='), hint: 'Some cada lado e subtraia o menor do maior.', steps };
    const si = money(R, 1000, 8000, 100), c1 = money(R, 1000, 9000, 100), p1 = money(R, 500, 4000, 100), c2 = money(R, 500, 5000, 100), p2 = money(R, 500, 3000, 100);
    const fim = si + c1 - p1 + c2 - p2;
    if (fim <= 0) return this.gen(4, R);
    return { html: `O Caixa começou o mês com ${brl(si)}. Depois: recebeu ${brl(c1)} de clientes; pagou ${brl(p1)} de aluguel; vendeu à vista ${brl(c2)}; pagou ${brl(p2)} a fornecedores. Qual o saldo final do Caixa?`, ans: A.num(fim),
      hint: 'Monte o razonete: saldo inicial e entradas a débito; saídas a crédito.', steps: [`Débitos: ${brl(si)} + ${brl(c1)} + ${brl(c2)} = ${brl(si + c1 + c2)}`, `Créditos: ${brl(p1)} + ${brl(p2)} = ${brl(p1 + p2)}`, `Saldo devedor = <b>${brl(fim)}</b>`] };
  },
  guia: { f: [['lado esquerdo do T', 'Débito', 'aumentos de ativo/despesa'], ['lado direito do T', 'Crédito', 'aumentos de passivo/PL/receita'], ['Σ débitos − Σ créditos > 0', 'saldo devedor', 'normal no ativo'],
    ['Σ créditos − Σ débitos > 0', 'saldo credor', 'normal no passivo e PL'], ['saldo inicial devedor', 'entra do lado do débito', 'conta do ativo']],
    how: 'Some a coluna da esquerda, some a da direita, subtraia a menor da maior e diga de que lado ficou.',
    lv: [['Razonete pequeno do ativo', 'Some os débitos.|Tire o crédito.'], ['Mais lançamentos', 'Some cada coluna separado.|Maior − menor.'], ['Conta do passivo (saldo credor)', 'Agora o lado maior é o crédito.'],
      ['Razonetes variados', 'Veja qual lado é maior para saber se é devedor ou credor.'], ['Montar o razonete a partir do texto', 'Saldo inicial e entradas → débito.|Saídas → crédito.|Saldo = débitos − créditos.']] } });

topic({ id: 'balancete', mod: 'm2', title: 'Balancete de verificação',
  lesson: `<p>O <b>balancete de verificação</b> lista o saldo de todas as contas. Como cada lançamento tem débito = crédito:</p>
  <p class="rule">Soma dos saldos devedores = soma dos saldos credores.</p>
  <p>Saldos devedores: ativo, despesas e redutoras do PL/receita. Saldos credores: passivo, PL, receitas e redutoras do ativo (depreciação acumulada, PECLD).</p>
  <p class="ex">Se falta o valor de uma conta, calcule o total do outro lado e use a igualdade.</p>
  <p>Atenção: balancete fechado <b>não garante</b> que não houve erro (por exemplo, lançamento em conta errada mas do lado certo).</p>`,
  gen(L, R) {
    const dev = [['Caixa', money(R, 1000, 9000)], ['Clientes', money(R, 2000, 15000)], ['Estoques', money(R, 2000, 20000)], ['Veículos', money(R, 10000, 50000, 1000)]];
    const cred = [['Fornecedores', money(R, 2000, 15000)], ['Empréstimos a pagar', money(R, 2000, 20000)]];
    if (L >= 4) { cred.push(['Depreciação acumulada', money(R, 1000, 8000)]); }
    if (L === 5) { dev.push(['Despesa de salários', money(R, 2000, 9000)], ['Despesa de aluguel', money(R, 1000, 4000)]); cred.push(['Receita de vendas', money(R, 10000, 40000, 500)]); }
    const capital = soma(dev.map(d => d[1])) - soma(cred.map(c => c[1]));
    if (capital <= 0) dev[3][1] += -capital + money(R, 5000, 20000, 1000);
    const cap = soma(dev.map(d => d[1])) - soma(cred.map(c => c[1]));
    const rows = R.shuffle(dev.map(d => [d[0], brl(d[1]), '']).concat(cred.map(c => [c[0], '', brl(c[1])])));
    if (L === 1) { return { html: `Balancete:${tab(rows, ['Conta', 'Devedor', 'Credor'])}Qual é o total dos saldos <b>devedores</b>?`, ans: A.num(soma(dev.map(d => d[1]))), hint: 'Some só a coluna Devedor.', steps: [`${dev.map(d => brl(d[1])).join(' + ')} = <b>${brl(soma(dev.map(d => d[1])))}</b>`] }; }
    const rows2 = rows.concat([['Capital social', '', '?']]);
    return { html: `Balancete:${tab(rows2, ['Conta', 'Devedor', 'Credor'])}Qual é o saldo de <b>Capital social</b> para o balancete fechar?`, ans: A.num(cap),
      hint: L >= 4 ? 'Depreciação acumulada é credora. Receitas são credoras; despesas, devedoras.' : 'Total devedor = total credor.',
      steps: [`Total devedor = ${brl(soma(dev.map(d => d[1])))}`, `Credores conhecidos = ${brl(soma(cred.map(c => c[1])))}`, `Capital social = <b>${brl(cap)}</b>`] };
  },
  guia: { f: [['Σ devedores = Σ credores', 'balancete fechado', 'sempre deve valer'], ['ativo, despesa', 'coluna devedora', 'natureza devedora'], ['passivo, PL, receita', 'coluna credora', 'natureza credora'],
    ['depreciação acumulada, PECLD', 'coluna credora', 'redutoras do ativo'], ['conta faltando', 'total do outro lado − conhecidos do mesmo lado', 'achar o saldo que falta']],
    how: 'Ponha cada conta na coluna da sua natureza, some as duas colunas e use a igualdade para achar o que falta.',
    lv: [['Somar os devedores', 'Some a coluna Devedor.'], ['Achar o capital', 'Total devedor − credores conhecidos.'], ['Mais contas', 'Mesmo método, mais parcelas.'],
      ['Com depreciação acumulada', 'Ela é credora mesmo estando no ativo.'], ['Com receitas e despesas', 'Despesas na coluna devedora, receitas na credora.']] } });

topic({ id: 'competencia', mod: 'm2', title: 'Regime de competência × regime de caixa',
  lesson: `<p class="rule"><b>Competência</b>: receitas e despesas entram no período em que <b>acontecem</b> (venda feita, serviço prestado, despesa incorrida), independentemente do pagamento.</p>
  <p><b>Caixa</b>: considera só o que <b>entrou ou saiu de dinheiro</b> no período.</p>
  <p>A contabilidade societária usa a <b>competência</b>. O regime de caixa aparece em controles pessoais e em algumas opções fiscais.</p>
  <p class="ex">Serviço prestado em março e recebido em abril: competência → receita de <b>março</b>; caixa → <b>abril</b>.</p>`,
  gen(L, R) {
    const mes = R.pick(['março', 'maio', 'agosto', 'outubro']); const prox = { março: 'abril', maio: 'junho', agosto: 'setembro', outubro: 'novembro' }[mes];
    if (L === 1) {
      const c = R.pick([[`Serviço prestado em ${mes} e recebido em ${prox}`, `Em ${mes}`, `Em ${prox}`], [`Salário de ${mes} pago no 5º dia útil de ${prox}`, `Em ${mes}`, `Em ${prox}`], [`Aluguel de ${prox} pago adiantado em ${mes}`, `Em ${prox}`, `Em ${mes}`]]);
      return { html: `${c[0]}. Pelo regime de <b>competência</b>, quando é reconhecido?`, ans: A.choice(R, [c[1], c[2], 'Metade em cada mês'], 0), hint: 'Competência = quando o fato acontece (serviço prestado, trabalho feito, período de uso).', steps: [`Resposta: <b>${c[1]}</b>`] };
    }
    const av = money(R, 2000, 20000), ap = money(R, 2000, 20000), rec = money(R, 1000, 15000);
    if (L === 2) return { html: `Em ${mes}: vendas à vista ${brl(av)}; vendas a prazo ${brl(ap)}; recebimento de vendas de meses anteriores ${brl(rec)}. Receita de ${mes} pela <b>competência</b>?`, ans: A.num(av + ap),
      hint: 'Conta toda venda feita no mês, à vista ou a prazo.', steps: [`${brl(av)} + ${brl(ap)} = <b>${brl(av + ap)}</b> (o recebimento antigo é de outro mês)`] };
    if (L === 3) return { html: `Em ${mes}: vendas à vista ${brl(av)}; vendas a prazo ${brl(ap)}; recebimento de vendas de meses anteriores ${brl(rec)}. Quanto entrou pelo regime de <b>caixa</b>?`, ans: A.num(av + rec),
      hint: 'Só o dinheiro que entrou no mês.', steps: [`${brl(av)} + ${brl(rec)} = <b>${brl(av + rec)}</b>`] };
    const sal = money(R, 2000, 9000), alug = money(R, 1000, 4000), adi = alug * 2;
    const comp = av + ap - sal - alug, caixa = av + rec - adi;
    if (L === 4) return { html: `Em ${mes}: vendas à vista ${brl(av)}; a prazo ${brl(ap)}; salários do mês ${brl(sal)} (pagos em ${prox}); aluguel de ${brl(alug)} por mês, sendo pago em ${mes} o aluguel de ${mes} e de ${prox} (${brl(adi)}). Lucro de ${mes} pela <b>competência</b>? (prejuízo com −)`, ans: A.num(comp),
      hint: 'Receitas do mês − despesas do mês (salário do mês conta; só um mês de aluguel conta).', steps: [`Receitas = ${brl(av + ap)}`, `Despesas = ${brl(sal)} + ${brl(alug)} = ${brl(sal + alug)}`, `Lucro = <b>${brl(comp)}</b>`] };
    return { html: `Mesmos dados: vendas à vista ${brl(av)}; a prazo ${brl(ap)}; recebidos de meses anteriores ${brl(rec)}; salários do mês ${brl(sal)} pagos só em ${prox}; pagos ${brl(adi)} de aluguel (dois meses). Qual o resultado de caixa (entradas − saídas) de ${mes}?`, ans: A.num(caixa),
      hint: 'Entradas de dinheiro − saídas de dinheiro no mês.', steps: [`Entradas = ${brl(av)} + ${brl(rec)} = ${brl(av + rec)}`, `Saídas = ${brl(adi)} (salário ainda não foi pago)`, `Resultado de caixa = <b>${brl(caixa)}</b>`] };
  },
  guia: { f: [['competência', 'reconhece quando o fato acontece', 'contabilidade das empresas'], ['caixa', 'reconhece quando o dinheiro entra/sai', 'controles de caixa'], ['venda a prazo', 'receita no mês da venda', 'competência'],
    ['despesa paga adiantada', 'ativo (despesa antecipada) até o mês de uso', 'seguros, aluguéis antecipados'], ['despesa incorrida e não paga', 'despesa + passivo "a pagar"', 'salários do mês']],
    how: 'Para cada item, pergunte: o fato aconteceu neste mês? (competência). O dinheiro mexeu neste mês? (caixa).',
    lv: [['Quando reconhecer', 'Ache o mês em que o serviço/uso aconteceu.'], ['Receita por competência', 'Toda venda do mês, à vista ou a prazo.'], ['Entradas de caixa', 'Só o dinheiro recebido no mês.'],
      ['Lucro por competência', 'Receitas do mês − despesas do mês.'], ['Resultado de caixa', 'Entradas − saídas de dinheiro no mês.']] } });

topic({ id: 'antecipadas', mod: 'm2', title: 'Despesas antecipadas e receitas diferidas',
  lesson: `<p>Quando a empresa <b>paga antes</b> de usar (seguro anual, aluguel adiantado), registra um <b>ativo</b> (despesa antecipada) e o transforma em despesa mês a mês.</p>
  <p class="rule">Despesa do período = valor pago × (meses usados no período ÷ meses de vigência).</p>
  <p>O que ainda não foi usado continua no ativo como <b>"Seguros a vencer"</b>.</p>
  <p>Quando a empresa <b>recebe antes</b> de prestar o serviço, registra um <b>passivo</b> (receita diferida/adiantamento de clientes) e reconhece a receita à medida que presta.</p>
  <p class="ex">Seguro de 12 meses por R$ 12.000 contratado em 1º/10: em 31/12 passaram 3 meses → despesa = 3.000; a vencer = 9.000.</p>`,
  gen(L, R) {
    const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
    const m = R.i(2, 11), usados = 13 - m, vig = L >= 4 ? R.pick([12, 24]) : 12, mensal = money(R, 100, 2000, 50), val = mensal * vig;
    if (L === 1) return { html: `Seguro de ${vig} meses pago por ${brl(val)}. Qual a despesa de cada mês?`, ans: A.num(mensal), hint: 'Divida pelo número de meses de vigência.', steps: [`${brl(val)} ÷ ${vig} = <b>${brl(mensal)}</b>`] };
    if (L === 2) return { html: `Seguro de 12 meses pago por ${brl(val)} com início em 1º de ${meses[m - 1]}. Qual a despesa de seguro até 31/12 desse ano?`, ans: A.num(mensal * usados),
      hint: `Conte os meses de ${meses[m - 1]} até dezembro.`, steps: [`Meses usados: ${usados}`, `${brl(mensal)} × ${usados} = <b>${brl(mensal * usados)}</b>`] };
    if (L === 3) return { html: `Seguro de 12 meses pago por ${brl(val)} com início em 1º de ${meses[m - 1]}. Qual o saldo de <b>Seguros a vencer</b> em 31/12?`, ans: A.num(mensal * (12 - usados)),
      hint: 'Saldo a vencer = meses que ainda faltam × valor do mês.', steps: [`Faltam ${12 - usados} meses`, `${brl(mensal)} × ${12 - usados} = <b>${brl(mensal * (12 - usados))}</b>`] };
    if (L === 4) return { html: `Seguro de ${vig} meses pago por ${brl(val)} com início em 1º de ${meses[m - 1]}. Qual o saldo de Seguros a vencer em 31/12? (parte do saldo pode ser de longo prazo — dê o total)`, ans: A.num(mensal * (vig - usados)),
      hint: 'Total pago − parte já apropriada.', steps: [`Apropriado: ${usados} meses × ${brl(mensal)} = ${brl(mensal * usados)}`, `A vencer = ${brl(val)} − ${brl(mensal * usados)} = <b>${brl(mensal * (vig - usados))}</b>`] };
    const n = R.pick([6, 10, 12]), pm = money(R, 500, 5000, 100), feitos = R.i(1, n - 1);
    return { html: `Uma escola recebeu adiantado ${brl(pm * n)} por um curso de ${n} meses. Até o balanço, ${feitos} meses de aula foram dados. Qual o saldo que ainda fica no <b>passivo</b> (receita a apropriar)?`, ans: A.num(pm * (n - feitos)),
      hint: 'A receita só é reconhecida pelos meses já prestados; o resto continua como obrigação.', steps: [`Receita reconhecida = ${feitos} × ${brl(pm)} = ${brl(pm * feitos)}`, `Passivo restante = <b>${brl(pm * (n - feitos))}</b>`] };
  },
  guia: { f: [['valor pago ÷ meses de vigência', 'despesa mensal', 'despesa antecipada'], ['mensal × meses usados', 'despesa do período', 'apropriação'], ['valor pago − apropriado', 'saldo a vencer (ativo)', 'balanço'],
    ['valor recebido ÷ meses', 'receita mensal', 'receita diferida'], ['valor recebido − receita reconhecida', 'passivo restante', 'adiantamento de clientes']],
    how: 'Ache o valor mensal (divida pelos meses). Depois multiplique pelos meses que interessam: os usados (despesa/receita) ou os que faltam (saldo).',
    lv: [['Valor mensal', 'Valor ÷ meses de vigência.'], ['Despesa do ano', 'Conte os meses do início até dezembro (inclusive).|Multiplique pelo mensal.'], ['Saldo a vencer', 'Meses que faltam × mensal.'],
      ['Contratos de 24 meses', 'O que falta é vigência − meses usados.'], ['Receita recebida adiantada', 'Meses ainda não prestados × valor mensal.']] } });

// =================== MÓDULO 3 · MERCADORIAS ===================
topic({ id: 'cmv', mod: 'm3', title: 'CMV: custo das mercadorias vendidas',
  lesson: `<p>O <b>CMV</b> é quanto custaram as mercadorias que saíram do estoque pelas vendas.</p>
  <p class="rule"><b>CMV = EI + C − EF</b> &nbsp;(estoque inicial + compras líquidas − estoque final)</p>
  <p><b>Compras líquidas</b> = compras brutas + frete e seguro pagos na compra − devoluções de compras − abatimentos − descontos incondicionais − tributos recuperáveis (ICMS, por exemplo).</p>
  <p><b>Lucro bruto (RCM)</b> = Vendas líquidas − CMV.</p>
  <p class="ex">EI 10.000, compras 30.000, EF 12.000 → CMV = 10.000 + 30.000 − 12.000 = <b>28.000</b>.</p>`,
  gen(L, R) {
    const EI = money(R, 2000, 30000), C = money(R, 10000, 80000), EF = money(R, 1000, EI + C - 2000);
    const cmv = EI + C - EF;
    if (L === 1) return { html: `EI = ${brl(EI)}; Compras = ${brl(C)}; EF = ${brl(EF)}. Qual o CMV?`, ans: A.num(cmv), hint: 'CMV = EI + C − EF.', steps: [`${brl(EI)} + ${brl(C)} − ${brl(EF)} = <b>${brl(cmv)}</b>`] };
    if (L === 2) return { html: `EI = ${brl(EI)}; Compras = ${brl(C)}; CMV = ${brl(cmv)}. Qual o estoque final?`, ans: A.num(EF), hint: 'EF = EI + C − CMV.', steps: [`${brl(EI)} + ${brl(C)} − ${brl(cmv)} = <b>${brl(EF)}</b>`] };
    const fr = money(R, 200, 3000), dev = money(R, 500, C / 4);
    const Cl = C + fr - dev; if (EF > EI + Cl - 2000) return this.gen(L, R); const cmv3 = EI + Cl - EF;
    if (L === 3) return { html: `EI = ${brl(EI)}; Compras brutas = ${brl(C)}; Frete sobre compras = ${brl(fr)}; Devoluções de compras = ${brl(dev)}; EF = ${brl(EF)}. Qual o CMV?`, ans: A.num(cmv3),
      hint: 'Primeiro as compras líquidas: + frete − devoluções.', steps: [`Compras líquidas = ${brl(C)} + ${brl(fr)} − ${brl(dev)} = ${brl(Cl)}`, `CMV = ${brl(EI)} + ${brl(Cl)} − ${brl(EF)} = <b>${brl(cmv3)}</b>`] };
    const V = cmv3 + money(R, 2000, 40000);
    if (L === 4) return { html: `Vendas líquidas = ${brl(V)}; EI = ${brl(EI)}; Compras líquidas = ${brl(Cl)}; EF = ${brl(EF)}. Qual o lucro bruto (RCM)?`, ans: A.num(V - cmv3),
      hint: 'Ache o CMV e subtraia das vendas.', steps: [`CMV = ${brl(cmv3)}`, `Lucro bruto = ${brl(V)} − ${brl(cmv3)} = <b>${brl(V - cmv3)}</b>`] };
    const aliq = R.pick([7, 12, 18]), icms = r2(C * aliq / 100), Cl5 = r2(C - icms + fr); if (EF > EI + Cl5 - 2000) return this.gen(L, R); const cmv5 = r2(EI + Cl5 - EF);
    return { html: `EI = ${brl(EI)}; compras brutas ${brl(C)} com ICMS de ${aliq}% incluso (recuperável); frete sobre compras ${brl(fr)} (sem ICMS); EF = ${brl(EF)}. Qual o CMV?`, ans: A.num(cmv5),
      hint: 'ICMS recuperável sai do custo das compras.', steps: [`ICMS = ${aliq}% × ${brl(C)} = ${brl(icms)}`, `Compras líquidas = ${brl(C)} − ${brl(icms)} + ${brl(fr)} = ${brl(Cl5)}`, `CMV = ${brl(EI)} + ${brl(Cl5)} − ${brl(EF)} = <b>${brl(cmv5)}</b>`] };
  },
  guia: { f: [['CMV = EI + C − EF', 'custo das mercadorias vendidas', 'inventário periódico'], ['EF = EI + C − CMV', 'estoque final', 'quando o CMV é dado'], ['C líquidas = C + frete/seguro − devoluções − abatimentos − ICMS recuperável', 'compras líquidas', 'antes do CMV'],
    ['Lucro bruto = Vendas líquidas − CMV', 'RCM', 'resultado com mercadorias']],
    how: 'Monte as compras líquidas primeiro, depois aplique EI + C − EF. Só no fim compare com as vendas.',
    lv: [['Fórmula do CMV', 'EI + C − EF.'], ['Achar o estoque final', 'Isole EF.'], ['Compras líquidas', 'Some frete, tire devoluções.|Depois a fórmula.'],
      ['Lucro bruto', 'Calcule o CMV.|Vendas − CMV.'], ['ICMS recuperável', 'ICMS = alíquota × compras.|Tire das compras.|Aplique a fórmula.']] } });

topic({ id: 'receita-liq', mod: 'm3', title: 'Receita bruta, deduções e receita líquida',
  lesson: `<p class="rule"><b>Receita líquida</b> = Receita bruta − devoluções de vendas − abatimentos − descontos incondicionais − tributos sobre vendas (ICMS, PIS, COFINS, ISS).</p>
  <p><b>Desconto incondicional</b> (dado na nota, sem condição) é dedução da receita. <b>Desconto condicional</b> (por pagar antes) é <b>despesa financeira</b>, não dedução.</p>
  <p>Tributos sobre vendas são calculados sobre a receita bruta (o ICMS é "por dentro": já está no preço).</p>
  <p class="ex">Vendas 100.000, devoluções 5.000, ICMS 18% sobre as vendas efetivas (95.000) = 17.100 → RL = 100.000 − 5.000 − 17.100 = <b>77.900</b>.</p>`,
  gen(L, R) {
    const RB = money(R, 20000, 200000, 1000), dev = money(R, 500, RB / 10, 100), ab = money(R, 200, RB / 20, 100), aliq = R.pick([7, 12, 17, 18, 20]);
    if (L === 1) return { html: `Receita bruta ${brl(RB)}; devoluções de vendas ${brl(dev)}. Qual a receita líquida (sem impostos)?`, ans: A.num(RB - dev), hint: 'Tire as devoluções.', steps: [`${brl(RB)} − ${brl(dev)} = <b>${brl(RB - dev)}</b>`] };
    const icms = r2((RB - dev) * aliq / 100);
    if (L === 2) return { html: `Vendas brutas ${brl(RB)}; devoluções ${brl(dev)}. ICMS de ${aliq}% sobre as vendas que ficaram (vendas − devoluções). Qual o ICMS sobre vendas?`, ans: A.num(icms),
      hint: 'Base = vendas − devoluções.', steps: [`Base = ${brl(RB - dev)}`, `ICMS = ${aliq}% × ${brl(RB - dev)} = <b>${brl(icms)}</b>`] };
    if (L === 3) { const rl = r2(RB - dev - ab - icms); return { html: `Vendas brutas ${brl(RB)}; devoluções ${brl(dev)}; abatimentos ${brl(ab)}; ICMS sobre vendas ${brl(icms)}. Qual a receita líquida?`, ans: A.num(rl),
      hint: 'Tire todas as deduções da receita bruta.', steps: [`${brl(RB)} − ${brl(dev)} − ${brl(ab)} − ${brl(icms)} = <b>${brl(rl)}</b>`] }; }
    const cond = money(R, 200, 3000, 100), pis = r2(RB * 0.0165), cof = r2(RB * 0.076);
    if (L === 4) { const rl = r2(RB - dev - pis - cof); return { html: `Vendas brutas ${brl(RB)}; devoluções ${brl(dev)}; descontos condicionais concedidos ${brl(cond)}; PIS ${brl(pis)} e COFINS ${brl(cof)} sobre vendas. Qual a receita líquida?`, ans: A.num(rl),
      hint: 'Desconto condicional NÃO é dedução da receita (é despesa financeira).', steps: [`Deduções: devoluções + PIS + COFINS = ${brl(dev + pis + cof)}`, `Desconto condicional fica fora (despesa financeira).`, `RL = <b>${brl(rl)}</b>`] }; }
    const cmv = r2((RB - dev - icms) * R.pick([0.4, 0.5, 0.55, 0.6])), rl = r2(RB - dev - icms), lb = r2(rl - cmv), mg = r2(lb / rl * 100);
    return { html: `Vendas brutas ${brl(RB)}; devoluções ${brl(dev)}; ICMS sobre vendas ${brl(icms)}; CMV ${brl(cmv)}. Qual a margem bruta (lucro bruto ÷ receita líquida) em %? (2 casas)`, ans: A.num(mg),
      hint: 'Ache a RL, depois o lucro bruto, depois divida.', steps: [`RL = ${brl(rl)}`, `LB = ${brl(rl)} − ${brl(cmv)} = ${brl(lb)}`, `Margem = ${brl(lb)} ÷ ${brl(rl)} = <b>${pct(mg)}</b>`] };
  },
  guia: { f: [['RL = RB − devoluções − abatimentos − desc. incondicionais − tributos s/ vendas', 'receita líquida', 'topo da DRE'], ['ICMS = alíquota × (vendas − devoluções)', 'ICMS sobre vendas', 'por dentro'],
    ['desconto condicional', 'despesa financeira', 'NÃO deduz a receita'], ['margem bruta = LB ÷ RL × 100', 'margem bruta %', 'rentabilidade das vendas']],
    how: 'Liste o que é dedução (devolução, abatimento, desconto incondicional, tributos) e tire da receita bruta. O resto (descontos condicionais, despesas) vai mais abaixo na DRE.',
    lv: [['Receita menos devoluções', 'RB − devoluções.'], ['ICMS sobre vendas', 'Base = vendas − devoluções.|× alíquota.'], ['Todas as deduções', 'Some as deduções.|Subtraia da RB.'],
      ['Desconto condicional', 'Não deduz: é despesa financeira.'], ['Margem bruta', 'RL → LB = RL − CMV → LB ÷ RL.']] } });

topic({ id: 'custo-aquis', mod: 'm3', title: 'Custo de aquisição das mercadorias',
  lesson: `<p>O <b>custo de aquisição</b> é tudo o que se gasta para colocar a mercadoria no estoque, pronta para vender (CPC 16).</p>
  <p class="rule">Custo = preço de compra + frete e seguro da compra + tributos <b>não recuperáveis</b> − tributos <b>recuperáveis</b> − descontos incondicionais.</p>
  <ul><li>Empresa comercial no regime normal: <b>ICMS</b> é recuperável (vira "ICMS a recuperar"); o <b>IPI</b> pago na compra para revenda geralmente <b>não</b> é recuperável → entra no custo.</li>
  <li>PIS e COFINS no regime <b>não cumulativo</b> geram crédito → saem do custo.</li>
  <li>Desconto <b>condicional</b> (por pagar antes) não reduz o custo: é receita financeira.</li></ul>`,
  gen(L, R) {
    const pr = money(R, 5000, 80000, 100), fr = money(R, 100, 2000, 50), seg = money(R, 50, 800, 50), aliq = R.pick([7, 12, 18]), icms = r2(pr * aliq / 100);
    if (L === 1) return { html: `Compra de mercadorias por ${brl(pr)} + frete de ${brl(fr)} pago pelo comprador. Custo de aquisição (ignore impostos)?`, ans: A.num(pr + fr), hint: 'Frete da compra entra no custo.', steps: [`${brl(pr)} + ${brl(fr)} = <b>${brl(pr + fr)}</b>`] };
    if (L === 2) return { html: `Compra de mercadorias por ${brl(pr)} com ICMS de ${aliq}% incluso (recuperável). Qual o custo da mercadoria?`, ans: A.num(pr - icms), hint: 'ICMS recuperável sai do custo.', steps: [`ICMS = ${brl(icms)}`, `Custo = ${brl(pr)} − ${brl(icms)} = <b>${brl(r2(pr - icms))}</b>`] };
    const ipiA = R.pick([5, 10, 15]), ipi = r2(pr * ipiA / 100);
    if (L === 3) { const c = r2(pr + ipi - icms); return { html: `Nota fiscal: mercadorias ${brl(pr)}, ICMS ${aliq}% incluso (recuperável), IPI de ${ipiA}% cobrado por fora (${brl(ipi)}, não recuperável para o comércio). Qual o custo?`, ans: A.num(c),
      hint: 'IPI não recuperável soma; ICMS recuperável subtrai.', steps: [`${brl(pr)} + IPI ${brl(ipi)} − ICMS ${brl(icms)} = <b>${brl(c)}</b>`] }; }
    const di = money(R, 100, pr / 10, 50), dc = money(R, 50, 500, 50);
    if (L === 4) { const c = r2(pr - di + fr + seg - icms); const icmsB = icms; return { html: `Compra: preço ${brl(pr)}; desconto incondicional na nota ${brl(di)}; desconto condicional para pagamento antecipado ${brl(dc)}; frete ${brl(fr)}; seguro ${brl(seg)}; ICMS recuperável ${brl(icmsB)}. Custo de aquisição?`, ans: A.num(c),
      hint: 'Desconto condicional NÃO entra (é receita financeira).', steps: [`${brl(pr)} − ${brl(di)} + ${brl(fr)} + ${brl(seg)} − ${brl(icmsB)} = <b>${brl(c)}</b>`, 'O desconto condicional fica fora do custo.'] }; }
    const c5 = r2(pr + fr + ipi - icms); const q = R.shuffle([4, 5, 8, 10, 20, 25, 40, 50, 100, 200]).find(k => Math.abs(Math.round(c5 * 100 / k) * k - Math.round(c5 * 100)) < 1e-6) || 1; const u = r2(c5 / q);
    return { html: `Compra de ${q} unidades: preço total ${brl(pr)}, IPI ${brl(ipi)} (não recuperável), frete ${brl(fr)}, ICMS recuperável ${brl(icms)}. Qual o custo <b>unitário</b>?`, ans: A.num(u),
      hint: 'Ache o custo total e divida pela quantidade.', steps: [`Custo total = ${brl(pr)} + ${brl(ipi)} + ${brl(fr)} − ${brl(icms)} = ${brl(c5)}`, `Unitário = ${brl(c5)} ÷ ${q} = <b>${brl(u)}</b>`] };
  },
  guia: { f: [['preço + frete + seguro', 'entram no custo', 'gastos para trazer a mercadoria'], ['ICMS recuperável', 'sai do custo (ICMS a recuperar)', 'empresa no regime normal'], ['IPI não recuperável', 'entra no custo', 'comércio que compra para revender'],
    ['desconto incondicional', 'reduz o custo', 'dado na nota'], ['desconto condicional', 'não mexe no custo', 'é receita financeira'], ['custo total ÷ quantidade', 'custo unitário', 'ficha de estoque']],
    how: 'Comece pelo preço. Some tudo o que é gasto para trazer a mercadoria e tributos que não voltam; tire tributos que viram crédito e descontos incondicionais.',
    lv: [['Frete no custo', 'Preço + frete.'], ['ICMS recuperável', 'ICMS = alíquota × preço.|Custo = preço − ICMS.'], ['IPI e ICMS juntos', '+ IPI, − ICMS.'],
      ['Descontos e gastos acessórios', 'Incondicional reduz; condicional não entra.'], ['Custo unitário', 'Custo total ÷ quantidade.']] } });

function fichaPEPS(lotes, saida) { // custo da saída pelo PEPS
  let falta = saida, custo = 0; const usado = [];
  for (const [q, u] of lotes) { if (!falta) break; const t = Math.min(q, falta); custo += t * u; falta -= t; usado.push([t, u]); }
  return { custo: r2(custo), usado };
}
topic({ id: 'peps', mod: 'm3', title: 'Controle de estoque: PEPS (FIFO)',
  lesson: `<p>No <b>PEPS</b> (primeiro que entra, primeiro que sai), as vendas "consomem" primeiro os lotes <b>mais antigos</b>. O estoque final fica com os custos <b>mais recentes</b>.</p>
  <p class="ex">Lote 1: 10 un. a R$ 5; lote 2: 10 un. a R$ 6. Venda de 15 un. → 10 × 5 + 5 × 6 = <b>R$ 80</b> de CMV; sobram 5 un. a R$ 6.</p>
  <p class="rule">Com preços subindo, o PEPS dá <b>CMV menor</b> e <b>lucro maior</b> que a média ponderada. O UEPS (último que entra, primeiro que sai) <b>não é aceito</b> pelo CPC 16 nem pelo fisco.</p>`,
  gen(L, R) {
    const n = L <= 2 ? 2 : 3; let u = R.i(5, 30); const lotes = [];
    for (let k = 0; k < n; k++) { lotes.push([R.pick([10, 20, 30, 40, 50]), u]); u += R.i(1, 6); }
    const tot = soma(lotes.map(l => l[0])); const saida = L === 1 ? R.i(1, lotes[0][0]) : R.i(lotes[0][0] + 1, tot - 1);
    const { custo, usado } = fichaPEPS(lotes, saida);
    const html = `Entradas no estoque (em ordem):${tab(lotes.map((l, k) => [`Lote ${k + 1}`, `${l[0]} un. × ${brl(l[1])}`]))}`;
    const stp = [`Sai primeiro do lote mais antigo: ${usado.map(([q, v]) => `${q} × ${brl(v)}`).join(' + ')}`];
    if (L <= 3) return { html: html + `Venda de <b>${saida}</b> unidades. Qual o CMV pelo PEPS?`, ans: A.num(custo), hint: 'Comece pelo lote 1; quando acabar, passe para o lote 2.', steps: stp.concat([`CMV = <b>${brl(custo)}</b>`]) };
    const total = soma(lotes.map(l => l[0] * l[1])), ef = r2(total - custo);
    if (L === 4) return { html: html + `Venda de <b>${saida}</b> unidades. Qual o valor do <b>estoque final</b> pelo PEPS?`, ans: A.num(ef), hint: 'EF = total das entradas − CMV (ou: o que sobrou dos lotes mais novos).', steps: stp.concat([`CMV = ${brl(custo)}`, `Total das entradas = ${brl(total)}`, `EF = <b>${brl(ef)}</b>`]) };
    const pv = lotes[n - 1][1] + R.i(5, 20), rec = saida * pv;
    return { html: html + `Venda de <b>${saida}</b> unidades a ${brl(pv)} cada. Qual o lucro bruto pelo PEPS?`, ans: A.num(r2(rec - custo)), hint: 'Receita − CMV (PEPS).', steps: stp.concat([`CMV = ${brl(custo)}`, `Receita = ${saida} × ${brl(pv)} = ${brl(rec)}`, `Lucro bruto = <b>${brl(r2(rec - custo))}</b>`]) };
  },
  guia: { f: [['PEPS', 'saem primeiro os lotes mais antigos', 'FIFO'], ['estoque final PEPS', 'fica com os custos mais recentes', 'preços atualizados no balanço'], ['EF = entradas − CMV', 'estoque final', 'conferência'],
    ['preços subindo', 'PEPS → CMV menor, lucro maior', 'comparação com a média'], ['UEPS', 'não permitido no Brasil (CPC 16 e fisco)', 'pegadinha de prova']],
    how: 'Escreva os lotes em ordem. Vá tirando a quantidade vendida do primeiro lote; quando acabar, continue no próximo. Multiplique cada pedaço pelo custo do seu lote.',
    lv: [['Venda dentro do 1º lote', 'Quantidade × custo do lote 1.'], ['Venda que passa para o 2º lote', 'Esgote o lote 1.|O resto sai do lote 2.'], ['Três lotes', 'Mesmo método, lote por lote.'],
      ['Estoque final', 'Total das entradas − CMV.'], ['Lucro bruto', 'Receita − CMV.']] } });

topic({ id: 'media', mod: 'm3', title: 'Controle de estoque: custo médio ponderado',
  lesson: `<p>No <b>custo médio ponderado móvel</b>, a cada entrada recalculamos o custo unitário:</p>
  <p class="rule">Custo médio = (valor em estoque + valor da compra) ÷ (quantidade em estoque + quantidade comprada)</p>
  <p>As saídas são baixadas pelo custo médio do momento. É o método mais usado no Brasil, junto com o PEPS.</p>
  <p class="ex">Estoque 10 un. a R$ 8 (R$ 80) + compra de 30 un. a R$ 12 (R$ 360) → médio = 440 ÷ 40 = <b>R$ 11</b>.</p>`,
  gen(L, R) {
    let q1, u1, q2, u2, med;
    for (let k = 0; k < 200; k++) { q1 = R.pick([10, 20, 25, 40, 50]); u1 = R.i(4, 40); q2 = R.pick([10, 15, 20, 30, 50, 60]); u2 = u1 + R.i(1, 12); med = (q1 * u1 + q2 * u2) / (q1 + q2); if (Math.abs(med * 100 - Math.round(med * 100)) < 1e-6) break; }
    med = r2(med);
    const html = `Estoque: ${q1} un. a ${brl(u1)}. Compra: ${q2} un. a ${brl(u2)}.`;
    if (L === 1) return { html: html + ' Qual o valor total em estoque após a compra?', ans: A.num(q1 * u1 + q2 * u2), hint: 'Some os valores (quantidade × custo).', steps: [`${q1} × ${brl(u1)} + ${q2} × ${brl(u2)} = <b>${brl(q1 * u1 + q2 * u2)}</b>`] };
    if (L === 2) return { html: html + ' Qual o novo custo médio unitário?', ans: A.num(med), hint: 'Valor total ÷ quantidade total.', steps: [`Valor = ${brl(q1 * u1 + q2 * u2)}; quantidade = ${q1 + q2}`, `Médio = <b>${brl(med)}</b>`] };
    const s = R.i(1, q1 + q2 - 1), cmv = r2(s * med);
    if (L === 3) return { html: html + ` Depois vende ${s} un. Qual o CMV?`, ans: A.num(cmv), hint: 'Saída × custo médio.', steps: [`Médio = ${brl(med)}`, `CMV = ${s} × ${brl(med)} = <b>${brl(cmv)}</b>`] };
    if (L === 4) return { html: html + ` Depois vende ${s} un. Qual o valor do estoque final?`, ans: A.num(r2((q1 + q2 - s) * med)), hint: 'Sobram (total − vendidas) unidades ao custo médio.', steps: [`Sobram ${q1 + q2 - s} un. × ${brl(med)} = <b>${brl(r2((q1 + q2 - s) * med))}</b>`] };
    const peps = fichaPEPS([[q1, u1], [q2, u2]], s).custo;
    return { html: html + ` Depois vende ${s} un. Quanto o CMV pela média é <b>maior</b> que o CMV pelo PEPS? (preços subindo)`, ans: A.num(r2(cmv - peps)), hint: 'Calcule os dois CMVs e subtraia.', steps: [`Média: ${s} × ${brl(med)} = ${brl(cmv)}`, `PEPS: ${brl(peps)}`, `Diferença = <b>${brl(r2(cmv - peps))}</b>`] };
  },
  guia: { f: [['(valor estoque + valor compra) ÷ (qtd estoque + qtd compra)', 'custo médio', 'a cada entrada'], ['saída × custo médio', 'CMV', 'baixa da venda'], ['saldo × custo médio', 'estoque final', 'depois da venda'],
    ['preços subindo', 'média → CMV maior que o PEPS', 'comparação']],
    how: 'Sempre trabalhe com valor total e quantidade total; o custo médio é só a divisão dos dois.',
    lv: [['Valor total do estoque', 'Some quantidade × custo de cada parte.'], ['Novo custo médio', 'Valor total ÷ quantidade total.'], ['CMV pela média', 'Unidades vendidas × médio.'],
      ['Estoque final', 'Unidades que sobram × médio.'], ['Comparar com o PEPS', 'Calcule os dois CMVs.|Subtraia.']] } });
