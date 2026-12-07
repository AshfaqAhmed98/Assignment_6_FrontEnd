import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";

const contactEmail = "ashkcm98@gmail.com";
const contactPhone = "+880 1866 206500";
const contactPhoneHref = "+8801866206500";
const contactWhatsAppHref = "https://wa.me/8801866206500";

export function ContactSection() {
  return (
    <section
      aria-labelledby="contact-us-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[radial-gradient(ellipse_at_bottom_right,rgba(233,106,50,0.13),transparent_42%),linear-gradient(145deg,#fff8ef,#eef5f7_55%,#f7f5f0)] px-4 py-20 text-[#122035] transition-colors duration-500 dark:bg-[radial-gradient(ellipse_at_bottom_right,rgba(233,106,50,0.1),transparent_42%),linear-gradient(145deg,#101725,#0d1d2b_55%,#080f1e)] dark:text-slate-100 sm:px-6 sm:py-24 lg:px-8"
      id="contact-us"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-16 size-[25rem] rounded-full bg-[#75d6c3]/15 blur-3xl dark:bg-[#75d6c3]/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 size-[28rem] rounded-full bg-[#ffc45b]/15 blur-3xl dark:bg-[#ffc45b]/[0.06]"
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#087e78] dark:text-[#75d6c3]">
            Contact GearRent
          </p>
          <h2
            className="gearrent-section-heading mt-4"
            id="contact-us-title"
          >
            Tell us what you’re working on.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
            Questions about a booking, listing, or getting started? Send us a
            note and we’ll get it to the GearRent team.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
          <aside className="space-y-5">
            <div className="rounded-3xl bg-[#10243b] p-6 text-white shadow-[0_24px_60px_rgba(8,22,45,0.16)] sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#75d6c3]">
                Reach us directly
              </p>
              <div className="mt-6 grid gap-3">
                <a
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:bg-white/[0.08]"
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}`}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#75d6c3]/15 text-[#a7f3e5]">
                    <Mail aria-hidden="true" className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                      Email
                    </span>
                    <span className="mt-1 block break-all text-sm font-bold">
                      {contactEmail}
                    </span>
                  </span>
                </a>
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#ffc45b]/15 text-[#ffe3a3]">
                    <Phone aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                      Phone / WhatsApp
                    </span>
                    <a
                      className="mt-1 block text-sm font-bold hover:text-[#ffe3a3]"
                      href={`tel:${contactPhoneHref}`}
                    >
                      {contactPhone}
                    </a>
                    <a
                      className="mt-2 inline-flex text-xs font-bold text-[#a7f3e5] hover:text-white"
                      href={contactWhatsAppHref}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Message on WhatsApp
                    </a>
                  </span>
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-[#08162d]/10 bg-white/80 p-6 backdrop-blur-sm transition-colors duration-500 dark:border-white/10 dark:bg-[#101d31]/85 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff1e9] text-[#c94f1c] dark:bg-[#352a22] dark:text-[#ffad8b]">
                  <MapPin aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h3 className="font-extrabold text-[#08162d] dark:text-white">
                    GearRent, Bangladesh
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    Browse equipment and connect with owners wherever you work.
                  </p>
                </div>
              </div>
            </div>
          </aside>

          <div
            className="scroll-mt-24 rounded-3xl border border-[#08162d]/10 bg-white/90 p-6 shadow-[0_24px_70px_rgba(8,22,45,0.08)] backdrop-blur-sm transition-colors duration-500 dark:border-white/10 dark:bg-[#101d31]/90 sm:p-8 lg:p-10"
            id="send-a-message"
          >
            <div className="mb-8 border-b border-slate-200 pb-6 dark:border-white/10">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#087e78] dark:text-[#75d6c3]">
                We’re listening
              </p>
              <h3 className="mt-2 text-3xl font-black tracking-tight text-[#08162d] dark:text-white">
                Send a message
              </h3>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
