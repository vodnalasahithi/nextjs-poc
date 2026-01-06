
import { ContactForm } from "@/src/components/ContactForm";

export const metadata = {
  title: "Contact Us",
  description: "Reach out to our team",
};

export default function ContactPage() {
  return (
    <main className="px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-3xl font-bold">Get in touch</h1>
        <p className="mb-8 text-gray-600">
          Have a question or feedback? Fill out the form and we’ll get back to you shortly.
        </p>
        <ContactForm />
      </div>
    </main>
  );
}
