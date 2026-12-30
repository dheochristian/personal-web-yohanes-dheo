import Footer from './Footer'
import Header from './Header'

// Kerangka yang sama untuk semua halaman.
export default function Layout({ page, children }) {
  return (
    <>
      <a
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3"
      >
        Lewati ke konten
      </a>
      <Header page={page} />
      {children}
      <Footer />
    </>
  )
}
