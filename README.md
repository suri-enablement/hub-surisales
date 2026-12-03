# HUB Suri · Enablement

HUB comercial interno da Suri (Closer, SDR, playbook, proposta, nova precificação da Meta e Treinamentos RD), no padrão visual do **Acervo Suri para RD** — Sora + Bricolage Grotesque, azul `#4A54FF → #000F9B`, verde Shop `#00B914`.

Publicado via GitHub Pages (`.github/workflows/static.yml`), sem build: é HTML estático.

## Estrutura

```
index.html               Login + HUB (cards de materiais e trilha RD)
assets/hub.css           Design system compartilhado (tokens, topnav, botões, cards)
assets/guide.css         Componentes dos guias gamificados (Closer/SDR)
assets/hub.js            Sessão/login, guard das páginas internas, pill do usuário
assets/img/              Logo, favicon e banner
guias/                   Escolha entre Closer e SDR
closer/                  Guia do Closer: processo de vendas em 2 calls (Call 1 e Call 2)
sdr/                     Guia gamificado do SDR com scorecard
playbook/                Playbook comercial
proposta/                Gerador de proposta, impacto da cobrança e ROI
meta/                    Nova precificação da Meta + matriz de objeções
treinamentos-rd/         Treinamentos RD em duas trilhas: Vendas (Closer) e Pré-vendas (SDR)
desempenho/              Painel de Desempenho do Closer (nota da IA · Salesbud)
proxy/                    Proxy da Salesbud (Cloudflare Worker)
tests/                   Testes (node --test) dos módulos com lógica
```

## Como adicionar um treinamento RD

Em `treinamentos-rd/index.html`, inclua um item no array `FILES` com `track` (`vendas` ou `pre`), `id` do arquivo no Drive, `type` (`video | slides | doc | sheet`), `day`, `date`, `title` e `size`. Para um treinamento novo, inclua também um item em `DAYS` com o mesmo `track`. Arquivos fora do Drive (ex.: Zoom) usam `url` e `host`.

Links diretos para cada trilha: `treinamentos-rd/index.html#vendas` e `treinamentos-rd/index.html#pre-vendas`.

## Acesso

O login é validado no navegador e a sessão fica salva por 30 dias. Há duas formas de entrar:

- **Entrar com Google** (Google Identity Services): aceita só contas `@suri.ai`, `@chatbotmaker.io` (domínio principal do workspace da Suri; `@suri.ai` é alias) e `@rdstation.com` com e-mail verificado (lista em `Hub.ALLOWED_DOMAINS`). O cliente OAuth é do Google Cloud da Suri: não precisa de nada no workspace da RD, só que a *Tela de consentimento OAuth* esteja como **Externa** e **Em produção** (com escopos só `openid`/`email`/`profile` não há verificação do Google). Usa apenas o *Client ID* OAuth (`Hub.GOOGLE_CLIENT_ID` em `assets/hub.js`). A chave secreta do cliente **não** é usada e não deve ser commitada. No Google Cloud Console, o domínio do GitHub Pages precisa estar em *Origens JavaScript autorizadas* do cliente OAuth.
- **E-mail + senha do time** (`assets/hub.js`), como alternativa.

A validação é feita no navegador. Serve para evitar acesso casual — não é proteção real, já que o código é público no repositório.

## Painel de Desempenho do Closer (`desempenho/`)

Mostra a evolução da **nota da IA da Salesbud** (`overall_evaluation.score`, 0–10) nas reuniões e ligações do Closer, por semana, mês, trimestre e ano.

Continua sem build: são ES modules nativos com `// @ts-check` e tipos em JSDoc, verificados pelo TypeScript em modo `strict`.

```
desempenho/
  index.html, desempenho.css, app.js   UI (só desenha; nenhum cálculo aqui)
  lib/types.js            Modelo de dados (Closer, Meeting, DashboardData…)
  lib/config.js           Meta, faixas, níveis e fonte de dados
  lib/periods.js          Semana/mês/trimestre/ano, navegação e fatias do gráfico
  lib/metrics.js          calculatePeriodAverages, KPIs, distribuição, sequência, nível
  lib/insights.js         Insights em texto
  lib/dashboard.js        buildDashboard(): junta tudo para um closer + período
  lib/use-closer-metrics.js  "Hook" de estado: loading / refreshing / success / empty / error
  lib/charts.js           Gráficos SVG/HTML sem dependências (tooltip, crosshair, teclado)
  data/mock-provider.js   Dados FICTÍCIOS determinísticos (demonstração)
  data/http-provider.js   Provider real (fala com o proxy)
  data/salesbud-mapper.js /v1/meetings e /v1/calls → modelo do painel
proxy/salesbud-worker.js  Guarda o secret da Salesbud e a lista de closers; valida o login Google
```

**Demonstração:** `desempenho/index.html?g=week|month|quarter|year&d=2026-08-01&closer=ana.rocha@rdstation.com`. Use `&demo=vazio` ou `&demo=erro` para ver os estados vazio e de erro. Atalhos de teclado: `[` e `]` navegam entre períodos; com o gráfico em foco, `←` e `→` percorrem os pontos.

**Testes e tipos** (Node 20+, sem dependências instaladas):

```bash
npm test            # node --test
npm run typecheck   # tsc --strict sobre desempenho/ (baixa o TypeScript via npx)
```

### Como ligar a integração com a Salesbud

1. Na Salesbud TOTVS, crie uma credencial de API com os escopos `meetings.read` e `calls.read` (a empresa precisa ter `API_ACCESS` ativo).
2. Publique `proxy/` como Cloudflare Worker (`npx wrangler deploy` dentro de `proxy/`) e configure as variáveis listadas no topo de `salesbud-worker.js`. A lista de closers (`CLOSERS`) e os gestores (`MANAGERS`) ficam só lá, nunca no repositório.
3. Em `lib/config.js`, troque `DATA_CONFIG.source` para `'http'` e preencha `httpBaseUrl` com a URL do Worker.

Para ver as notas reais, a pessoa entra no Hub com Google (`@rdstation.com`). Closer vê só as próprias reuniões; gestor vê todos da lista.
