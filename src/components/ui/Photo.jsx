import { useState } from 'react'
import { asset } from '../../utils/asset'
import Icon from './Icon'

// Foto Gunung Fuji (dipakai di Beranda dan halaman belajar).
export default function Photo() {
  const [failed, setFailed] = useState(false)
  return (
    <figure className="relative isolate min-h-[250px] overflow-hidden rounded-[22px] bg-[#c4d9f1] lg:min-h-0">
      {failed ? (
        <div className="absolute inset-0 grid place-content-center text-center text-brand">
          <span className="font-display text-6xl font-bold" lang="ja">
            富士山
          </span>
          <span>Gunung Fuji, Jepang</span>
        </div>
      ) : (
        <img
          src={asset('japan.png')}
          alt="Gunung Fuji dan Pagoda Chureito di antara bunga sakura"
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover object-[center_51%]"
        />
      )}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111d37]/80 to-transparent" />
      <figcaption className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-[#18283d]/90 px-3 py-2 text-sm font-semibold text-white sm:bottom-5 sm:left-5">
        <Icon name="pin" className="size-4" /> Fujiyoshida, Jepang
      </figcaption>
      <span
        lang="ja"
        className="absolute right-4 top-4 rounded-lg bg-white px-3 py-2 text-sm font-bold text-brand sm:right-5 sm:top-5"
      >
        日本
      </span>
    </figure>
  )
}
