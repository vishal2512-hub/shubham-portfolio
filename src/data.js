// All text, links and photos live here. Edit this file to change the site.
// To use real photos: drop them in /public/photos and change the `src` values below.

const photo = (file) => `${import.meta.env.BASE_URL}photos/${file}`

export const site = {
  name: 'Shubham Jadhav',
  year: 2026,
}

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

// Photos of Shubham himself. Shown in the hero (floating cards) and in the scrolling photo strip.
export const ownerPhotos = [
  { src: photo('shubham-hero.webp'), alt: 'Shubham Jadhav smiling with arms crossed' },
  { src: photo('shubham-studio.webp'), alt: 'Shubham in the studio with camera and softbox' },
  { src: photo('shubham-fence.webp'), alt: 'Shubham looking aside, leaning on a wooden fence' },
  { src: photo('shubham-kurta.webp'), alt: 'Shubham in a blue kurta on a village road' },
  { src: photo('shubham-mirror-1.webp'), alt: 'Shubham taking a mirror selfie' },
  { src: photo('shubham-palms.webp'), alt: 'Shubham standing under palm trees' },
  { src: photo('shubham-mirror-2.webp'), alt: 'Shubham in a striped sweater by an arched mirror' },
]

export const hero = {
  title: 'Shubham Jadhav',
  tagline: 'Capturing moments that feel like you',
  primaryButton: { label: 'View my work', href: '#work' },
  secondaryButton: { label: 'Book a shoot', href: '#contact' },
  eyebrow: 'Photographer',
  portrait: photo('shubham-hero.webp'),
  portraitAlt: 'Shubham Jadhav smiling with arms crossed',
  // Small cards floating around the portrait (indexes into ownerPhotos)
  floatingPhotos: [1, 2, 3],
}

// Section under the hero: 3D carousel of the work (uses the photos list below)
export const showcase = {
  eyebrow: 'Showreel',
  title: 'Moments I have captured',
  hint: 'Drag to explore',
}

export const galleryFilters = ['All', 'Wedding', 'Portrait', 'Street', 'Events']

// category must match one of the filters above (except "All")
export const photos = [
  { id: 1, title: 'The veil', category: 'Wedding', src: photo('wedding-bride-veil.jpg') },
  { id: 2, title: 'Canal evening', category: 'Street', src: photo('street-canal.jpg') },
  { id: 3, title: 'Coastal light', category: 'Street', src: photo('street-coast.jpg') },
  { id: 4, title: 'Rainy walk', category: 'Street', src: photo('street-walk.jpg') },
  { id: 5, title: 'Black and white', category: 'Portrait', src: photo('portrait-bw.jpg') },
  { id: 6, title: 'Pure joy', category: 'Portrait', src: photo('portrait-smile.jpg') },
  { id: 7, title: 'Held close', category: 'Wedding', src: photo('wedding-sepia-embrace.jpg') },
  { id: 8, title: 'Garden laughter', category: 'Wedding', src: photo('wedding-garden-hug.jpg') },
]

export const about = {
  eyebrow: 'About',
  title: 'Natural light, honest moments',
  image: photo('shubham-avatar.webp'),
  imageAlt: 'Shubham Jadhav',
  text: "I'm Shubham Jadhav, a photographer who loves natural light and honest moments. From weddings to street corners, I photograph people as they are.",
}

export const services = {
  eyebrow: 'Services',
  title: 'What I shoot',
  items: [
    { title: 'Wedding', description: 'Full-day coverage and album', price: '₹35,000' },
    { title: 'Portrait', description: '90 minutes, 20 edited photos', price: '₹4,000' },
    { title: 'Events', description: 'Birthdays and functions', price: '₹8,000' },
  ],
}

export const process = {
  eyebrow: 'Process',
  title: 'How it works',
  steps: [
    { title: 'Enquire', description: 'Tell me about your day or idea.' },
    { title: 'Plan', description: 'We agree on time, place and style.' },
    { title: 'Shoot', description: 'Relax. I capture it naturally.' },
    { title: 'Deliver', description: 'Edited photos, ready to keep.' },
  ],
}

export const contact = {
  eyebrow: 'Contact',
  title: 'Book a shoot',
  // Every enquiry from the form opens WhatsApp with this number and a ready message.
  // Format: country code + number, digits only (+91 90825 64576 -> 919082564576).
  whatsappNumber: '919082564576',
  whatsappDisplay: '+91 90825 64576',
  email: 'hello@example.com', // placeholder: only used in the footer Email link
  shootTypes: ['Wedding', 'Portrait', 'Street', 'Events', 'Other'],
}

export const footerLinks = [
  { label: 'Instagram', href: 'https://instagram.com/your-handle' },
  { label: 'WhatsApp', href: 'https://wa.me/919082564576' },
  { label: 'Email', href: 'mailto:hello@example.com' },
]

// Words in the scrolling band under the hero
export const marqueeWords = ['Weddings', 'Portraits', 'Street', 'Events', 'Natural light', 'Honest moments']
