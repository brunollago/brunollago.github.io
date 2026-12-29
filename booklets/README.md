# Livretos Científicos — cosmIArt / Science Booklets

Esta pasta armazena os livretos ilustrados em PDF do projeto **cosmIArt**, servidos diretamente pelo GitHub Pages (sem depender de links ou permissões do Google Drive).

## Convenção sugerida de nomes

- `01_cascata_cosmica.pdf`
- `02_radio_exilado.pdf`
- `03_a_primeira_luz.pdf`
- `04_a_danca_silenciosa.pdf`
- `05_neutrinos.pdf`

## Como ativar um livreto no site

1. Coloque o arquivo PDF nesta pasta (`booklets/`).
2. Abra `data/cosmiart_tracks.json` e preencha o campo `"bookletUrl"` da faixa correspondente com o caminho relativo (ex.: `"booklets/01_cascata_cosmica.pdf"`).
3. Faça commit e push para o repositório `brunollago.github.io`. O card da faixa e a seção de Livretos serão atualizados automaticamente.
