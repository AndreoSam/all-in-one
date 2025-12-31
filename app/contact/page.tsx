import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-center">Contact Us</h1>
          <p className="text-muted-foreground text-center mb-12">
            {"Have questions or feedback? We'd love to hear from you!"}
          </p>
          <ContactForm />
        </div>
      </main>
      <Footer />
    </div>
  )
}
