# Directless — Business OS Showcase

An interactive showcase that lets prospects experience **Directless Business OS** before buying. Client selects a scenario → walks through the flow live → sees how the request appears in the CRM view.

This repo is the **public demo** — the marketing showcase only. It contains no client data, no CRM backend, and no lead information.

## What this is

A static, no-build-step showcase built with vanilla HTML5, CSS3, and ES Modules. It runs on any static file server.

Includes three demo cases:

- **Beauty Booking** — appointment booking flow for salons.
- **Tattoo Consultation** — structured consultation requests for tattoo studios.
- **Bar Reservation** — table reservation for bars and pubs.

## Tech stack

- Vanilla HTML5 + CSS3 + ES Modules (no build step required)
- Tailwind CSS for styling
- Localized pricing and content (i18n)
- Interactive AI chatbot widget

## Local development

```powershell
cd website
python -m http.server 8085
# Open: http://localhost:8085/index.html
```

Or use any static file server. No build tools needed.

## What's intentionally not here

The Directless CRM (Tauri desktop app + Python server) and its lead data are **not** part of this repo. They stay private and local. This showcase is the front door only.

## License

Personal project. All rights reserved.
