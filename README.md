# Futebol.Feira

Reconstrução do portal [futebol.feira.br](https://www.futebol.feira.br/): site estático, sem dependências e sem etapa de build.

## Estrutura

```
index.html                 página única; as guias são rotas por hash
assets/css/style.css       visual (tema claro e escuro automático)
assets/js/app.js           rotas, matérias, busca, menu, login de demonstração e patrocinadores
assets/img/parceiros/      banners dos patrocinadores (gerados pelo script)
assets/img/noticias/       capas das notícias (geradas pelo script)
scripts/baixar-imagens.mjs baixa banners e capas do site original
```

## Guias

Início, Futebol, Notícias, Colunas, Patrocinadores (e a página de cada um), uma página por editoria
(`#categoria-futebol-baiano`, `#categoria-intermunicipal` etc.), Sobre, FAQ, Contato, Termos de Uso e Privacidade,
Farmácias de Plantão, Entrar, Criar conta e Minha conta. Sobre, FAQ, Contato, Termos e Farmácias mostram um resumo
e levam à página oficial para o texto completo.

## Rodar localmente

```bash
npm start        # ou abra o index.html direto no navegador
```

## Banners e capas

```bash
npm run imagens  # precisa de Node 18+ e internet
```

O script salva os arquivos como `assets/img/parceiros/<slug>.<ext>` e `assets/img/noticias/<slug>.<ext>`.
O site usa esses arquivos locais; se não existirem, tenta carregar do site original; se também falhar,
mostra só o texto. Depois de rodar, faça commit das imagens.

## Publicar no GitHub Pages

```bash
git init && git add . && git commit -m "Futebol.Feira"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/futebol-feira.git
git push -u origin main
```

No GitHub: **Settings → Pages → Deploy from a branch → main / (root)**. O endereço sai como
`https://SEU-USUARIO.github.io/futebol-feira/`. Para domínio próprio, use o campo *Custom domain* na mesma tela.

## Observações

- **Login:** é uma demonstração. As contas e a sessão ficam só no navegador de cada pessoa (localStorage).
  Para cadastro real, é preciso um backend.
- **Editorias:** a ligação entre notícias e editorias foi estimada pelo time da notícia. Ajuste o objeto `CM` em `assets/js/app.js`.
- **Notícias:** a lista fica em `assets/js/app.js` (objeto `A`). Cada item tem editoria, título e resumo; o texto completo abre no site original.
- **Direitos:** imagens e textos pertencem ao Futebol.Feira e aos seus autores e parceiros. Use com autorização.
