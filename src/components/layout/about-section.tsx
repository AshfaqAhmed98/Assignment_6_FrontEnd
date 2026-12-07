import Link from "next/link";
import { ArrowRight, CalendarDays, Compass, PackageCheck } from "lucide-react";

const principles = [
  {
    number: "01",
    title: "Find a better fit",
    description:
      "Explore equipment by category, compare rental rates, and review listing details before you book.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Rent for the work ahead",
    description:
      "Choose daily, weekly, or monthly rates that match the length of your project.",
    icon: CalendarDays,
  },
  {
    number: "03",
    title: "Put good gear to work",
    description:
      "Owners can list equipment and make it discoverable to people who need it.",
    icon: PackageCheck,
  },
];

export function AboutSection() {
  return (
    <section
      aria-labelledby="about-us-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[radial-gradient(ellipse_at_top_left,rgba(117,214,195,0.2),transparent_45%),linear-gradient(135deg,#f7f5f0,#eef7f4_55%,#fff3e8)] px-4 py-20 text-[#122035] transition-colors duration-500 dark:bg-[radial-gradient(ellipse_at_top_left,rgba(117,214,195,0.14),transparent_45%),linear-gradient(135deg,#080f1e,#0f2030_55%,#181725)] dark:text-slate-100 sm:px-6 sm:py-24 lg:px-8"
      id="about-us"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-12 size-[28rem] rounded-full border border-[#087e78]/10 dark:border-[#75d6c3]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-28 size-[19rem] rounded-full border border-[#e96a32]/10 dark:border-[#ffc45b]/10"
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#087e78] dark:text-[#75d6c3]">
              About GearRent
            </p>
            <h2
              className="gearrent-section-heading mt-4"
              id="about-us-title"
            >
              Good work starts with the right gear.
            </h2>
          </div>
          <div className="max-w-3xl">
            <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
              GearRent connects people looking for equipment with owners ready
              to rent it out, so projects can move forward without buying every
              tool.
            </p>
            <p className="mt-5 text-base leading-7 text-slate-500 dark:text-slate-400">
              Browse equipment details and locations, compare rental rates,
              manage bookings, and share feedback after a completed rental.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {principles.map((principle) => (
            <article
              className="rounded-2xl border border-[#08162d]/10 bg-white/80 p-6 shadow-[0_16px_40px_rgba(8,22,45,0.06)] backdrop-blur-sm transition-colors duration-500 dark:border-white/10 dark:bg-[#101d31]/85"
              key={principle.number}
            >
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-[#08162d] text-[#75d6c3]">
                  <principle.icon aria-hidden="true" className="size-5" />
                </span>
                <span className="font-mono text-sm font-bold tracking-widest text-slate-400">
                  {principle.number}
                </span>
              </div>
              <h3 className="mt-8 text-xl font-extrabold text-[#08162d] dark:text-white">
                {principle.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {principle.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link className="gearrent-primary-action group" href="/equipment">
            Find equipment
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
