import { primary, secondary, tag } from '../../styles/classNames'
import Flower from '../ui/Flower'
import Icon from '../ui/Icon'
import Photo from '../ui/Photo'

// Bagian perkenalan di Beranda.
export default function Hero() {
  return (
    <section
      aria-labelledby="intro"
      className="relative isolate grid gap-6 overflow-hidden rounded-[30px] border border-[#d9e8fa] bg-[#e9f2ff] p-5 sm:p-7 lg:grid-cols-[1.04fr_1fr] lg:gap-8 lg:p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_15%,#f8fbff_0%,transparent_65%),linear-gradient(to_right,#80a7db1c_1px,transparent_1px),linear-gradient(to_bottom,#80a7db1c_1px,transparent_1px)] bg-size-[100%_100%,28px_28px,28px_28px]"
      />
      <div className="relative py-4 sm:px-4 sm:py-7 lg:py-9">
        <Flower className="pointer-events-none absolute right-1 top-4 size-17 text-[#a6c4ea] sm:right-4 sm:size-21" />
        <Flower className="pointer-events-none absolute right-16 top-2 size-8 text-[#a6c4ea] sm:right-24" />
        <span className={`${tag} relative border border-[#d7e6f8] bg-white text-brand`}>
          <span className="size-2 rounded-full bg-[#3378ca]" /> PORTOFOLIO PRIBADI
        </span>
        <h1
          id="intro"
          className="relative mt-5 font-display text-[clamp(2.65rem,5.35vw,4.85rem)] font-extrabold leading-[1.03] tracking-[-.065em]"
        >
          Halo, saya
          <br />
          <span className="text-brand">Dheo Christian.</span>
        </h1>
        <p className="mt-4 text-base font-bold text-ink">
          Technician <span className="px-0.5 text-brand">·</span> Content Creator{' '}
          <span className="px-0.5 text-brand">·</span> Mahasiswa Sastra Jepang
        </p>
        <p className="mt-2 max-w-[440px] text-[15px] leading-6 text-muted">
          Selamat datang! Kenali perjalanan saya dan jelajahi proyek belajar bahasa Jepang bersama
          Dheo Sensei.
        </p>
        <div className="relative mt-6 flex flex-wrap gap-3">
          <a className={primary} href="#portofolio">
            Lihat Portofolio <Icon name="arrow" className="size-4" />
          </a>
          <a className={secondary} href="#profil">
            <Icon name="user" className="size-4" /> Tentang Saya
          </a>
        </div>
      </div>
      <Photo />
    </section>
  )
}
