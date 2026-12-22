# StackCraft Studios

Aakif and Hamza are professional web developers and designers with 5+ years of experience building websites for businesses.

Contact: [stackcraftstudios@gmail.com](mailto:stackcraftstudios@gmail.com)

## Site routes

- `/` — Home with the studio story, portraits, services, process, values, and FAQs
- `/about` — Dedicated About page with the full story and team portraits
- `/work` — Project directions and what to bring to a first conversation
- `/services` — Detailed services, deliverables, and FAQs
- `/approach` — Discovery, design, build, and refinement process
- `/values` — Dedicated studio values page
- `/faq` — Dedicated frequently asked questions page
- `/contact` — Contact form, email contact, copy-email control, and inquiry checklist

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
