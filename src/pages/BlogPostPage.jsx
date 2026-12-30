import BlogCover from '../components/blog/BlogCover'
import Icon from '../components/ui/Icon'
import { articles } from '../data/articles'
import { card, tag } from '../styles/classNames'
import { readMinutes } from '../utils/readMinutes'

// Isi satu artikel.
export default function BlogPostPage({ article }) {
  const other = articles.find((item) => item.slug !== article.slug)
  return (
    <div className="mx-auto max-w-[920px]">
      <a
        href="#blog"
        className="mb-3 inline-flex min-h-11 items-center gap-2 rounded text-sm font-bold text-brand hover:underline"
      >
        <Icon name="arrow" className="size-4 rotate-180" /> Kembali ke Blog
      </a>
      <article className={`${card} p-5 sm:p-8`}>
        <div className="mx-auto max-w-[730px]">
          <span className={`${tag} bg-[#edf4ff] text-brand`}>{article.category}</span>
          <h1 className="my-3 font-display text-3xl font-extrabold leading-tight tracking-[-.045em] sm:text-5xl">
            {article.title}
          </h1>
          <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
            <span className="font-bold text-ink">Yohanes Dheo Christian Verita</span>
            <span className="inline-flex items-center gap-1.5">
              <Icon name="clock" className="size-4" />
              {readMinutes(article)} menit baca
            </span>
          </div>
        </div>
        <BlogCover key={article.slug} article={article} large />
        <div className="mx-auto mt-6 grid max-w-[730px] gap-4 sm:mt-8">
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base leading-[1.8] text-ink sm:text-[17px]">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
      {other && (
        <a
          href={`#blog/${other.slug}`}
          className={`${card} mt-4 flex items-center justify-between gap-3 p-5 hover:border-[#9fbce1]`}
        >
          <span>
            <span className="block text-sm font-bold text-brand">Baca juga</span>
            <span className="mt-1 block font-display font-extrabold">{other.title}</span>
          </span>
          <Icon name="arrow" className="shrink-0 text-brand" />
        </a>
      )}
    </div>
  )
}
