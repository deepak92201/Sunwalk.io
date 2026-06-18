import { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Sunwalk Global",
  description:
    "Get in touch with Sunwalk Global for a free quote on sourcing, supplier connections, or general inquiries about our import consulting services.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Talk About Your Business"
        description="Fill out the form below and we'll get back to you with a free quote — usually within one business day."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-xl px-5">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
