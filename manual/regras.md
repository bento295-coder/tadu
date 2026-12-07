# Tadu · regras do Editorial

Documento único, lido por pessoas e pela IA. A parte de cima explica; a **seção de máquina** no final repete as mesmas regras em formato direto.

Depende de: `tokens.css`, `componentes.css`, `pecas/fixa/template.html`.

---

## 1. Escolha da posição (Base, Topo, Meio)

**Base é o padrão.** Se nada abaixo se aplicar, o texto vai embaixo.

**Topo** quando a frase é longa (3 linhas ou mais), **desde que a parte de cima tenha boa legibilidade**.
*Por quê:* texto maior pede a parte de cima da peça, mas legibilidade vem antes da preferência.

**Legibilidade manda.** Se a posição preferida não passa no contraste e outra passa, usar a que passa.

**Topo** também quando a parte de baixo da foto está ocupada (pessoas, mesas, objetos importantes) e a de cima está calma (parede, teto, céu).
*Por quê:* o texto nunca cobre o que a foto quer mostrar.

**Meio** só quando as três condições forem verdadeiras:
- texto curto (até 2 linhas);
- centro da foto calmo;
- Meio não usado nos últimos 9 posts (3 linhas do grid do perfil).

*Por quê:* é a versão de impacto; perde a força se for frequente.

**Contraste, em qualquer posição:** o texto é branco e precisa de fundo escuro ou médio na área escolhida. Se a área for clara demais, tentar outra posição. Se nenhuma servir, avisar em vez de forçar.

**Quebra de linha:** o título usa quebra **equilibrada** (`text-wrap: balance`). **Nunca deixar viúva** (uma palavra sozinha na última linha). A checagem confere.

---

## Seção de máquina

```yaml
editorial:
  escolha_posicao:
    padrao: base
    ordem_de_teste: [meio, topo, base]
    regras:
      - posicao: meio
        se_todas:
          - titulo_linhas <= 2
          - foto.centro == calmo
          - meio_nos_ultimos_9_posts == 0
      - posicao: topo
        se_todas:
          - titulo_linhas >= 3
          - contraste(topo) >= minimo
      - posicao: topo
        se_todas:
          - foto.baixo == ocupado
          - foto.cima == calmo
      - posicao: base
        se: nenhuma_anterior
    prioridade: legibilidade_antes_da_preferencia
    contraste:
      texto: "--cor-branco"
      area_do_texto: [escura, media]
      se_clara: tentar_outra_posicao
      se_nenhuma_serve: avisar_humano
  assinatura:
    obrigatoria: false
    usar_so_se: briefing.assinatura_informada
  texto:
    quebra_de_linha: balance
    viuva: proibida
```

---
---

# Tadu · regras do Fundo

Peça livre. Sem template: a IA compõe no grid 4×6 com os componentes de `fundo.css`.
Depende de: `tokens.css`, `fundo.css`.

## Princípio

As páginas do Fundo são **parecidas entre si** (mesmo fundo, mesma tipografia, mesmo grid). O trabalho é **deixar cada uma um pouco diferente**, para a sequência ter leitura e olhar dinâmicos, **sem quebrar as regras abaixo**.

## O que vale sempre

- Fotos e textos ocupam **módulos inteiros** do grid 4×6 e começam no **início de uma coluna**.
- Foto **não sangra**: é um bloco dentro da página.
- O **espaço branco faz parte** da composição: nenhuma página é preenchida inteira.
- **Metas** (ano, local) ficam coladas na margem, fora do grid, do lado **oposto à foto principal**.
- Estilos de texto conforme o tamanho do conteúdo: só metas, frase (caixa ou manchete), texto longo (corrido).
- Quebra de linha **pretty** (`text-wrap: pretty`) em todos os textos. **Nunca deixar viúva** (uma palavra sozinha na última linha). A checagem confere.

## O que fica livre

- Quantas fotos, onde ficam e de que tamanho (em módulos).
- Onde o texto entra: nos espaços que as fotos deixam.
- Espelhar, inverter, deslocar, mudar escala.
- Disposições **que ainda não testamos** também valem. Quando a IA usar uma, ela marca como **exploratória** para o diretor de arte olhar.

## Variação na sequência

- Páginas vizinhas **não repetem a mesma disposição**. Mudar pelo menos uma destas coisas: número de fotos, posição da foto principal, escala, lugar do texto.
- As composições das referências (`pecas/livre/teste-fundo/`) são **exemplos, não limites**.

## Seção de máquina

```yaml
fundo:
  grid: {colunas: 4, linhas: 6}
  sempre:
    - itens_em_modulos_inteiros
    - foto_nao_sangra
    - espaco_branco_obrigatorio
    - metas_fora_do_grid_oposto_a_foto_principal
  livre:
    - numero_de_fotos
    - posicao_e_escala_das_fotos
    - posicao_do_texto
    - espelhar_inverter_deslocar
    - disposicoes_novas: {permitido: true, marcar_como: exploratoria}
  sequencia:
    vizinhas_nao_repetem_disposicao: true
    mudar_pelo_menos_um:
      - numero_de_fotos
      - posicao_foto_principal
      - escala
      - posicao_do_texto
  referencias: exemplos_nao_limites
  texto:
    quebra_de_linha: pretty
    viuva: proibida
```
