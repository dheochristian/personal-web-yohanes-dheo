import { grammar } from '../data/grammar'
import { vocabulary } from '../data/vocabulary'

// Ambil daftar materi dan samakan bentuk datanya agar mudah ditampilkan.
export function catalog(level, material) {
  if (material === 'Bunpou')
    return grammar[level].map(({ pattern, ...entry }) => ({ title: pattern, ...entry }))
  if (material === 'Kotoba')
    return vocabulary[level].kotoba.map(
      ([title, reading, note, japanese, translation, sources]) => ({
        title,
        reading,
        note,
        japanese,
        translation,
        sources: sources ?? undefined,
      }),
    )
  return vocabulary[level].kanji.map(
    ([title, on, kun, note, band, japanese, translation, sources]) => ({
      title,
      note,
      band,
      japanese,
      translation,
      sources,
      reading: [on && `On: ${on}`, kun && `Kun: ${kun}`].filter(Boolean).join(' · '),
    }),
  )
}

// Samakan huruf besar/kecil dan katakana/hiragana supaya pencarian lebih mudah.
export const normalizeStudyQuery = (text) =>
  text
    .normalize('NFKC')
    .toLocaleLowerCase()
    .replace(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60))

// Kanji: apakah termasuk inti level ini, tinjauan, atau pengayaan?
export function getKanjiGroup(entry, level) {
  const band = Number(level.slice(1))
  if (entry.band === band) return 'inti'
  return (entry.band ?? band) > band ? 'tinjauan' : 'pengayaan'
}
