import { card, tag } from '../../styles/classNames'
import { getKanjiGroup } from '../../utils/study'

// Satu kartu materi (kosakata, kanji, atau tata bahasa).
export default function StudyCard({ entry, level }) {
  const band = Number(level.slice(1))
  const groupLabels = {
    inti: `Inti ${level}`,
    tinjauan: `Tinjauan N${entry.band}`,
    pengayaan: `Pengayaan N${entry.band}`,
  }
  const group = groupLabels[getKanjiGroup(entry, level)]

  return (
    <article className={`${card} flex min-w-0 flex-col p-5`}>
      {entry.band && (
        <p
          className={`${tag} mb-2 self-start ${entry.band === band ? 'bg-[#e4efff] text-brand' : 'bg-[#f0f5fc] text-muted'}`}
        >
          {group}
        </p>
      )}
      <h3 lang="ja" className="break-words font-display text-2xl font-extrabold text-brand">
        {entry.title}
      </h3>
      {entry.reading && <p className="mt-2 break-words text-sm font-bold">{entry.reading}</p>}
      <p
        lang={entry.sources ? 'en' : 'id'}
        className="mb-3 mt-1 break-words text-sm leading-6 text-muted"
      >
        {entry.note}
      </p>
      <div className="mt-auto rounded-xl bg-paper p-3">
        <p className="text-sm font-bold text-muted">Contoh kalimat</p>
        <p lang="ja" className="mt-1 break-words text-base font-bold leading-7">
          {entry.japanese}
        </p>
        <p
          lang={entry.sources ? 'en' : 'id'}
          className="mt-1 break-words text-sm leading-6 text-muted"
        >
          {entry.translation}
        </p>
      </div>
      {entry.sources && (
        <div
          className="mt-1 flex flex-wrap gap-1 text-sm text-muted"
          aria-label="Sumber contoh Tatoeba"
        >
          <a
            href={`https://tatoeba.org/en/sentences/show/${entry.sources[0]}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded px-1.5 hover:underline"
          >
            Sumber Jepang
          </a>
          <a
            href={`https://tatoeba.org/en/sentences/show/${entry.sources[1]}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded px-1.5 hover:underline"
          >
            Sumber Inggris
          </a>
        </div>
      )}
    </article>
  )
}
