// Company details. Fill these in with the real values; empty fields are hidden or shown as "To be updated".
export const company = {
  name: 'Hyderabad Crop Science Pvt. Ltd.',
  short: 'Hyderabad Crop Science',
  tagline: 'Cultivating Progress. Empowering Agriculture.',
  address: '', // e.g. 'Plot No., Area, Hyderabad, Telangana'
  phone: '',
  email: '',
  hours: '',
  mapEmbedUrl: '', // paste a Google Maps embed URL here
  socials: [], // e.g. [{ label: 'LinkedIn', url: 'https://...' }]
};
export const hasContact = Boolean(company.address || company.phone || company.email);
