import { useState } from 'react'
import { emailAddress, whatsapp } from '../../data/contact'
import { card, contactField, primary, secondary } from '../../styles/classNames'
import Icon from '../ui/Icon'

// Formulir pesan. Pesan tidak dikirim ke server: hanya membuka WhatsApp atau email.
export default function ContactForm() {
  const [status, setStatus] = useState('')
  function send(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const subject = String(data.get('subject') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    if (!name || !message) {
      setStatus(!name ? 'Masukkan nama terlebih dahulu.' : 'Tulis pesan sebelum melanjutkan.')
      event.currentTarget.querySelector(!name ? '#contact-name' : '#contact-message')?.focus()
      return
    }
    const submitter = event.nativeEvent.submitter
    if (submitter?.getAttribute('value') === 'email') {
      const body = `Halo Dheo,\r\n\r\n${message.replace(/\r?\n/g, '\r\n')}\r\n\r\nSalam,\r\n${name}`
      setStatus(
        'Jika aplikasi email tidak terbuka, salin pesan dan kirim ke alamat email di samping formulir.',
      )
      window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject || 'Pesan dari website Dheo Christian')}&body=${encodeURIComponent(body)}`
    } else {
      const body = `Halo Dheo,\n\n${subject ? `Topik: ${subject}\n\n` : ''}${message}\n\nSalam,\n${name}`
      setStatus(
        'Pesan disiapkan untuk WhatsApp. Jika tab tidak terbuka, gunakan tautan WhatsApp di halaman ini.',
      )
      window.open(
        `${whatsapp.url}?text=${encodeURIComponent(body)}`,
        '_blank',
        'noopener,noreferrer',
      )
    }
  }

  return (
    <section className={`${card} p-5 sm:p-7`} aria-labelledby="contact-compose">
      <h2 id="contact-compose" className="font-display text-2xl font-extrabold tracking-tight">
        Tulis pesan
      </h2>
      <p id="contact-help" className="mt-1.5 text-sm leading-6 text-muted">
        Pesan akan terisi di aplikasi pilihanmu. Periksa lalu tekan <strong>Kirim</strong> di
        aplikasi tersebut.
      </p>
      <form onSubmit={send} aria-describedby="contact-help" className="mt-5 grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label htmlFor="contact-name" className="grid gap-1.5 text-sm font-bold">
            Nama
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              maxLength={80}
              placeholder="Nama kamu"
              className={contactField}
            />
          </label>
          <label htmlFor="contact-subject" className="grid gap-1.5 text-sm font-bold">
            Topik (opsional)
            <input
              id="contact-subject"
              name="subject"
              maxLength={100}
              placeholder="Contoh: Kolaborasi"
              className={contactField}
            />
          </label>
        </div>
        <label htmlFor="contact-message" className="grid gap-1.5 text-sm font-bold">
          Pesan
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            maxLength={1200}
            placeholder="Tuliskan pesanmu di sini..."
            className={`${contactField} resize-y`}
          />
        </label>
        <div className="flex flex-wrap gap-2">
          <button type="submit" value="whatsapp" className={primary}>
            <Icon name="whatsapp" className="size-[18px]" /> Buka WhatsApp
          </button>
          <button type="submit" value="email" className={secondary}>
            <Icon name="mail" className="size-[18px]" /> Buka Email
          </button>
        </div>
        <p
          role="status"
          className={status ? 'rounded-lg bg-paper p-3 text-sm leading-6 text-muted' : 'sr-only'}
        >
          {status}
        </p>
      </form>
    </section>
  )
}
