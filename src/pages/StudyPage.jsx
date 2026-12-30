import { useState } from 'react'
import Quiz from '../components/study/Quiz'
import StudyCatalog from '../components/study/StudyCatalog'
import Icon from '../components/ui/Icon'
import Photo from '../components/ui/Photo'
import { grammar } from '../data/grammar'
import { lessons } from '../data/lessons'
import { tabInfo, tabs } from '../data/study'
import { vocabulary } from '../data/vocabulary'
import { tag } from '../styles/classNames'

// Halaman belajar Dheo Sensei.
export default function StudyPage() {
  const [level, setLevel] = useState('N5')
  const [tab, setTab] = useState('Kotoba')
  const counts = {
    Kotoba: vocabulary[level].kotoba.length,
    Kanji: vocabulary[level].kanji.length,
    Bunpou: grammar[level].length,
    Kuis: lessons[level].quiz.length,
  }
  return (
    <>
      <a
        href="#portofolio"
        className="mb-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand hover:underline"
      >
        <Icon name="arrow" className="size-4 rotate-180" /> Kembali ke Portofolio
      </a>
      <section className="grid gap-5 rounded-[28px] border border-line bg-[#e9f2ff] p-5 sm:p-7 lg:grid-cols-[1.2fr_1fr]">
        <div className="self-center py-3 sm:px-3">
          <span className={`${tag} bg-white text-brand`}>
            <Icon name="book" className="size-4" /> JAPAN EDUCATION
          </span>
          <h1 className="mt-3 font-display text-5xl font-extrabold tracking-[-.06em] text-brand sm:text-6xl">
            Dheo Sensei
          </h1>
          <p lang="ja" className="mt-3 font-bold text-brand">
            一緒に日本語を勉強しましょう！
          </p>
          <p className="mt-2 max-w-md text-base leading-7 text-muted">
            Pilih level JLPT, pelajari kosakata, kanji, dan tata bahasa lewat contoh kalimat, lalu
            cek pemahamanmu dengan kuis.
          </p>
        </div>
        <Photo />
      </section>
      <section aria-labelledby="lesson-title" className="mt-7">
        <h2 id="lesson-title" className="font-display text-[27px] font-extrabold tracking-tight">
          Pilih Level JLPT
        </h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-3" role="group" aria-label="Level JLPT">
          {Object.keys(lessons).map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={level === item}
              onClick={() => setLevel(item)}
              className={`flex min-h-14 items-center gap-3 rounded-xl border px-4 text-left transition ${level === item ? 'border-brand bg-brand text-white' : 'border-line bg-white text-brand hover:bg-[#edf4ff]'}`}
            >
              <strong className="font-display text-lg">{item}</strong>
              <span className="text-sm font-semibold">{lessons[item].level}</span>
              {level === item && <Icon name="check" className="ml-auto size-4" />}
            </button>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Jenis materi">
          {tabs.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={tab === item}
              className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-3 text-sm font-bold ${tab === item ? 'border-[#a2c0e7] bg-[#dceaff] text-brand' : 'border-line bg-white text-muted hover:bg-[#edf4ff]'}`}
              onClick={() => setTab(item)}
            >
              <Icon name={tabInfo[item][1]} className="size-4" />
              {item}
              <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-muted">
                {counts[item]}
              </span>
            </button>
          ))}
        </div>
        <h2 className="mb-3 mt-6 font-display text-xl font-extrabold">
          {tabInfo[tab][0]} <span className="text-brand">{level}</span>
        </h2>
        {tab === 'Kuis' ? (
          <Quiz key={level} level={level} />
        ) : (
          <StudyCatalog key={`${level}-${tab}`} level={level} material={tab} />
        )}
      </section>
    </>
  )
}
