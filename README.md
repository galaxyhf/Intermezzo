# Trio Intermezzo

Landing page do Trio Intermezzo, construída com React, Vite, TypeScript, Tailwind CSS v4, Motion, React Hook Form e ícones Phosphor.

## Desenvolvimento

Requer Node.js 20.19+ ou 22.12+.

```bash
npm install
npm run dev
```

Para validar a compilação: `npm run build`. Para visualizar a versão compilada: `npm run preview`.

O formulário abre o WhatsApp com uma mensagem preenchida; não existe servidor ou envio automático. O número e os textos estão em `src/App.tsx`. O PDF e as fotografias estão em `public/`.

## Publicação

O projeto está pronto para ser versionado no GitHub. Em serviços como Vercel, importe o repositório e use `npm run build`, com `dist` como diretório de saída. Para GitHub Pages, publique o conteúdo de `dist` com uma automação de sua preferência; os caminhos de assets são relativos para permitir hospedagem em subdiretórios.
