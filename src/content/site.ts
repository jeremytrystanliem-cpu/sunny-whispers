export const site = {
  brand: "Sunny Whispers",
  deck: "Wyspell Cat Deck",
  whatsapp: "https://wa.me/6287717326491",
  phone: "+62 877-1732-6491",
  x: "https://x.com/sunnywhispers8",
  handle: "@sunnywhispers8",
} as const;

export function whatsappLink(message: string) {
  return site.whatsapp + "?text=" + encodeURIComponent(message);
}
