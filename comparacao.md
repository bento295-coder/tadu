# Tadu · comparação Editorial × Fundo

Etapa 6 da CRU IA. As duas peças foram produzidas com o **mesmo material** (7 fotos do Mercado Central) e com seus briefings completos.
Material antigo, usado só como teste: os resultados ainda precisam ser confirmados com material real e novo.

## Resumo

**O Editorial erra pouco e de forma previsível, e a checagem automática dá conta.**
**O Fundo acerta mais na composição, mas a qualidade final depende de um julgamento que a checagem não alcança.**

Isso confirma a hipótese inicial do manual: as camadas determinísticas (tokens, componentes, formatos) são seguras para a IA; as camadas de julgamento concentram o risco e são onde atua o diretor de arte.

## Por critério

| Critério | Editorial (fixa) | Fundo (livre) |
|---|---|---|
| **Previsibilidade** | Alta. 3 posições, resultado esperado. | Baixa, de propósito. A variação é o objetivo. |
| **Fidelidade à marca** | Alta na estrutura. Escapou no conteúdo da foto: texto sobre as cadeiras, corte lateral no story. | Alta na estrutura. Duas páginas exploratórias ainda sem avaliação. |
| **O que a checagem pega** | Quase tudo que importa: contraste, linhas, margem, tokens, assinatura, frequência do Meio. | A estrutura: grid, cor, tamanho, margem, espaço branco, repetição. Pegou um erro real (grid do story invadindo a faixa protegida). |
| **O que a checagem não pega** | Texto cobrindo o assunto da foto. Enquadramento. | Se a sequência está interessante. Desalinhamentos finos (ano/local fora de alinhamento passou). |
| **Onde precisou de humano** | Hierarquia entre regras: "legibilidade manda" veio de uma correção do diretor de arte. | Ainda pendente: avaliar a sequência e as páginas exploratórias. |
| **Foto com problema** (pátio, 528px) | Só pode ampliar: sai borrada. | Virou decisão de composição: entra pequena e fica boa. |
| **Custo de regra** | Muitas regras pequenas e exatas. | Poucas regras, em forma de princípios. |

## O que aprendemos

1. **Regras precisam de hierarquia.** Quando duas regras brigam (texto longo → Topo × legibilidade), a IA precisa saber qual vence. Isso não estava escrito e foi a principal correção do processo.
2. **Checagem não substitui olhar.** As duas peças passaram em tudo e ainda tinham problemas visíveis. A checagem é um piso, não um teto.
3. **Enquadramento é a lacuna comum.** Nas duas peças a foto entra sem controle de corte. É o próximo ponto do manual.
4. **Liberdade ajuda a resolver material ruim.** O Fundo absorveu uma foto de baixa resolução; o Editorial não tinha como.

## Pendente para fechar de vez

- [ ] Avaliação do diretor de arte sobre a sequência do Fundo e as páginas exploratórias (1 e 3).
- [ ] Repetir a comparação com material real e novo.
- [ ] Enquadramento nas duas peças.

## Onde estão as peças

- Editorial: `pecas/fixa/post-mercado-central/` (feed e story)
- Fundo: `pecas/livre/fundo-mercado-central/` (feed e story)
