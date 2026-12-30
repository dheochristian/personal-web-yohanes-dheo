import { useRef, useState } from 'react'
import { lessons } from '../../data/lessons'
import { card, primary } from '../../styles/classNames'
import Icon from '../ui/Icon'

// Kuis pilihan ganda.
export default function Quiz({ level }) {
  const quiz = lessons[level].quiz
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState(null)
  const [checked, setChecked] = useState(false)
  const [score, setScore] = useState(0)
  const heading = useRef(null)
  const question = quiz[index]
  return (
    <div className={`${card} p-5 sm:p-7`}>
      <p className="text-sm font-bold text-brand">
        {question ? `SOAL ${index + 1} DARI ${quiz.length}` : 'KUIS SELESAI'}
      </p>
      <h3
        ref={heading}
        tabIndex={-1}
        className="mt-2 font-display text-xl font-extrabold outline-none sm:text-2xl"
      >
        {question?.text ?? `Skor: ${score} / ${quiz.length}`}
      </h3>
      {question ? (
        <>
          <fieldset disabled={checked} className="mt-5 grid gap-2">
            <legend className="sr-only">Pilih jawaban</legend>
            {question.options.map((option, optionIndex) => (
              <label
                key={option}
                className={`flex min-h-12 items-center gap-3 rounded-xl border px-4 py-2 text-sm font-semibold ${checked && optionIndex === question.correct ? 'border-[#77b798] bg-[#e5f7ed] text-[#175e3b]' : checked && choice === optionIndex ? 'border-[#e59b9b] bg-[#fff0f0] text-[#921d2b]' : choice === optionIndex ? 'border-brand bg-[#edf4ff]' : 'border-line'} ${!checked ? 'cursor-pointer hover:bg-paper' : ''}`}
              >
                <input
                  type="radio"
                  className="size-4 accent-brand"
                  name={`quiz-${level}`}
                  checked={choice === optionIndex}
                  onChange={() => setChoice(optionIndex)}
                />
                {option}
              </label>
            ))}
          </fieldset>
          {checked && (
            <p role="status" className="mt-4 rounded-xl bg-paper p-4 text-sm leading-6">
              <strong>{choice === question.correct ? 'Benar! ' : 'Belum tepat. '}</strong>
              {question.reason}
            </p>
          )}
          <div className="mt-5">
            {checked ? (
              <button
                type="button"
                className={primary}
                onClick={() => {
                  setIndex(index + 1)
                  setChoice(null)
                  setChecked(false)
                  heading.current?.focus()
                }}
              >
                {index + 1 === quiz.length ? 'Lihat hasil' : 'Soal berikutnya'}
                <Icon name="arrow" className="size-4" />
              </button>
            ) : (
              <button
                type="button"
                className={`${primary} disabled:cursor-not-allowed disabled:bg-[#4d6382]`}
                disabled={choice === null}
                onClick={() => {
                  if (choice === question.correct) setScore(score + 1)
                  setChecked(true)
                }}
              >
                Periksa jawaban
              </button>
            )}
          </div>
        </>
      ) : (
        <>
          <p className="mt-2 text-muted">
            Kamu menjawab {score} dari {quiz.length} soal dengan benar.
          </p>
          <button
            type="button"
            className={`${primary} mt-5`}
            onClick={() => {
              setIndex(0)
              setScore(0)
              heading.current?.focus()
            }}
          >
            Ulangi kuis
          </button>
        </>
      )}
    </div>
  )
}
