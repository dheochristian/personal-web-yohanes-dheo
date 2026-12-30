import { secondary } from '../../styles/classNames'
import Icon from '../ui/Icon'

// Tombol pindah halaman daftar materi.
export default function Pagination({ pageIndex, pageCount, goTo }) {
  return (
    <nav
      aria-label="Halaman materi"
      className="mt-5 flex flex-wrap items-center justify-center gap-3"
    >
      <button
        className={`${secondary} disabled:cursor-not-allowed disabled:bg-paper disabled:text-muted`}
        disabled={pageIndex === 0}
        type="button"
        onClick={() => goTo(pageIndex - 1)}
      >
        <Icon name="arrow" className="size-4 rotate-180" /> Sebelumnya
      </button>
      <select
        aria-label="Pilih halaman materi"
        className="min-h-12 rounded-xl border border-line bg-white px-3 text-sm font-bold"
        value={pageIndex}
        onChange={(event) => goTo(Number(event.target.value))}
      >
        {Array.from({ length: pageCount }, (_, i) => (
          <option key={i} value={i}>
            Halaman {i + 1} dari {pageCount}
          </option>
        ))}
      </select>
      <button
        className={`${secondary} disabled:cursor-not-allowed disabled:bg-paper disabled:text-muted`}
        disabled={pageIndex >= pageCount - 1}
        type="button"
        onClick={() => goTo(pageIndex + 1)}
      >
        Berikutnya <Icon name="arrow" className="size-4" />
      </button>
    </nav>
  )
}
