import { useRef, useState } from 'react'
import { materialDescription, pageSize, tabInfo } from '../../data/study'
import { card, secondary } from '../../styles/classNames'
import { asset } from '../../utils/asset'
import { catalog, getKanjiGroup, normalizeStudyQuery } from '../../utils/study'
import Icon from '../ui/Icon'
import Pagination from './Pagination'
import StudyCard from './StudyCard'

// Daftar materi dengan pencarian, filter, dan halaman.
export default function StudyCatalog({ level, material }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('semua')
  const [pageIndex, setPageIndex] = useState(0)
  const results = useRef(null)
  const entries = catalog(level, material)
  const matches = entries.filter((entry) => {
    if (material === 'Kanji' && filter !== 'semua') {
      if (getKanjiGroup(entry, level) !== filter) return false
    }
    const haystack = normalizeStudyQuery(
      [entry.title, entry.reading, entry.note, entry.japanese, entry.translation].join(' '),
    )
    return normalizeStudyQuery(query)
      .trim()
      .split(/\s+/)
      .every((term) => haystack.includes(term))
  })
  const pageCount = Math.ceil(matches.length / pageSize)
  const start = pageIndex * pageSize
  const visible = matches.slice(start, start + pageSize)
  function goTo(index) {
    setPageIndex(index)
    results.current?.focus()
  }
  return (
    <>
      <p className="max-w-3xl text-[15px] leading-6 text-muted">{materialDescription[material]}</p>
      <div className={`${card} mt-4 flex flex-wrap items-end gap-3 p-4`}>
        <label className="grid min-w-0 flex-[2_1_240px] gap-1.5 text-sm font-bold">
          Cari {tabInfo[material][0].toLowerCase()}
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPageIndex(0)
            }}
            placeholder={
              material === 'Bunpou'
                ? 'Contoh: alasan, ので, atau bentuk biasa'
                : 'Cari tulisan Jepang, bacaan, atau arti…'
            }
            className="min-h-11 w-full rounded-xl border border-[#becfe4] bg-paper px-3 text-base font-normal placeholder:text-muted"
          />
        </label>
        {material === 'Kanji' && (
          <label className="grid min-w-0 flex-[1_1_175px] gap-1.5 text-sm font-bold">
            Kelompok kanji
            <select
              className="min-h-11 w-full rounded-xl border border-[#becfe4] bg-paper px-3 text-sm font-semibold"
              value={filter}
              onChange={(event) => {
                setFilter(event.target.value)
                setPageIndex(0)
              }}
            >
              <option value="semua">Semua kanji</option>
              <option value="inti">Inti {level}</option>
              {level !== 'N5' && <option value="tinjauan">Tinjauan level sebelumnya</option>}
              {level !== 'N3' && <option value="pengayaan">Pengayaan level lanjutan</option>}
            </select>
          </label>
        )}
      </div>
      <p
        ref={results}
        tabIndex={-1}
        role="status"
        className="mb-3 mt-4 scroll-mt-4 rounded text-sm font-semibold text-muted"
      >
        {matches.length
          ? `Menampilkan ${start + 1}–${start + visible.length} dari ${matches.length} materi`
          : 'Tidak ada materi yang cocok.'}
      </p>
      {visible.length ? (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((entry) => (
            <StudyCard key={entry.title} entry={entry} level={level} />
          ))}
        </div>
      ) : (
        <div className={`${card} p-5`}>
          <p className="text-sm text-muted">Coba gunakan kata kunci lain atau hapus filter.</p>
          <button
            className={`${secondary} mt-3`}
            type="button"
            onClick={() => {
              setQuery('')
              setFilter('semua')
              setPageIndex(0)
            }}
          >
            Reset pencarian
          </button>
        </div>
      )}
      {pageCount > 1 && <Pagination pageIndex={pageIndex} pageCount={pageCount} goTo={goTo} />}
      <a
        href={asset('study-sources.txt')}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-brand hover:underline"
      >
        Sumber dan lisensi materi <Icon name="external" className="size-4" />
      </a>
    </>
  )
}
