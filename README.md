# brunollago.github.io

Site pessoal e acadêmico bilíngue (**PT | EN**) de **Prof. Bruno L. Lago** (UFCIRJ — Campus Petrópolis, antigo CEFET/RJ), com integração dinâmica ao projeto musical e de divulgação científica **cosmIArt**.

- **Endereço em produção:** `https://brunollago.github.io/`
- **Páginas:**
  - `/` — Página inicial (perfil acadêmico, destaque cosmIArt e resumo das disciplinas 2026/02)
  - `/disciplinas/` — Bibliografia básica/complementar e cronogramas (Google Sheets)
  - `/cosmiart/` — Banner cósmico, players (Spotify, YouTube PT/EN e Bandcamp inline), cards das faixas e livretos em PDF
  - `/links/` — Ferramentas de ensino/simulação e links institucionais

## Estrutura principal

```text
.
├── index.html                  # Home
├── disciplinas/index.html      # Disciplinas 2026/02
├── cosmiart/index.html         # Página do cosmIArt
├── links/index.html            # Links Úteis
├── 404.html                    # Página de erro
├── css/styles.css              # Tema Claro Editorial unificado
├── js/
│   ├── site.js                 # Toggle global PT/EN, modo claro/escuro (localStorage) e menu mobile
│   ├── cosmiart.js             # Carrega data/cosmiart_tracks.json dinamicamente
│   └── courses.js              # Carrega data/courses.json dinamicamente
├── data/
│   ├── cosmiart_tracks.json    # Links das plataformas, faixas PT/EN e livretos
│   └── courses.json            # Dados, bibliografias e IDs das planilhas das disciplinas
├── assets/
│   ├── img/                    # Foto de perfil, logos da UFCIRJ e favicon
│   └── cosmiart/               # Banner widescreen e emblema circular do cosmIArt
└── booklets/                   # Futuros livretos científicos em PDF
```

## Como manter o site

### 1. Adicionar uma nova música no cosmIArt (ex.: `05 - Neutrinos`)
Edite `data/cosmiart_tracks.json` e adicione um novo objeto ao array `tracks`:
- `num`: `"05"`
- `accent`: cor hexadecimal de destaque do card (ex.: `"#0ea5e9"`)
- `cover`: URL da capa
- `title`, `tag`, `desc`, `quote`, `youtube`, `spotify`, `bandcampTrackId`: objetos com chaves `"pt"` e `"en"`
- `bandcampUrl` e `bandcampAlbumId`
- `bookletUrl`: `""` (ou o caminho relativo para o PDF em `booklets/`)

### 2. Atualizar os links do Spotify da Faixa 04
Quando *A Dança Silenciosa / The Silent Waltz* for publicada no Spotify, substitua `spotify.pt` e `spotify.en` da faixa `"04"` em `data/cosmiart_tracks.json` pelos links diretos das faixas.

### 3. Publicar um livreto científico em PDF
1. Salve o PDF em `booklets/` (ex.: `booklets/01_cascata_cosmica.pdf`).
2. Preencha `"bookletUrl": "booklets/01_cascata_cosmica.pdf"` na faixa correspondente em `data/cosmiart_tracks.json`.
3. O botão **Ler livreto** / **Read booklet** e o card na seção **Livretos Científicos & Letras** aparecerão automaticamente.

### 4. Atualizar disciplinas, bibliografias ou cronogramas
Edite `data/courses.json`. Para cada disciplina:
- Altere `semester`, `shortDesc`, `bibliography.basic`, `bibliography.complementary` ou `sheetId`.
- O cronograma é carregado dinamicamente via Google Sheets (`/htmlembed`) apenas quando o visitante abre a aba **Cronograma**.

## Pré-visualização local

Como os arquivos JS carregam JSON via `fetch()`, abra o site usando um servidor HTTP local (não via `file://`):

```bash
python -m http.server 8765
```

Depois acesse `http://localhost:8765/`.

## Publicação no GitHub Pages

```bash
git add .
git commit -m "Build bilingual personal site and cosmIArt page"
git push origin main
```

No GitHub, confirme em **Settings → Pages** que a origem está configurada para a branch `main` (pasta `/ (root)`). O arquivo `.nojekyll` já está incluído para servir o site estático diretamente.
