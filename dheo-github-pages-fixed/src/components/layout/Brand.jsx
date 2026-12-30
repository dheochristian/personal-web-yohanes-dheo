import { asset } from '../../utils/asset'

// Logo foto dan nama.
export default function Brand({ footer = false }) {
  return (
    <a
      href="#beranda"
      aria-label="Dheo Christian, Beranda"
      className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg"
    >
      <img
        src={asset('profile-photo.jpeg')}
        alt=""
        className={`rounded-[12px] object-cover ${footer ? 'size-9' : 'size-10'}`}
      />
      <span className="font-display text-[15px] font-extrabold tracking-[-.025em] sm:text-[17px]">
        Dheo Christian<span className="text-brand">.</span>
      </span>
    </a>
  )
}