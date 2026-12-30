// Perkiraan lama membaca artikel (175 kata per menit).
export function readMinutes(article) {
  return Math.max(1, Math.ceil(article.paragraphs.join(' ').split(/\s+/).length / 175))
}
