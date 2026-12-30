// Hiasan bunga sakura.
export default function Flower({ className }) {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" className={className} fill="none">
      <g stroke="currentColor" strokeWidth="1.25">
        {[0, 72, 144, 216, 288].map((angle) => (
          <path
            key={angle}
            transform={`rotate(${angle} 40 40)`}
            d="M40 40C26 29 26 14 33 9l7 5 7-5c7 5 7 20-7 31Z"
          />
        ))}
        <circle cx="40" cy="40" r="5" />
      </g>
    </svg>
  )
}
