import Hero from "@/components/sections/contact/Hero";
import ContactForm from "@/components/sections/contact/ContactForm";
import EndSection from "@/components/sections/contact/EndSection";

export default function ContactPage() {
  return (
    <main className="w-full overflow-x-hidden">
      <Hero />
      <ContactForm />
      <EndSection />
    </main>
  );
}