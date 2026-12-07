# Tadu: protótipo da CRU IA

Ambiente de teste para prototipar a **metodologia CRU IA**: como regras de marca escritas viram peças produzidas pela IA, com qualidade CRU (estúdio de design).

## Como trabalhar com o bento

- Sempre em **português**.
- **Um processo por vez.** Proponha a etapa, espere o retorno, só então siga.
- Diga **onde estamos no mapa** a cada passo.
- Prefira o **mínimo que funcione** e mostre o resultado.
- **Não se adiante.** Descreva o que vê e pergunte antes de propor muito. Dentro de um passo já combinado, pode propor.
- **Prévias ("bonecas"):** sempre como **imagem PNG em tamanho real** (1080×1350 feed, 1080×1920 story), **uma por arquivo**, enviada no chat. Nada de esboço em texto/ASCII.
- Nas bonecas sem foto, trabalhe em **preto e branco** (nada de cor de placeholder).
- Decisões em aberto e tarefas vão para o **`checklist.md`**. Marque o que for resolvido.
- Ao terminar algo, **commit e push** neste repositório (o ambiente na nuvem é temporário).

## A marca

**Tadu** é real: escritório de **arquitetura comercial e descomplicada** (bares, restaurantes, cafés, varejo). Instagram: taduarq. Comunicação preto e branco, tipografia grotesca, foto como protagonista.

## As duas peças

| | **Editorial** (peça fixa) | **Fundo** (peça livre) |
|---|---|---|
| Visual | foto sangrando, texto branco em caixa alta | fundo branco, fotos como blocos, texto preto |
| Estrutura | 1 template, 3 posições: **Base**, **Topo**, **Meio** | grid modular 4×6, sem template |
| Decisão da IA | escolher a posição | compor livremente, variando entre páginas |
| Regras | `manual/regras.md` (1ª parte) | `manual/regras.md` (seção Fundo) |

Regras-chave já validadas:
- **Legibilidade manda** sobre preferência de posição (Editorial).
- **Base** é o padrão; texto longo prefere **Topo** se o topo tiver contraste; **Meio** só para texto curto e uso raro.
- A **assinatura** só entra quando o briefing pedir.
- No Fundo, páginas vizinhas **não repetem disposição**; disposições novas são permitidas e marcadas como **exploratórias**.
- **Ordem das fotos** = número no nome do arquivo (`01-`, `02-`…). A `01` é a capa.

**Pela Tadu** (3ª peça, animada): título fixo ("CAFÉS PELA TADU"), lista de nomes e foto. A cada passo troca o nome em destaque e a foto. Sai em mp4.

## Estrutura

```
manual/
  tokens.css          tokens das duas peças (valor + sentido)
  componentes.css     componentes do Editorial
  fundo.css           componentes do Fundo
  pela-tadu.css       componentes do Pela Tadu (peça animada)
  regras.md           regras (humano + seção de máquina) das duas peças
  checar.js           checagens do Editorial
  checar-fundo.js     checagens do Fundo
  formatos.html, componentes.html, fundo/   folhas de visualização
briefing/
  briefing.md         perguntas do Editorial
  briefing-fundo.md   perguntas do Fundo
pecas/fixa/           Editorial: template.html, editorial.html, posts de teste, fotos/
pecas/livre/          Fundo: testes e sequências
pecas/pela-tadu/      Pela Tadu: template.html + gerar.js (vira mp4)
checklist.md          decisões em aberto e tarefas
```

## Comandos

```bash
node manual/checar.js <peca.html> --assinatura=sim|nao --meio-recente=sim|nao
node manual/checar-fundo.js <sequencia.html>
node pecas/pela-tadu/gerar.js <peca.html> [saida.mp4] [voltas]
```

Para gerar as bonecas: Playwright (`require('playwright')`), screenshot de cada `.arte` / `.pagina` com `deviceScaleFactor: 1`.

## Mapa de etapas

1. A marca Tadu ✓
2. Manual mínimo ✓ (tokens, componentes, formatos, regras, checagens)
3. Briefing guiado ✓ (Editorial e Fundo)
4. Peça fixa: Editorial ✓
5. Peça livre: Fundo ✓ (base pronta)
6. Comparar as duas ✓ (`comparacao.md`)

Os testes até agora usaram **casos antigos** (Mercado Central). Próximos passos: avaliação do diretor de arte sobre o Fundo, **enquadramento** da foto nas duas peças e teste com **material real e novo**. Ver `checklist.md`.

## Decisões de base da CRU IA

- Peças em **HTML/CSS**, sem gerador de imagem.
- Manual é **um documento só**, para humanos e máquina (seção de máquina no mesmo arquivo).
- Fluxo: regras validadas → briefing guiado → peça → checagens.
- Nada paramétrico por enquanto. Base: sistemas visuais flexíveis + atomic design.

## Hot site (Vercel)

`prototipos/hotsite-cru/` é publicado pela Vercel (Root Directory = essa pasta). Tudo que o site usa fica **dentro dela** (`assets/`); as prévias ficam em `previas/` e não sobem (`.vercelignore`). Peça nova no site: copiar o arquivo para `assets/posts/`, ligar no HTML, commit e push na `main`: a Vercel publica sozinha.
