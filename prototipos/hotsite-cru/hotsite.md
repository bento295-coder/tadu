# Hot site · Estúdio CRU

Site simples onde o Estúdio CRU mostra ao cliente o **planejamento** dos posts e os **relatórios** do Instagram. Primeiro cliente: **Tadu**.

Ideia de uso: o pedido é feito no chat com o Claude, ele produz a peça, coloca no site e dá push, e a Vercel publica sozinha.

---

## Status

| Parte | Estado |
|---|---|
| Capa que sai ao rolar | ✓ pronta (web e mobile) |
| Interior (PLANEJAMENTO / RELATÓRIOS) | ✓ pronto, textos em lorem ipsum |
| Página Planejamento | ✓ pronta (web e mobile) |
| Página Relatórios | a fazer (há referência, ver abaixo) |
| Publicação na Vercel | ✓ no ar: projeto `tadu-hotsite-cru` (conta bento24) |

---

## Estrutura

```
prototipos/hotsite-cru/
  index.html          capa + interior
  planejamento.html   miniaturas dos posts + legenda
  assets/posts/       tudo que o site mostra (cópias das peças)
  previas/            prints web e mobile (não sobem para a Vercel)
  .vercelignore       ignora previas/
  hotsite.md          este documento
```

A pasta é **independente**: nada aponta para fora dela (`../../pecas/...`). Assim a Vercel publica só essa pasta, e não o repositório inteiro.

---

## Página 1: capa e interior (`index.html`)

**Referência:** pradaindex.com, com uma tela de entrada que sai para cima e revela o site.

**Capa**
- Tela cheia, fundo `#1B1B1B`, fixa por cima do interior.
- Sai para cima (`translateY(-100%)`, 900 ms, `cubic-bezier(.7,0,.2,1)`) com: clique, rolar para baixo, arrastar para cima no celular (mais de 40 px) ou as teclas ↓, espaço, PageDown e Enter.
- Volta quando o interior está no topo e se rola ou arrasta para cima.

**Interior**
- Cabeçalho, duas seções lado a lado (**PLANEJAMENTO** e **RELATÓRIOS**) com texto e botão preto "Entrar", e rodapé com endereço, contato, site e marca.
- O "Entrar" de Planejamento abre `planejamento.html`. O de Relatórios ainda não leva a lugar nenhum (`#`).

**Marca do Estúdio CRU:** "estudio cru" em braille, desenhado por JS como SVG de pontos. A função `marca(escala)` gera a marca, e o alfabeto está em `BRAILLE`.

**Tokens**

| Token | Web | Mobile (< 700 px) |
|---|---|---|
| `--margem` | 44px | 20px |
| `--tipo-mini` | 13px | 9px |
| `--tipo-capa` | 72px | 38px |
| `--tipo-secao` | 46px | 24px |
| `--tipo-corpo` | 26px | 15px |

Cores: `--preto:#1B1B1B`, `--branco:#FFFFFF`. Fonte: Helvetica Neue, ou Helvetica/Arial como alternativa.

**No mobile:** a marca fica no topo (escala 1.3), há menu hambúrguer e as seções ficam empilhadas. O copyright e a marca do rodapé ficam escondidos.

---

## Página 2: Planejamento (`planejamento.html`)

**Referência:** miniaturas dos posts à direita, legenda à esquerda, um grupo por post ou carrossel.

- Cabeçalho em 3 colunas: "Estudio CRU © 2026" (volta para a capa), "Feed [Instagram]" e "Tadu".
- Cada **grupo** tem a legenda à esquerda ("LEGENDA" + texto, com 300 px de largura) e as miniaturas à direita, alinhadas pela base.
- As miniaturas usam proporção 4:5, 225 px de largura e 15 px de espaço entre elas, na ordem do carrossel da esquerda para a direita, encostadas à direita.
- Aceita imagem (`<img>`) ou vídeo (`<video autoplay muted loop playsinline>`).

**Grupos atuais**
1. **Villa Mandí:** Editorial + 2 Fundo, com a legenda real.
2. **Testes Mercado Central:** Editorial + Fundo, com "Legenda a definir".
3. **Pela Tadu:** vídeos de Bares e de Cafés, com "Legenda a definir".

**Tokens**

