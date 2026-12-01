# Agro Reis · site

Site institucional da Agro Reis (Lely Center Goiânia e distribuidor autorizado Kersia), com catálogo Lely e Kersia e calculadora de protocolo de higiene de ordenha que envia o resultado pelo WhatsApp.

Site estático: HTML, CSS e JavaScript puros, sem build. Para ver, abra `index.html` ou publique a pasta em qualquer hospedagem estática (GitHub Pages, Netlify, Vercel).

## Onde editar

- `assets/app.js`, no topo:
  - `WHATSAPP`: número que recebe as mensagens do site (só dígitos, com 55 e DDD).
  - `LELY` e `KERSIA`: produtos exibidos.
  - `CALC`: doses de referência da calculadora (ml por vaca por ordenha, água por lavagem, concentração). Revisar com o técnico Kersia.
- `assets/style.css`: cores e tipografia (variáveis em `:root`).
- `assets/logos/`: logos da Agro Reis, Lely e Kersia.

## Pendências antes de publicar

- Confirmar o número de WhatsApp.
- Validar as doses da calculadora (só a do PREFOAM +, 1,5 ml, vem do fabricante).
- Baixar as fotos da Lely para `assets/` (hoje carregam direto do site da Lely).
