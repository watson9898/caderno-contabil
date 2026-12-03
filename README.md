# Caderno Contábil

App de estudo de Ciências Contábeis — teoria e cálculo, do patrimônio à análise de balanços, custos e tributos.

- 52 tópicos em 9 módulos, 5 níveis cada; questões geradas na hora. Cada tópico tem mais de 500 questões diferentes
  (os de cálculo, milhares), conferido pelo teste `contar_distintas.js`.
- Teoria em três formatos: pergunta direta, "assinale a correta" e "assinale a incorreta", com a explicação de cada alternativa.
- Lição, dica, passo a passo, formulário com "como usar", roteiro "Por onde começar?" e cartões para decorar.
- Respostas em reais do jeito brasileiro (`1.500,00`, `R$ 1.500,00`) ou como conta (`10000*0,02*6`).
- Anotações por questão, caderno geral e rascunho à mão. Tema claro/escuro.
- Funciona offline; o progresso fica só no aparelho.

## Usar
- Navegador: abra `web/index.html`.
- Android: instale o APK da página de Releases.

## Base do conteúdo
Lei 6.404/76 (com a Lei 11.638/07), CPC 00 (R2) Estrutura Conceitual, CPC 03 (DFC), CPC 26 (apresentação),
CPC 27 (imobilizado), NBC PG 01 (Código de Ética), NBC TA 700/701/705/706 (auditoria), Decreto-Lei 9.295/46 e Lei 12.249/10.
Para aprofundar: livros-texto de Contabilidade Introdutória e Societária, Contabilidade de Custos,
Matemática Financeira e Análise de Balanços usados nos cursos de Ciências Contábeis.

## Testes
```
node web/test/gerar_todas.js 200
node web/test/contar_distintas.js 3000 500
node web/test/ui_test.js <pasta_de_saida>
```

## Gerar o APK
```
cd android
.\gradlew.bat :app:assembleRelease
```
