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

## Publicação

No Vercel, importe o repositório, use `npm run build` e `dist` como diretório de saída. O projeto usa caminhos relativos para permitir hospedagem em subdiretórios, incluindo GitHub Pages.

Antes de publicar, substitua o valor relativo de `og:image` em `index.html` pela URL HTTPS absoluta da imagem no domínio definitivo. Redes sociais podem exigir uma URL absoluta e manter prévias antigas em cache. Verifique a prévia depois da publicação.
