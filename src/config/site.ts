// IMPORTANT: Set the real WhatsApp number here in international format,
// without a leading + or spaces (for example, 2189XXXXXXXX).
// Until then WhatsApp lets the visitor choose a chat.
export const WHATSAPP_NUMBER = ""; // TODO(Maeen)
export const SITE_URL = "https://die-die-barber-atlas.vercel.app";
export const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
export function pageHead(title: string, description: string, path: string) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: `${SITE_URL}/og.jpg` },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
