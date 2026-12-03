# Caderno Contábil

App de estudo de Ciências Contábeis — teoria e cálculo, do patrimônio à análise de balanços, custos e tributos.

- 52 tópicos em 9 módulos, 5 níveis cada; questões geradas na hora (nunca acabam).
- Lição, dica, passo a passo, formulário com "como usar", roteiro "Por onde começar?" e cartões para decorar.
- Respostas em reais do jeito brasileiro (`1.500,00`, `R$ 1.500,00`) ou como conta (`10000*0,02*6`).
- Anotações por questão, caderno geral e rascunho à mão. Tema claro/escuro.
- Funciona offline; o progresso fica só no aparelho.

## Usar
- Navegador: abra `web/index.html`.
- Android: instale o APK da página de Releases.

## Testes
```
node web/test/gerar_todas.js 200
node web/test/ui_test.js <pasta_de_saida>
```

## Gerar o APK
```
cd android
.\gradlew.bat :app:assembleRelease
```
