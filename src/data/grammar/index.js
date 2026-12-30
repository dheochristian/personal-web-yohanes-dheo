import n5 from './n5'
import n4 from './n4'
import n3 from './n3'

const syllabus = { N5: n5, N4: n4, N3: n3 }

// Ubah teks "a|b|c|d" menjadi objek { pattern, note, japanese, translation }.
export const grammar = Object.fromEntries(
  Object.entries(syllabus).map(([level, text]) => [
    level,
    text.split('\n').map((line) => {
      const [pattern, note, japanese, translation] = line.split('|')
      return { pattern, note, japanese, translation }
    }),
  ]),
)
