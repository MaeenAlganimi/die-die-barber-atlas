# DIE DIE storefront

A bilingual Arabic and English storefront for DIE DIE barber supplies, built with TanStack Start. Orders and quote requests are sent through WhatsApp.

Run `bun install` and `bun run dev` locally. Run `bun run build`, `bun run test`, and `bunx tsc --noEmit` to verify changes.

Set `WHATSAPP_NUMBER` and `SITE_URL` in `src/config/site.ts`. The WhatsApp number must use international format without a plus sign or spaces. Until it is set, visitors choose a chat in WhatsApp.
