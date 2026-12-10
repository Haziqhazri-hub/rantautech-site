# Rantau Tech · rantautech.my

Website rasmi Rantau Tech. Statik (HTML + CSS + JS), dihoskan sebagai Cloudflare Worker `flat-glade-15e5` dengan static assets.

- Semua fail website ada dalam `public/`.
- Nombor WhatsApp: tukar `WA_NUMBER` dalam `public/index.html`.
- Setiap push ke `main` akan auto-deploy ke https://rantautech.my (Cloudflare Workers Builds, command `npx wrangler deploy`).
