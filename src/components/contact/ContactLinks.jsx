import { contactChannels } from '../../data/contact'
import { card } from '../../styles/classNames'
import Icon from '../ui/Icon'

// Tautan WhatsApp dan email.
export default function ContactLinks() {
  return (
    <section className={`${card} p-5 sm:p-7`} aria-labelledby="contact-direct">
      <h2 id="contact-direct" className="font-display text-2xl font-extrabold tracking-tight">
        Kontak langsung
      </h2>
      <p className="mt-1.5 text-sm leading-6 text-muted">
        Untuk langsung membuka chat atau aplikasi email, pilih salah satu tautan di bawah ini.
      </p>
      <div className="mt-4 grid gap-3">
        {contactChannels.map((channel) => (
          <a
            key={channel.title}
            href={channel.url}
            target={channel.icon === 'whatsapp' ? '_blank' : undefined}
            rel={channel.icon === 'whatsapp' ? 'noopener noreferrer' : undefined}
            className="flex min-h-16 items-center gap-3 rounded-xl border border-line p-3 hover:bg-paper"
          >
            <span
              className={`grid size-10 shrink-0 place-items-center rounded-lg ${channel.icon === 'whatsapp' ? 'bg-[#e2f5ed] text-[#176047]' : 'bg-[#e9f2ff] text-brand'}`}
            >
              <Icon name={channel.icon} />
            </span>
            <span className="min-w-0 grow">
              <span className="block text-sm font-bold">{channel.title}</span>
              <span className="block break-words text-sm text-muted">{channel.value}</span>
            </span>
            <Icon name="external" className="size-4 shrink-0 text-brand" />
          </a>
        ))}
      </div>
    </section>
  )
}
