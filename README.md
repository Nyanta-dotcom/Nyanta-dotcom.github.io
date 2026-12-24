# nyanta-dotcom.github.io

Portfolio of Nguyễn Tuấn Hưng: https://nyanta-dotcom.github.io

## Edit the content

| What | Where |
|---|---|
| Name, tagline, email, links | `src/data/config.ts` |
| About, focus, keyboard skills, education and honors | `src/data/constants.ts` |
| Projects | `src/data/projects.tsx` |
| Screenshots | `public/assets/projects/` |

A new skill needs two icons with the same name: a white one in `public/assets/keyboard/logos/` and a coloured one in `public/assets/skills/`.

## Run

Node 24 and pnpm.

```sh
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # static site in out/
```

Every push to `main` is published to GitHub Pages by `.github/workflows/deploy.yml`.

## Credits

Built from [3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio) by Naresh Khatri (MIT, see `LICENSE`).
