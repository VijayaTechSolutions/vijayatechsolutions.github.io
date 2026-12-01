// Edit these once the real details are ready. Everything on the page reads from here.
export const CONTACT = {
  company: "Vijaya Tech Solutions",
  email: "vijayatechsolutionz@gmail.com", // placeholder
  phoneDisplay: "+91 78069 80095", // placeholder, shown on the page
  whatsapp: "917806980095", // placeholder, digits only with country code (no + or spaces)
};

export const waLink = (text) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
