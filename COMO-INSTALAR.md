# Simulado offline: como colocar no ar e instalar no celular

Esta pasta é o simulado em versão de app instalável (PWA). Depois de aberto uma vez com internet, ele funciona sem conexão.

## Arquivos

| Arquivo | Para que serve |
| --- | --- |
| `index.html` | O simulado |
| `manifest.webmanifest` | Nome, cores e ícone do app instalado |
| `sw.js` | Guarda o app no aparelho para funcionar offline |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Ícones |

Não envie o `COMO-INSTALAR.md` junto (não atrapalha, mas não é necessário).

## 1. Colocar no ar com o GitHub Pages (grátis)

1. Crie uma conta em https://github.com (se ainda não tiver).
2. Clique em **New repository**. Nome: `simulado`. Marque **Public** e clique em **Create repository**.
   O repositório público só contém o app vazio; suas provas e estatísticas ficam no seu aparelho, não no GitHub.
3. Na página do repositório, clique em **uploading an existing file** (ou **Add file > Upload files**).
4. Arraste os **6 arquivos** desta pasta (não a pasta inteira) e clique em **Commit changes**.
5. Vá em **Settings > Pages**. Em **Source**, escolha **Deploy from a branch**; em **Branch**, escolha `main` e `/ (root)`; clique em **Save**.
6. Espere 1 a 2 minutos e atualize a página. Vai aparecer o endereço do app:
   `https://SEU-USUARIO.github.io/simulado/`

Alternativa: em https://app.netlify.com/drop (com conta Netlify), arraste a pasta inteira e use o endereço que ele gerar.

## 2. Instalar no celular

Abra o endereço no celular **com internet**:

- **Android (Chrome):** menu **⋮ > Instalar app** (ou **Adicionar à tela inicial**).
- **iPhone (Safari):** botão **Compartilhar > Adicionar à Tela de Início**.

O ícone da estrela aparece na tela inicial e abre o simulado em tela cheia.

## 3. Levar suas provas para o app

1. No simulado online (no Claude), na seção de provas, clique em **Gerar explicações** em cada prova, se quiser ouvir explicações sem internet.
2. Clique em **Exportar banco**. Será baixado um arquivo `simulado-banco-AAAA-MM-DD.json`.
3. Envie esse arquivo para o celular (WhatsApp para você mesmo, e-mail, Google Drive).
4. No app instalado, em **Importar banco**, escolha o arquivo e toque em **Importar**.

A importação substitui o banco do aparelho, inclusive as estatísticas. Para juntar o progresso do celular com o do computador, sempre exporte do lugar onde você estudou por último.

## 4. Testar o modo offline

Abra o app uma vez com internet, feche, ative o **modo avião** e abra de novo. Ele deve abrir normalmente, com suas questões.

## O que funciona sem internet

- Treino e prova com cronômetro, riscar opções, sequência de acertos, revisão de erros, estatísticas.
- Explicações já geradas, lidas com a voz do próprio celular (a qualidade da voz depende do aparelho).

Carregar prova nova, gerar questões e criar explicações novas continuam no simulado online.

## Cuidados

- Faça **Exportar banco** de vez em quando no app também, como cópia de segurança: os dados ficam só naquele aparelho e somem se você limpar os dados do navegador ou desinstalar o app.
- O armazenamento do navegador comporta alguns megabytes: muitas provas com explicações cabem, mas não centenas.
- Se você trocar algum arquivo do app no GitHub, abra o `sw.js`, aumente a versão (`simulado-v1` para `simulado-v2`) e envie de novo; assim o celular baixa a versão nova na próxima vez que abrir com internet.
