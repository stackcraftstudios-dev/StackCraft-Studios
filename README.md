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
- `/contact` — Split contact hero, validated email-draft form, copy-email control, and inquiry checklist

The app uses client-side routing. `vercel.json` provides the SPA fallback for direct visits to these routes.

## Accessibility, motion, and contact

The site includes a skip link, semantic landmarks and headings, keyboard-friendly navigation, visible focus states, responsive layouts, reduced-motion support, and play/pause controls for background videos. Cards use subtle pointer-based 3D tilt and entrance effects that are disabled when reduced motion is requested. Decorative media is hidden from assistive technology, while meaningful links and controls have accessible names.

The contact form validates required fields and opens a pre-filled email draft in the visitor’s email app. It does not claim to send a message automatically; visitors review and send the draft themselves.

## Development

```sh
npm install
npm run dev
npm run build
```