| Token | Web | Mobile (< 700 px) |
|---|---|---|
| `--margem` | 44px | 20px |
| `--tipo-mini` | 16px | 11px |
| `--tipo-legenda` | 16px | 13px |
| `--miniatura` | 225px | 3 colunas iguais |
| `--espaco` | 15px | 6px |
| `--entre-grupos` | 220px | 72px |

**No mobile:** o cabeçalho esconde o item do meio, as miniaturas ficam em cima (3 por linha) e a legenda fica embaixo.

### Como colocar um post novo
1. Copie a peça (PNG 1080×1350 ou mp4) para `assets/posts/`.
2. Em `planejamento.html`, duplique um `<section class="grupo">`, troque os `src` e o texto da legenda.
3. Commit e push na `main`. A Vercel publica.

---

## Página 3: Relatórios (a fazer)

**Referência enviada** (modelo "Gávea Arquitetura · O retrato dos últimos 60 dias"):
- Visão geral: seguidores, crescimento, follows/unfollows, visualizações, viewers únicos e visitas ao perfil.
- Prints dos resumos mensais do Instagram.
- Aquisição: quais conteúdos trouxeram seguidores, com uma barra de proporção.
- Um bloco por destaque: foto, novos seguidores, viewers, curtidas e compartilhamentos.
- Prioridades para o próximo ciclo: 4 itens numerados.

### Dá para puxar os dados do Instagram sozinho?
Os **números** dá, pela **Instagram Graph API** (Meta): seguidores, follows e unfollows, alcance, visualizações, visitas ao perfil e, por post, views, curtidas, salvamentos, compartilhamentos e seguidores vindos do post.

**Não sai da API:** os resumos do app ("You crushed it in June"), que continuam como print, e a **leitura** dos dados (títulos, interpretação e prioridades), que é trabalho humano ou do Claude.

**Para conectar:**
- A conta precisa ser Profissional (Empresa ou Criador) e estar ligada a uma Página do Facebook.
- É preciso um app no painel de desenvolvedores da Meta, mais um token de acesso, feitos por quem administra a conta.
- No ambiente do Claude, é preciso liberar o acesso à Meta e salvar o token como credencial. Hoje não há conector do Instagram.
- A API costuma limitar cada consulta de métricas da conta a cerca de 30 dias, então 60 dias = 2 consultas.

**Caminhos**
1. **Manual:** mandar os prints ou a exportação do Instagram no chat, e o Claude monta a página.
2. **Automático nos números:** um script puxa os dados e a página lê direto deles. Só a análise é escrita à mão.

---

## Publicação na Vercel

**Configurar (uma vez só):**
1. Em vercel.com, entrar com a conta do GitHub.
2. **Add New → Project** e escolher o repositório **tadu**. Se ele não aparecer, autorizar a Vercel a ver esse repositório no GitHub.
3. **Root Directory:** `prototipos/hotsite-cru`.
4. **Framework Preset:** Other, sem comando de build.
5. **Deploy.**

**Depois:** cada push na `main` publica sozinho em cerca de 1 minuto.

**Atenção:** o link da Vercel é **público**. As peças e as fotos de clientes ficam visíveis para quem tiver o endereço (o repositório continua privado). Para fechar o link: Settings → Deployment Protection, onde a senha provavelmente depende de plano pago.

---

## Prévias

Ficam em `previas/`: `web-` (1440 px de largura) e `mob-` (390 px), uma por estado: `1-capa`, `2-saindo`, `3-interior`, `4-planejamento`. São geradas com Playwright, `deviceScaleFactor: 1`.

---

## Pendências

- [x] Ligar o projeto na Vercel (projeto `tadu-hotsite-cru`; link provável: https://tadu-hotsite-cru.vercel.app, confirmar).
- [ ] Página Relatórios.
- [ ] Ligar o "Entrar" de Relatórios.
- [ ] Trocar o lorem ipsum do interior pelos textos reais.
- [ ] Legendas dos grupos 2 e 3 do Planejamento.
- [ ] Nome do projeto na capa (hoje "Nome do projeto").
- [ ] Decidir sobre proteção do link (fotos de clientes).
- [ ] Decidir se os dados do Relatório vêm por print ou pela API do Instagram.
