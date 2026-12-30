import { navigation } from '../../data/navigation'
import { wrap } from '../../styles/classNames'
import Icon from '../ui/Icon'
import Brand from './Brand'

// Bagian atas: logo, menu, dan tombol Dheo Sensei.
export default function Header({ page }) {
  return (
    <header className="border-b border-line bg-white">
      <div
        className={`${wrap} flex min-h-[72px] flex-wrap items-center justify-between gap-x-5 gap-y-1 py-2.5`}
      >
        <Brand />
        <nav
          aria-label="Navigasi utama"
          className="order-3 flex w-full flex-wrap items-center gap-0.5 md:order-none md:w-auto md:gap-1"
        >
          {navigation.map((item) => {
            const active =
              page === item.key ||
              (page === 'belajar' && item.key === 'portofolio') ||
              (page.startsWith('blog/') && item.key === 'blog')
            return (
              <a
                key={item.key}
                href={`#${item.key}`}
                aria-current={active ? (page === item.key ? 'page' : 'location') : undefined}
                className={`inline-flex min-h-11 items-center rounded-lg px-[7px] text-sm font-bold transition sm:px-3 lg:px-3.5 ${active ? 'bg-[#e9f2ff] text-brand' : 'text-muted hover:bg-paper hover:text-brand'}`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>
        <a
          href="#belajar"
          aria-current={page === 'belajar' ? 'page' : undefined}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#cddff5] px-2.5 text-sm font-bold text-brand hover:bg-[#e9f2ff] sm:px-3.5"
        >
          <Icon name="book" className="size-4" /> <span>Dheo Sensei</span>
          <Icon name="external" className="hidden size-4 sm:block" />
        </a>
      </div>
    </header>
  )
}
