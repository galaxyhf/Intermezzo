# Trio Intermezzo

Landing page com React, Vite, TypeScript, Tailwind CSS v4, Motion, React Hook Form e ícones Phosphor.

## Desenvolvimento

Use Node.js 22.22.2 ou superior na linha 22, 24.15.0 ou superior na linha 24, ou versão 26 ou superior.

```bash
npm ci
npm run dev
npm run lint
npm test
npm run build
```

O formulário prepara uma mensagem no WhatsApp; a pessoa confirma o envio no aplicativo. O telefone e as opções de eventos estão em `src/lib/site.ts`, e a mensagem é montada em `src/lib/quote.ts`. O PDF e as imagens estão em `public/`.

## Animações

O Lenis suaviza a rolagem com mouse, teclado e links internos. O toque usa a rolagem nativa. Títulos, parágrafos e nomes dos integrantes entram e saem conforme a posição na tela. Com movimento reduzido, a página usa rolagem nativa e textos estáticos.

O registro do React Bits está configurado em `components.json`. A abertura adapta SpotlightCard, ShinyText e Magnet com Motion e CSS. Os títulos e a foto da cerimônia usam animações de rolagem inspiradas em FadeContent e AnimatedContent, com exibição estática quando o navegador não oferece suporte. Os efeitos respeitam a preferência por movimento reduzido.

## Publicação

No Vercel, importe o repositório, use `npm run build` e `dist` como diretório de saída. O projeto usa caminhos relativos para permitir hospedagem em subdiretórios, incluindo GitHub Pages.

O domínio canônico e a imagem de compartilhamento estão configurados em `index.html` para `https://triointermezzo.vercel.app/`. Redes sociais podem manter prévias antigas em cache; verifique a prévia depois da publicação.
