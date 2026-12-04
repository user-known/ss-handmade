// Fill these in before going live.
// WhatsApp number: country code + number, digits only (e.g. '919876543210').
export const site = {
  name: 'SS Handmade',
  whatsappNumber: '', // TODO: your WhatsApp number
  instagramHandle: 'yourhandle', // TODO: without the @
  email: 'hello@example.com', // TODO: your email
}

/** WhatsApp click-to-chat link, optionally with a pre-filled message. */
export function whatsappLink(message = '') {
  const base = `https://wa.me/${site.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const instagramLink = () => `https://instagram.com/${site.instagramHandle}`
