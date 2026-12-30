import { tag } from '../../styles/classNames'
import Flower from './Flower'
import Icon from './Icon'

// Kotak judul di bagian atas halaman Blog dan Kontak.
export default function PageBanner({ label, heading, description, icon }) {
  return (
    <section className="relative isolate overflow-hidden rounded-[28px] border border-line bg-[#e9f2ff] p-6 sm:p-9 lg:px-11">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80a7db20_1px,transparent_1px),linear-gradient(to_bottom,#80a7db20_1px,transparent_1px)] bg-size-[28px_28px] [mask-image:linear-gradient(to_left,black,transparent_75%)]"
      />
      <Flower className="pointer-events-none absolute -right-8 -top-12 -z-10 size-52 text-[#b5ceee] sm:right-5 sm:size-64" />
      <p className={`${tag} bg-white text-brand`}>
        <Icon name={icon} className="size-4" />
        {label}
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-.055em] sm:text-6xl">
        {heading}
      </h1>
      <p className="mt-3 max-w-[540px] text-base leading-7 text-muted">{description}</p>
    </section>
  )
}
