import { card, tag } from '../../styles/classNames'
import Icon from '../ui/Icon'
import ProjectArt from './ProjectArt'

// Daftar karya dan pencapaian.
export default function Portfolio({ full = false }) {
  return (
    <section aria-labelledby="portfolio-title" className={full ? '' : 'mt-10 lg:mt-11'}>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <p className="mb-1.5 flex items-center gap-2 text-sm font-bold uppercase tracking-[.14em] text-brand">
            <span className="h-px w-5 bg-brand" /> Karya & Pencapaian
          </p>
          <h2
            id="portfolio-title"
            className="font-display text-[clamp(2rem,4vw,2.65rem)] font-extrabold leading-tight tracking-[-.05em]"
          >
            Portofolio Saya
          </h2>
        </div>
        <p className="pb-1 text-sm text-muted sm:text-base">
          Proyek belajar dan pencapaian dalam perjalanan saya.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <article
          className={`${card} relative isolate flex flex-col items-start overflow-hidden p-5 sm:p-6`}
        >
          <ProjectArt />
          <div className="relative flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-xl bg-[#e7f0ff] text-brand">
              <Icon name="book" className="size-6" />
            </span>
            <span className={`${tag} bg-[#edf4ff] text-brand`}>PROYEK EDUKASI</span>
          </div>
          <h3 className="relative mt-4 font-display text-[25px] font-extrabold tracking-[-.035em]">
            Japan Education
          </h3>
          <p className="relative mt-1.5 mb-3 max-w-[362px] text-[15px] leading-6 text-muted">
            Belajar kosakata, kanji, dan tata bahasa JLPT N5–N3 bersama Dheo Sensei, lalu uji
            pemahamanmu lewat kuis.
          </p>
          <a
            href="#belajar"
            className="relative mt-auto inline-flex min-h-11 items-center gap-2 rounded text-sm font-bold text-brand hover:underline"
          >
            Buka Dheo Sensei <Icon name="external" className="size-4" />
          </a>
        </article>
        <article
          className={`${card} relative isolate flex flex-col items-start overflow-hidden p-5 sm:p-6`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-23px] top-[-35px] grid size-40 rotate-[-12deg] place-items-center rounded-full border border-[#eddfc2] bg-[#fff7e6] text-[#eee0c3]"
          >
            <Icon name="award" className="size-24" />
          </div>
          <div className="relative flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-xl bg-[#fff3da] text-[#866011]">
              <Icon name="award" className="size-6" />
            </span>
            <span className={`${tag} bg-[#fff4de] text-[#77520e]`}>PENGHARGAAN</span>
          </div>
          <h3 className="relative mt-4 font-display text-[25px] font-extrabold tracking-[-.035em]">
            Kosen <span lang="ja">工業専門</span>
          </h3>
          <p className="relative mt-1.5 mb-4 text-[15px] leading-6 text-muted">
            Kougyou Senmon · PT DENSO INDONESIA
          </p>
          <div className="relative mt-auto flex flex-wrap gap-2 pb-2 pt-1">
            <span className={`${tag} bg-[#f0f5fc] text-muted`}>2021–2022</span>
            <span className={`${tag} bg-[#f0f5fc] text-muted`}>Batch 14</span>
          </div>
        </article>
      </div>
    </section>
  )
}
