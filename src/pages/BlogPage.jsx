import BlogCover from '../components/blog/BlogCover'
import Icon from '../components/ui/Icon'
import PageBanner from '../components/ui/PageBanner'
import { articles } from '../data/articles'
import { card, tag } from '../styles/classNames'
import { readMinutes } from '../utils/readMinutes'

// Daftar artikel.
export default function BlogPage() {
  return (
    <>
      <PageBanner
        label="BLOG PRIBADI"
        heading="Catatan Perjalanan"
        description="Cerita tentang memulai karier, kembali belajar, dan menyiapkan langkah berikutnya."
        icon="book"
      />
      <section aria-labelledby="blog-list-title" className="mt-7">
        <h2
          id="blog-list-title"
          className="mb-4 font-display text-2xl font-extrabold tracking-tight"
        >
          Artikel
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {articles.map((article) => (
            <article key={article.slug} className={`${card} flex flex-col overflow-hidden`}>
              <BlogCover article={article} />
              <div className="flex grow flex-col items-start px-5 pb-4 pt-5 sm:px-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`${tag} bg-[#edf4ff] text-brand`}>{article.category}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                    <Icon name="clock" className="size-4" /> {readMinutes(article)} menit baca
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-extrabold leading-snug tracking-[-.025em] sm:text-2xl">
                  {article.title}
                </h3>
                <p className="mb-3 mt-2 text-[15px] leading-6 text-muted">{article.excerpt}</p>
                <a
                  className="mt-auto inline-flex min-h-11 items-center gap-2 rounded text-sm font-bold text-brand hover:underline"
                  href={`#blog/${article.slug}`}
                  aria-label={`Baca artikel: ${article.title}`}
                >
                  Baca artikel <Icon name="arrow" className="size-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
