# Tadu · briefing do Fundo

Perguntas que a IA faz **antes** de produzir. Uma por vez, nesta ordem.

Depende de: `manual/regras.md` (seção Fundo), `manual/fundo.css`, `manual/checar-fundo.js`.

---

## Perguntas

1. **Qual formato: feed, story ou os dois?**
   → classe `feed` / `story` da página.
2. **Quais são as fotos?** (pasta com nomes numerados: `01-...`, `02-...`)
   → a ordem do nome é a ordem da sequência. A IA distribui as fotos pelas páginas.
   Se chegarem sem número, perguntar a ordem antes de montar.
3. **Quais são os textos?** (frase, texto longo ou os dois)
   → frase: `caixa` ou `manchete`. Texto longo: `corrido` (1º parágrafo pode ir em negrito).
4. **Tem ano e local?**
   → liga as `metas`. Sem resposta: sem metas.
5. **Alguma foto leva nome?**
   → liga o `rotulo` (com ↙) sobre a foto. Sem resposta: sem rótulos.
6. **Posso testar disposições novas?**
   → "sim": pode compor fora das referências e marca a página como exploratória (`data-exploratoria`).
   → "não": fica nas disposições já vistas nas referências.

## Depois das perguntas

1. Montar a sequência e **dizer em uma linha a lógica de cada página**.
   Ex.: "pág. 2: duas fotos empilhadas, porque o texto longo pede uma coluna inteira".
2. Rodar as checagens:
   `node manual/checar-fundo.js <sequencia.html>`
3. Entregar com o resultado. Se algo falhar, **avisar em vez de entregar**. Se houver página exploratória, apontar qual.

---

## Seção de máquina

```yaml
briefing_fundo:
  perguntas:
    - id: formato
      pergunta: "Qual formato: feed, story ou os dois?"
      opcoes: [feed, story, os_dois]
    - id: fotos
      pergunta: "Quais são as fotos?"
      tipo: pasta_ou_arquivos
      ordem: pelo_nome_do_arquivo
      se_sem_numero: perguntar_ordem
    - id: textos
      pergunta: "Quais são os textos? (frase, texto longo ou os dois)"
      mapeia:
        frase: [caixa, manchete]
        texto_longo: corrido
    - id: metas
      pergunta: "Tem ano e local?"
      opcional: true
      se_vazio: sem_metas
    - id: rotulos
      pergunta: "Alguma foto leva nome?"
      opcional: true
      se_vazio: sem_rotulos
    - id: exploratoria
      pergunta: "Posso testar disposições novas?"
      opcoes: [sim, nao]
      se_sim: permitir_e_marcar_data-exploratoria
      se_nao: so_disposicoes_das_referencias
  depois:
    - montar_sequencia_e_justificar_cada_pagina
    - rodar_checar_fundo
    - entregar_ou_avisar
    - apontar_paginas_exploratorias
```
