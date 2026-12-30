import { articles } from '../data/articles'
import { navigation } from '../data/navigation'

// Baca alamat setelah tanda # lalu tentukan halaman yang harus tampil.
export function route() {
  const hash = window.location.hash.slice(1)
  return navigation.some((item) => item.key === hash) ||
    hash === 'belajar' ||
    articles.some((article) => `blog/${article.slug}` === hash)
    ? hash
    : 'beranda'
}
