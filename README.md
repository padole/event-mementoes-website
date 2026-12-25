# Events Mementoes website

Single-page site for Events Mementoes (@eventmementoesuk): event décor, planning and hire. React 19 + Vite.

    npm install
    npm run dev      # local preview
    npm run build    # production files in dist/

- `src/data.js`: phone number, services, hire items, photos and the £300 offer (switches off after `offer.ends`)
- `public/media/`: photos taken from the business's Instagram, 360px originals. Replace with full-size originals when available, keeping the file names.
- Enquiries open a pre-filled WhatsApp message. There is no backend and nothing is stored.
