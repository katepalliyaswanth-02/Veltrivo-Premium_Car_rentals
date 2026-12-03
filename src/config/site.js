
export const siteConfig = {
  name: "Veltrivo",

  fullName: "Veltrivo Premium Mobility",

  tagline: "Your Journey. Your Signature.",

  email: "contact@example.com",

  whatsappNumber: "",

  currency: "INR",

  primaryColor: "#C9A86A",

  location: "Hyderabad, India"
};

export function getWhatsAppUrl(message) {
  const number = siteConfig.whatsappNumber
    .replace(/\D/g, "");

  if (!number) {
    return null;
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
