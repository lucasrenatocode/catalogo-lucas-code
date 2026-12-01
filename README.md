# lyber — Agendamentos inteligentes

Site de apresentação da lyber com catálogo. React + TypeScript + Vite + CSS Modules. Sem banco de dados, sem painel e sem servidor: tudo é editado em arquivos do projeto.

## Rodar

```bash
npm install
npm run dev
```

## O que editar

| Arquivo | Para quê |
| --- | --- |
| `src/data/site.ts` | WhatsApp (formato `5511999999999`) e Instagram (sem `@`). Vazio = o botão não aparece |
| `src/data/catalog.ts` | Itens do catálogo (nome, descrição, preço, imagem). A ordem da lista é a ordem no site |
| `src/assets/catalog/` | Fotos do catálogo; use o nome do arquivo no campo `image` do item |
| `src/styles/tokens.css` | Cores e tipografia |
| `public/og.jpg` e `index.html` | Imagem e textos de compartilhamento / SEO |

Sem itens no catálogo, a seção mostra "Catálogo em breve". Item sem `price` mostra "Sob consulta".

## Publicar (Vercel)

Importe o repositório; o Vercel detecta o Vite. Opcional: defina `VITE_SITE_URL` (ex.: `https://seudominio.com`) para as imagens de compartilhamento usarem o endereço completo.

```bash
npm test         # testes (vitest)
npm run build    # typecheck + build
```
