import { useEffect, useRef, useState } from 'react'
import Layout from './components/layout/Layout'
import { articles } from './data/articles'
import { navigation } from './data/navigation'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import PortfolioPage from './pages/PortfolioPage'
import ProfilePage from './pages/ProfilePage'
import StudyPage from './pages/StudyPage'
import { wrap } from './styles/classNames'
import { route } from './utils/router'

export default function App() {
  const [page, setPage] = useState(route)
  const main = useRef(null)
  const article = articles.find((item) => `blog/${item.slug}` === page)

  // Ganti halaman setiap kali alamat #... berubah.
  useEffect(() => {
    function update() {
      setPage(route())
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  // Ganti judul tab browser.
  useEffect(() => {
    document.title =
      page === 'belajar'
        ? 'Dheo Sensei — Japan Education'
        : `${article?.title ?? navigation.find((item) => item.key === page)?.label ?? 'Beranda'} — Dheo Christian`
  }, [page, article])

  // Pilih isi halaman sesuai alamat.
  function renderPage() {
    if (page === 'profil') return <ProfilePage />
    if (page === 'portofolio') return <PortfolioPage />
    if (page === 'belajar') return <StudyPage />
    if (page === 'blog') return <BlogPage />
    if (page === 'kontak') return <ContactPage />
    if (article) return <BlogPostPage article={article} />
    return <HomePage />
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Layout page={page}>
        <main
          ref={main}
          tabIndex={-1}
          id="main-content"
          className={`${wrap} pb-9 pt-6 outline-none sm:pb-12 sm:pt-8`}
        >
          {renderPage()}
        </main>
      </Layout>
    </div>
  )
}
