# portfolio.dev

Portfólio pessoal com estética de terminal. React + TypeScript + Vite + Tailwind CSS v4.

## Comandos

```bash
npm run dev       # servidor de desenvolvimento
npm run build     # typecheck + build de produção
npm run preview   # serve o build
npm run lint      # oxlint
```

## Conteúdo

Todo o conteúdo vive em `src/data/portfolio.json`. Nenhum componente contém dados pessoais.

| chave          | o que controla                                              |
| -------------- | ----------------------------------------------------------- |
| `personal`     | nome, cargo, local, e-mail, bloco neofetch, arte ASCII      |
| `social`       | links de `ls links/` e da seção de contato                  |
| `about`        | texto de `cat bio.txt` e as linhas de `cat about.md`        |
| `skills`       | grupos e badges de `ls skills/`                             |
| `projects`     | itens do filesystem, imagens, stack, links e metadados      |
| `experience`   | timeline de `cat experience.log`                            |
| `education`    | formação exibida na seção about                             |
| `certificates` | certificações exibidas na seção about                       |
| `seo`          | title, description, Open Graph, Twitter Card, sitemap       |
| `settings`     | prompt do shell, tema padrão, boot e barra de status        |
| `ui`           | rótulos de interface, comandos exibidos e itens de navegação |

Os tipos correspondentes estão em `src/types/portfolio.ts`.

## Trocar as imagens dos projetos

Substitua os arquivos em `public/projects/` e aponte `projects[].image` para o novo caminho.
Proporção usada na interface: 16/10.

## Imagem de compartilhamento

`public/og.png` é gerada a partir de `design/og.svg`:

```bash
qlmanage -t -s 1200 -o /tmp/og design/og.svg
sips -c 630 1200 /tmp/og/og.svg.png --out public/og.png
```

## Estrutura

```
src/
├── components/          elementos reutilizáveis
│   ├── layout/          header, section, status bar, footer, command palette
│   └── terminal/        prompt, caret, linha de comando, texto digitado
├── sections/            hero, bio, links, skills, about, projects, experience, contact
├── data/                portfolio.json + acessor tipado
├── hooks/               tema, boot, seção ativa, clipboard, media query, relógio
├── lib/                 utilitários
├── types/               tipos do conteúdo
└── styles/              tokens de cor e base do Tailwind
plugins/seo.ts           injeta metadados, robots.txt e sitemap.xml no build
```
