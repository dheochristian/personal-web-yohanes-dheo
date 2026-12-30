// Akun media sosial dan kontak. Ubah di sini jika ada akun yang berganti.
export const socials = [
  {
    name: 'Instagram',
    value: '@dheochristiannn',
    icon: 'instagram',
    url: 'https://www.instagram.com/dheochristiannn?jplx=a3ZpdDllaHBubzVu&utm_source=qr',
  },
  {
    name: 'WhatsApp',
    value: '0857 2623 7241',
    icon: 'whatsapp',
    url: 'https://wa.me/6285726237241',
  },
  {
    name: 'Facebook',
    value: 'Dheo Christian',
    icon: 'facebook',
    url: 'https://www.facebook.com/share/1JmY6VEtTN/?mibextid=wwXIfr',
  },
  {
    name: 'TikTok',
    value: '@dheochristiannn',
    icon: 'tiktok',
    url: 'https://www.tiktok.com/@dheochrstn',
  },
]

export const emailAddress = 'dheochristian34@gmail.com'

export const whatsapp = socials[1]

export const contactChannels = [
  { title: whatsapp.name, value: whatsapp.value, icon: whatsapp.icon, url: whatsapp.url },
  { title: 'Email', value: emailAddress, icon: 'mail', url: `mailto:${emailAddress}` },
]
