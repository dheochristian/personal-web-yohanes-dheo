// Alamat file yang ada di folder public/ (gambar, teks, dll).
export function asset(fileName) {
  return `${import.meta.env.BASE_URL}${fileName}`
}
