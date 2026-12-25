# StackCraft Studios

Aakif and Hamza are professional web developers and designers with 5+ years of experience building websites for businesses.

Contact: [stackcraftstudios@gmail.com](mailto:stackcraftstudios@gmail.com)

## Site routes

- `/` — Home with a video hero, editorial studio story, capability list, horizontal process strip, values, and FAQs
- `/about` — Dedicated editorial About page with the refreshed studio story, principles, and team portraits
- `/work` — Bold project index with capabilities and a first-conversation checklist
- `/services` — Split service index, detailed deliverables, and a light FAQ panel
- `/approach` — Light process hero, timeline, and working-standard checklist
- `/values` — Manifesto-style values page with a dedicated accessibility panel
- `/faq` — Numbered FAQ directory with a direct-contact card
- `/contact` — Split contact hero, guided one-question-at-a-time project questionnaire with Formspree email delivery, copy-email control, and inquiry checklist

The app uses client-side routing. `vercel.json` provides the SPA fallback for direct visits to these routes.

## Accessibility, motion, and contact

The site includes a skip link, semantic landmarks and headings, keyboard-friendly navigation, visible focus states, responsive layouts, reduced-motion support, and play/pause controls for background videos. Cards use subtle pointer-based 3D tilt and entrance effects that are disabled when reduced motion is requested. Decorative media is hidden from assistive technology, while meaningful links and controls have accessible names.

The project questionnaire opens from the homepage and other project CTAs, and is also available inline on `/contact`. Every question requires an answer, with choices provided where appropriate. It preserves answers when visitors go back, and sends the complete inquiry to Formspree after the final question. If delivery fails, the answers remain on screen and a pre-filled email draft is offered as a fallback.

The Formspree endpoint is `https://formspree.io/f/mrpkrpad` (`FORMSPREE_ENDPOINT` in `src/constants.ts`). Make sure that form’s destination is `stackcraftstudios@gmail.com` and complete any one-time activation requested by Formspree. The form endpoint is public and does not require a secret key in the Vite app.

The homepage also includes an original, interactive Three.js build-lab showcase with three procedural models. It supports pointer and keyboard rotation and respects reduced-motion preferences.

## Development

```sh
npm install
npm run dev
npm run build
```
