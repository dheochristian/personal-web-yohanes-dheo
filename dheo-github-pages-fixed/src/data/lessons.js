// Nama tiap level JLPT beserta soal kuisnya.
// `correct` adalah nomor urut jawaban benar, dihitung mulai dari 0.
export const lessons = {
  N5: {
    level: 'Pemula',
    quiz: [
      {
        text: 'Apa arti 毎日（まいにち）?',
        options: ['Pagi ini', 'Setiap hari', 'Minggu depan'],
        correct: 1,
        reason: '毎日 dibaca まいにち, artinya “setiap hari”.',
      },
      {
        text: 'Kanji mana yang berarti “pohon”?',
        options: ['木', '月', '人'],
        correct: 0,
        reason: '木 dibaca き saat berdiri sendiri dan berarti “pohon”.',
      },
      {
        text: 'Pilih bentuk negatif sopan: 朝ごはんを食べ___。',
        options: ['ます', 'ました', 'ません'],
        correct: 2,
        reason: '食べません adalah bentuk negatif sopan dari 食べます.',
      },
    ],
  },
  N4: {
    level: 'Dasar lanjutan',
    quiz: [
      {
        text: 'Bagaimana meminta izin untuk meminjam buku ini?',
        options: [
          'この本を借りました。',
          'この本を借りたことがあります。',
          'この本を借りてもいいですか。',
        ],
        correct: 2,
        reason: '～てもいいですか dipakai untuk meminta izin.',
      },
      {
        text: 'Apa cara baca 駅前?',
        options: ['えきまえ', 'しごと', 'りょこう'],
        correct: 0,
        reason: '駅（えき）berarti stasiun dan 前（まえ）berarti depan.',
      },
      {
        text: 'Kata mana yang berarti “persiapan”?',
        options: ['予定', '準備', '借りる'],
        correct: 1,
        reason: '準備（じゅんび）berarti persiapan.',
      },
    ],
  },
  N3: {
    level: 'Menengah',
    quiz: [
      {
        text: 'Pola mana yang tepat untuk menyatakan kebiasaan yang sengaja diusahakan?',
        options: ['～ようにしている', '～たばかり', '～てもいいですか'],
        correct: 0,
        reason: '～ようにしている menyatakan upaya yang dilakukan secara rutin.',
      },
      {
        text: 'Apa arti 続ける（つづける）?',
        options: ['Berhenti', 'Melanjutkan', 'Mengonfirmasi'],
        correct: 1,
        reason: '続ける berarti melanjutkan sebuah kegiatan.',
      },
      {
        text: 'Apa cara baca 変更?',
        options: ['けいけん', 'しゅうかん', 'へんこう'],
        correct: 2,
        reason: '変更 dibaca へんこう dan berarti perubahan.',
      },
    ],
  },
}
