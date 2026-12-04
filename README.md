# Roberto Ciancio, sito personale

Sito personale e CV online, costruito con React, TypeScript e Vite.

La scena 3D di sfondo (`src/scene/networkScene.ts`, Three.js) è una rete di nodi che cambia forma con lo scroll e si inclina con il mouse. Le sezioni si inclinano in 3D con Motion (`src/components/Scroll3D.tsx`), mentre anime.js anima il caricamento (`src/loader.ts`) e il nome nell'hero. La build prerenderizza la pagina (`scripts/prerender.mjs`), quindi il testo è leggibile anche senza JavaScript.

## Sviluppo locale

```bash
npm install
npm run dev
```

## Build di produzione

```bash
npm run build
npm run preview
```

## Pubblicazione su GitHub Pages

Questo repository deve chiamarsi esattamente `Roberto2ciancio.github.io` perché GitHub lo riconosca come sito personale (root, senza sotto-percorso).

1. Crea su GitHub un nuovo repository pubblico con nome `Roberto2ciancio.github.io`, **senza** inizializzarlo con README/licenza/gitignore.
2. Dalla cartella del progetto:
   ```bash
   git remote add origin https://github.com/Roberto2ciancio/Roberto2ciancio.github.io.git
   git branch -M main
   git push -u origin main
   ```
3. Su GitHub: **Settings → Pages → Build and deployment → Source** scegli **GitHub Actions** (il workflow in `.github/workflows/deploy.yml` è già pronto: ad ogni push su `main` builda e pubblica automaticamente).
4. Dopo qualche minuto il sito sarà live su `https://roberto2ciancio.github.io/`.

Da lì puoi copiare il link e aggiungerlo al tuo profilo LinkedIn (sezione "Informazioni di contatto" → sito web, o nella sezione "In primo piano").

