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
O hub é **privado** (acesso por e-mail liberado no Streamlit), e o Streamlit não permite embutir app privado.
Por isso a casca é uma tela inicial: botão "Abrir dashboards", atalhos para cada dashboard e,
em breve, "Meus alertas". Os links abrem o hub, que pede o login normalmente.

## Configuração (em `index.html`, bloco CONFIGURAÇÃO)
- `HUB_URL` = `https://milestones-dashboards.streamlit.app` (sem barra no fim).
- `DASHBOARDS` — lista dos atalhos. **Ao criar um dashboard novo no hub, acrescentar uma linha aqui**
  (`id` igual ao do `projects.toml`).

Link direto para um dashboard: `.../?p=insiders`, `.../?p=bank_intelligence` etc. — abre direto o hub nessa página
(usado pelas notificações).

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
