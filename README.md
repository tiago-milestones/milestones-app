# Milestones App (casca do hub para celular)

Página pequena, hospedada no GitHub Pages, que faz o hub `Milestones_Dashboards`
virar um "app" no celular: ícone da Milestones na tela inicial, abre em tela cheia,
sem barra do navegador. O conteúdo continua vindo ao vivo do Streamlit Cloud.

## Arquivos
| Arquivo | Para quê |
|---|---|
| `index.html` | A casca: tela de abertura navy + o hub em tela cheia. **Só a parte CONFIGURAÇÃO precisa ser editada.** |
| `manifest.webmanifest` | Nome "Milestones", ícone e cores do app (Android/Chrome). |
| `sw.js` | Service worker: deixa o app instalável; base dos futuros alertas (push). |
| `icons/` | Ícones gerados do símbolo cobre do logo, em fundo navy. |

## Como funciona
O hub fica **público** no Streamlit Cloud (só assim ele pode ser embutido), protegido pelo
**login próprio do hub** (`ms_gate.py`, usuários e senhas nos Secrets `MS_USERS`).
Esta casca mostra o hub em tela cheia, sem barra do navegador, com o ícone da Milestones.

No iPhone, o "lembrar de mim" do hub costuma não funcionar dentro da casca (o Safari bloqueia
cookies de um site embutido em outro), então a senha pode ser pedida ao reabrir o app.

## Configuração (em `index.html`, bloco CONFIGURAÇÃO)
- `HUB_URL` = `https://milestones-dashboards.streamlit.app` (sem barra no fim).

Link direto para um dashboard: `.../?p=insiders`, `.../?p=bank_intelligence` etc. (o `id` do `projects.toml`).

## Publicar (uma vez)
1. GitHub Desktop → File → Add local repository → escolher esta pasta → "create a repository".
   Nome: `milestones-app`. Publish repository **desmarcando "Keep this code private"**
   (GitHub Pages grátis só funciona em repo público; aqui só há a casca, nenhum dado).
2. No github.com, repo `milestones-app` → Settings → Pages →
   Source: "Deploy from a branch", Branch: `main`, pasta `/ (root)` → Save.
3. Em ~1 min o app fica em `https://tiago-milestones.github.io/milestones-app/`.

## Instalar no celular
- **iPhone:** abrir o link no Safari → Compartilhar → "Adicionar à Tela de Início".
- **Android:** abrir no Chrome → menu ⋮ → "Instalar app" (ou "Adicionar à tela inicial").

## Mudanças depois
Editar os arquivos → Commit → Push no GitHub Desktop. O Pages atualiza sozinho.
Ao mudar `sw.js`, trocar a versão em `CACHE` (`milestones-shell-v2`...).
