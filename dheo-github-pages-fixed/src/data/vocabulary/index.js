// Kosakata (kotoba) dan kanji tiap level, disimpan dalam file JSON.
//
// Urutan isi satu baris kotoba:
//   [kata, cara baca, arti, contoh kalimat, terjemahan, sumber]
// Urutan isi satu baris kanji:
//   [kanji, onyomi, kunyomi, arti, level (5/4/3), contoh kalimat, terjemahan, sumber]
// "sumber" berisi nomor kalimat di Tatoeba [Jepang, Inggris], atau null.
import n5 from './n5.json'
import n4 from './n4.json'
import n3 from './n3.json'

export const vocabulary = { N5: n5, N4: n4, N3: n3 }
