import { useState } from 'react'
import { asset } from '../../utils/asset'
import Icon from '../ui/Icon'

// Gambar sampul artikel.
export default function BlogCover({ article, large = false }) {
  const [failed, setFailed] = useState(false)
  return (
    <div
      className={`relative isolate overflow-hidden bg-[#e1ecfb] ${large ? 'aspect-[16/9] rounded-[22px] sm:aspect-[2.7]' : 'aspect-[2.15]'}`}
    >
      {failed ? (
        <div className="grid size-full place-content-center text-center text-brand">
          <Icon name="book" className="mx-auto mb-2 size-8" />
          <span className="text-sm font-bold">{article.category}</span>
        </div>
      ) : (
        <img
          src={asset(article.image)}
          alt={article.alt}
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      )}
    </div>
  )
}
