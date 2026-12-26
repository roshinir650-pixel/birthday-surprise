# Birthday Scrapbook Surprise

A responsive React + Vite birthday story inspired by the supplied reference video. Includes the complete screen sequence, playful interactions, gift reveals, candle interaction, memory gallery/lightbox, multi-page letter, and a no-code customisation drawer.

## Run locally
1. Install Node.js 18+.
2. Extract the project folder.
3. Open a terminal in this folder and run `npm install`.
4. Run `npm run dev` and open the local URL printed by Vite (usually http://localhost:5173).
5. Select **Customise** to edit the text, add photos, edit captions/dates/descriptions, reorder/delete memories, add letter pages, change colours and upload background audio.
6. Your changes save automatically in this browser using localStorage.

## Create a production build
Run `npm run build`; the deployable site is created in `dist/`. Upload the contents of `dist/` to a static host such as Netlify, Vercel or GitHub Pages.

## Photo and content storage
This starter stores edits and photos locally in the browser. It is ideal for creating and previewing the site on one device. Browser storage has limits, so use compressed photos. If you want the same customised site to open with your saved photos on every device, deploy with a backend such as Supabase or Firebase and add authentication/storage; this project does not pretend localStorage is cloud sync.

## Music
Upload a small audio file in Customise. Browser autoplay restrictions mean music starts only after the visitor taps the Music control.

## Design note
The video is a screen recording of a browser displaying a 16:9 scrapbook-like experience. This recreation follows the observed screen order, palette, gingham frame, paper panel, hand-lettered typography, presents, cake, memory gallery and letter/final pages. The original cartoon artwork is not embedded; the character is an original CSS-drawn placeholder and can be replaced with artwork you have rights to use.
