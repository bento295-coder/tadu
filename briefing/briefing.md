# Tadu · briefing do Editorial

Perguntas que a IA faz **antes** de produzir. Uma por vez, nesta ordem.
Cada resposta preenche um campo do template ou alimenta uma regra.

Depende de: `manual/regras.md`, `pecas/fixa/template.html`, `manual/checar.js`.

---

## Perguntas

1. **Qual formato: feed, story ou os dois?**
   → campo `FORMATO`.
2. **Quais são as fotos?** (envio da pasta ou dos arquivos)
   → campo `FOTO` da capa + fotos do carrossel. A IA olha a capa para escolher a posição e prever o contraste.
   **A ordem vem do nome do arquivo.** Na pasta de material, as fotos já são renomeadas com número na frente (`01-...`, `02-...`, `03-...`). A `01` é a capa, com texto; as seguintes entram no carrossel nessa ordem, só foto.
   Se as fotos chegarem sem número, perguntar a ordem (ou qual é a capa) antes de montar.
3. **Qual é a frase?**
   → campo `TITULO`. Se passar do máximo de linhas, pedir versão mais curta (nunca diminuir a fonte).
4. **Tem assinatura?** (nome do projeto ou cliente)
   → campo `ASSINATURA`. Resposta "não" ou em branco: a assinatura não entra.
5. **Algum dos últimos 9 posts usou o Meio?**
   → regra de frequência do Meio. Se "sim", o Meio fica bloqueado.

## Depois das perguntas

1. Escolher a posição pela regra (`regras.md`) e **dizer o porquê** em uma frase.
   Ex.: "Topo, porque a parte de baixo tem mesas e a de cima é parede lisa."
2. Montar a peça no template.
3. Rodar as checagens:
   `node manual/checar.js <peca.html> --assinatura=sim|nao --meio-recente=sim|nao`
4. Entregar a peça + o resultado. Se alguma checagem falhar, **avisar em vez de entregar**.

---

## Seção de máquina

```yaml
briefing_editorial:
  perguntas:
    - id: formato
      pergunta: "Qual formato: feed, story ou os dois?"
      opcoes: [feed, story, os_dois]
      preenche: FORMATO
    - id: fotos
      pergunta: "Quais são as fotos?"
      tipo: pasta_ou_arquivos
      ordem: pelo_nome_do_arquivo   # 01-, 02-, 03-...
      capa: primeira                # recebe o texto; as demais são só foto
      se_sem_numero: perguntar_ordem
      preenche: FOTO
    - id: frase
      pergunta: "Qual é a frase?"
      preenche: TITULO
      se_exceder_linhas: pedir_versao_curta
    - id: assinatura
      pergunta: "Tem assinatura? (nome do projeto ou cliente)"
      opcional: true
      preenche: ASSINATURA
      se_vazio: remover_assinatura
    - id: meio_recente
      pergunta: "Algum dos últimos 9 posts usou o Meio?"
      opcoes: [sim, nao]
      se_sim: bloquear_meio
  depois:
    - escolher_posicao_e_justificar
    - montar_no_template
    - rodar_checagens
    - entregar_ou_avisar
```
