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
- `/contact` — Split contact hero, validated inquiry form with Supabase/email fallback, copy-email control, and inquiry checklist

The app uses client-side routing. `vercel.json` provides the SPA fallback for direct visits to these routes.

## Accessibility, motion, and contact

The site includes a skip link, semantic landmarks and headings, keyboard-friendly navigation, visible focus states, responsive layouts, reduced-motion support, and play/pause controls for background videos. Cards use subtle pointer-based 3D tilt and entrance effects that are disabled when reduced motion is requested. Decorative media is hidden from assistive technology, while meaningful links and controls have accessible names.

The contact form validates required fields. When Supabase is configured, it stores inquiries in the `contact_submissions` table. Without configuration, or if the database is unavailable, it preserves the visitor’s details and offers the original pre-filled email draft. Visitors using the draft review and send it themselves.

To enable database submissions, apply `supabase/migrations/20261222000000_create_contact_submissions.sql` in a Supabase project, then copy `.env.example` to `.env.local` and add that project’s public URL and publishable key. The migration enables row-level security and allows public inserts without public read, update, or delete access. Never put a service-role or secret key in a Vite environment variable.

The homepage also includes an original, interactive Three.js build-lab showcase with three procedural models. It supports pointer and keyboard rotation and respects reduced-motion preferences.

## Development

```sh
npm install
npm run dev
npm run build
```
