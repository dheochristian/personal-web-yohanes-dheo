import { socials } from '../../data/contact'
import { wrap } from '../../styles/classNames'
import Icon from '../ui/Icon'
import Brand from './Brand'

// Bagian bawah: logo, tahun, dan media sosial.
export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-white">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3`}>
        <Brand footer />
        <p className="text-sm text-muted">© {new Date().getFullYear()} Dheo Christian</p>
        <div className="flex flex-wrap items-center gap-1">
          {socials.map((social) => (
            <a
              key={social.name}
              className="grid size-11 place-items-center rounded-lg text-brand hover:bg-[#e9f2ff]"
              href={social.url}
              aria-label={social.name}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name={social.icon} className="size-[18px]" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
