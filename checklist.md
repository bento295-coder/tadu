# Tadu · checklist de demandas não resolvidas

## Decisões em aberto

- [ ] **Máximo de linhas por versão.** Proposta: Base e Topo até 4, Meio até 2. Se passar, a IA pede texto mais curto (não diminui a fonte).
- [x] **Fonte oficial da Tadu.** Saans Medium (manual/fontes/), entrelinha 120%.
- [ ] **Espaço entre células do grid.** Hoje: 30px (provisório).
- [x] **Fundo (peça livre, antes chamada Arte):** composição livre por princípios, sem tabela fixa de layouts. Ver `manual/regras.md`.
- [ ] **Critério de conteúdo na escolha da posição** (ex.: alguma série sempre na Base). Fica para depois.

- [ ] **Enquadramento da foto.** Regras de corte: mover a foto para o lado, ampliar, preservar rostos e o assunto principal, limite de ampliação (qualidade), foto horizontal no story. Hoje a foto é só centralizada, sem controle.

## Tarefas pendentes

- [x] Fechar os 6 templates do Editorial (Base, Topo, Meio × feed, story).
- [x] Escrever a regra de escolha entre Base, Topo e Meio.
- [ ] Montar o `regras.md` (parte humana + seção de máquina). *Iniciado: regra de escolha já está lá.*
- [x] Definir as checagens automáticas (contraste, área segura, máximo de linhas).
- [x] Checagem: frequência do Meio (máx. 1 a cada 9 posts). Depende do histórico de posts.
- [x] Checagem: assinatura só quando o briefing pedir. Depende do briefing.
- [x] Montar o briefing mínimo (perguntas antes de produzir).
- [ ] Testar com material real e novo da Tadu. *Até agora: só casos antigos (Mercado Central) como teste.*
- [ ] Enquadramento: adicionar ao template o ponto focal e o zoom da foto, e escrever as regras de corte no `regras.md`.
- [x] Checagens automáticas do Fundo (`manual/checar-fundo.js`).
- [ ] Definir o limite de ocupação do Fundo (hoje 85%, provisório).
- [ ] Testar disposições novas do Fundo (ainda não testadas) quando fizer sentido.
- [x] Briefing do Fundo (`briefing/briefing-fundo.md`).
- [x] Fundo, a peça livre (etapa 5): primeira produção com briefing completo. *Base pronta: tokens, componentes, formatos, regras, checagens e briefing.*
- [x] Comparar Editorial e Fundo (etapa 6). Ver `comparacao.md`.
- [ ] Avaliação do diretor de arte: sequência do Fundo e páginas exploratórias (1 e 3).

## Pela Tadu (peça animada)
- [x] Template v0 (feed) + gerador de mp4, teste com Cafés pela Tadu
- [ ] Foto do KIO (no teste está como bloco cinza)
- [x] Versão story (título e lista nas faixas protegidas, foto 4:5)
- [x] Ritmo: 60bpm, 1 batida (1s) por nome, corte seco, 4 voltas
- [ ] Regras e checagens

## Registros estéticos (ideia do Bento, 10/12)
Dar **nome semântico** a conjuntos de regras estéticas, com templates separados por registro. Ex.:
- **Conservador:** formato mais normal (o Editorial e o Fundo de hoje).
- **Arrojado:** proposta mais maluca. Primeiro teste em `pecas/teste-drive/arrojado.html` (fotos 03 e 06), com 3 licenças: foto sangra em até 2 lados, tipo gigante (330px) que pode ser cortado pela borda, texto girado 90°.
- [ ] Decidir os nomes e quantos registros existem.
- [ ] Escrever as regras de cada registro no `regras.md` + tokens próprios (`--arrojado-*`).
- [ ] O briefing pergunta o registro? Ou a IA escolhe?

## Fluxo Drive → peça (teste 10/12)
- [x] Ler fotos da pasta **Tadu** do Google Drive pelo conector: funciona, a foto chega como arquivo.
- [ ] Levar as peças para o Doop: o upload foi bloqueado pelo modo automático (fotos de cliente indo para serviço externo). Precisa de autorização do Bento.
- [ ] Foto 01 no Editorial: Topo legível a olho, mas a checagem dá 2,4:1. Falso positivo de fundo colorido? Revisar a checagem.
