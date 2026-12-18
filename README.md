# Mantralokam — മന്ത്രലോകം

A static, Malayalam-first Hindu spiritual text library.

## Technology
- React + TypeScript + Vite
- All mantra content stored locally in `src/data/mantras.ts`
- No database, backend, Supabase, visitor accounts, or server-side CMS
- Search, bookmarks, and reading history run in the browser
- Responsive layout and print-friendly reader

## Run on Windows
```powershell
npm.cmd install
npm.cmd run dev
```
Open the local URL printed by Vite.

Build:
```powershell
npm.cmd run build
npm.cmd run preview
```

## Editing the content
Open `src/data/mantras.ts`. Add a new object to the `mantras` array using this structure:

```ts
{
  id: "unique-id",
  title: "മന്ത്രത്തിന്റെ പേര്",
  deity: "ദേവത",
  category: "വിഭാഗം",
  intro: "ചുരുക്ക വിവരണം",
  text: ["ആദ്യ വരി", "രണ്ടാം വരി"],
  meaning: "മലയാളത്തിലുള്ള അർത്ഥം (ഐച്ഛികം)",
  sourceNote: "ഗ്രന്ഥം / പതിപ്പ് / അധ്യായം / പേജ് വിവരങ്ങൾ",
  status: "പരിശോധന ആവശ്യമാണ്"
}
```

Use a unique `id`. Keep the original verse order and line breaks. Do not mark a text as verified merely because it is widely circulated. Record the exact edition and page/verse reference when known.

## Content integrity
This starter library contains a selection of commonly circulated prayers and mantra texts. It is **not an exhaustive corpus** and is not a substitute for a critical edition, Vedic recitation instruction, or guidance from a qualified acharya. Several entries are deliberately marked for further source verification. Before public release, check every transcription, diacritic/phonetic choice, verse order, source, and translation against the edition you intend to follow. Different sampradayas and editions can preserve different readings.

No audio, voice, recordings, or text-to-speech are included.

## Deployment
The project builds to `dist/` and can be hosted as a static site on GitHub Pages, Netlify, or Cloudflare Pages. No environment variables are required.
