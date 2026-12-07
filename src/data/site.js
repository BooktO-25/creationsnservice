// ===== Business settings — edit these =====
export const BUSINESS = 'G Creations & Service';
export const WA_NUMBER = '919966790770'; // WhatsApp: country code + number, no + or spaces
export const PHONE = '+91 99667 90770';
export const EMAIL = 'hello@gcreations.in'; // placeholder
export const ADDRESS = 'Studio address, City, Andhra Pradesh'; // placeholder
export const LINKEDIN = 'https://www.linkedin.com/in/gcreationsandservice-interior-company-1438a7452/';
export const YOUTUBE = 'https://youtube.com/@gcreationsandservice';

export const waURL = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
export const HELLO = `Hello ${BUSINESS}! I'd like to know more about your interior design services.`;

// Free-to-use Pexels photos (pexels.com/license)
export const px = (id, w, h) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;
