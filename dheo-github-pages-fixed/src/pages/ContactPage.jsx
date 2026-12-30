import ContactForm from '../components/contact/ContactForm'
import ContactLinks from '../components/contact/ContactLinks'
import PageBanner from '../components/ui/PageBanner'

export default function ContactPage() {
  return (
    <>
      <PageBanner
        label="KONTAK"
        heading="Hubungi Saya"
        description="Punya pertanyaan, ide kolaborasi, atau ingin berdiskusi tentang belajar bahasa Jepang? Kirim pesan lewat WhatsApp atau email."
        icon="chat"
      />
      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[.85fr_1.15fr]">
        <ContactLinks />
        <ContactForm />
      </div>
    </>
  )
}
