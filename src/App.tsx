import { useState } from "react";
import heroImage from "./assets/rgm-hero.jpg";
import rgmLogo from "./assets/rgm-logo.png";

const serviceGroups = [
  {
    name: "Tune-Ups & Inspections",
    services: [
      {
        name: "Safety inspection",
        description: "Inspection and torque specification check",
        price: "$60",
      },
      {
        name: "Standard tune-up",
        description:
          "Adjust drivetrain and brakes, true wheels, clean and torque specification check",
        price: "$150",
      },
    ],
  },
  {
    name: "Bike Fit Service",
    services: [
      {
        name: "Ride Position",
        description: "Newly built or current bicycle",
        price: "$80",
      },
      {
        name: "Contact Point",
        description: "Saddle, handlebar, cleats, each",
        price: "$30",
      },
    ],
  },
  {
    name: "Installations",
    services: [
      { name: "Accessory installation", description: "—", price: "$30" },
      { name: "Bottom bracket installation", description: "—", price: "$60" },
      { name: "Brake cable installation", description: "Each", price: "$30" },
      { name: "Brake pad installation", description: "Rim or hydraulic, each", price: "$30" },
      { name: "Cassette installation", description: "—", price: "$30" },
      { name: "Chain installation", description: "—", price: "$30" },
      { name: "Crankset installation", description: "—", price: "$60" },
      {
        name: "Derailleur installation",
        description: "Cable or electronic, each",
        price: "$60",
      },
      { name: "Dropper post installation", description: "—", price: "$80" },
      { name: "Handlebar tape installation", description: "—", price: "$30" },
      { name: "Hydraulic brake installation", description: "Each", price: "$60" },
      { name: "Shifter installation", description: "Cable or electronic, each", price: "$60" },
    ],
  },
  {
    name: "Adjustments & Alignments",
    services: [
      { name: "Bottom bracket adjustment", description: "—", price: "$30" },
      { name: "Brake adjustment", description: "Cable or hydraulic, each", price: "$30" },
      {
        name: "Derailleur adjustment",
        description: "Cable or electronic, each",
        price: "$30",
      },
      { name: "Derailleur hanger alignment", description: "—", price: "$30" },
      { name: "Headset adjustment", description: "—", price: "$30" },
    ],
  },
  {
    name: "Maintenance, Cleaning & Repairs",
    services: [
      { name: "Bike wash", description: "—", price: "$60" },
      { name: "Cable and housing replacement", description: "Each", price: "$30" },
      { name: "Internal cable and housing replacement", description: "Each", price: "$30" },
      {
        name: "Drivetrain cleaning",
        description: "Preparation for a waxed chain",
        price: "$30",
      },
      { name: "Hot wax chain", description: "—", price: "$60" },
      { name: "Hydraulic brake bleed", description: "Each", price: "$60" },
    ],
  },
  {
    name: "Wheels & Tires",
    services: [
      { name: "Flat tire repair", description: "Each", price: "$30" },
      { name: "Spoke replacement", description: "—", price: "$30" },
      { name: "Tube or tire installation", description: "Each", price: "$30" },
      { name: "Tubeless setup", description: "Each", price: "$60" },
      { name: "Wheel build", description: "Each", price: "$150" },
      { name: "Major wheel true", description: "Each", price: "$60" },
      { name: "Minor wheel true", description: "Each", price: "$30" },
    ],
  },
  {
    name: "Assembly, Builds & General Labor",
    services: [
      {
        name: "Bike assembly from box",
        description: "New purchased bicycle from retail/online store",
        price: "$150",
      },
      {
        name: "Bike build from frame",
        description: "New build from the bicycle frame",
        price: "$300",
      },
    ],
  },
  {
    name: "Additional Service",
    services: [
      { name: "Rush service", description: "—", price: "$50" },
      { name: "Event support", description: "—", price: "Please ask" },
    ],
  },
];

const contactMethods = [
  {
    label: "Strava",
    detail: "View my rides",
    actions: [{ label: "View profile", href: "https://www.strava.com/athletes/3061" }],
    icon: (
      <path
        d="m12 4-4.2 8h3.1L12 9.8l2.2 4.2h-2.4l3 6 3.4-6h-2.4L12 4Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: "Call or Text",
    detail: "+1 (408) 406-5839",
    actions: [
      { label: "Call", href: "tel:+14084065839" },
      { label: "Text", href: "sms:+14084065839" },
    ],
    icon: (
      <path
        d="M5 6.5h14v9H9l-4 3v-12Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: "Instagram",
    detail: "@herodirt4life",
    actions: [{ label: "Open Instagram", href: "https://instagram.com/herodirt4life" }],
    icon: (
      <>
        <rect x="5" y="5" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="16.8" cy="7.4" r=".8" fill="currentColor" />
      </>
    ),
  },
  {
    label: "Email",
    detail: "rgmbicycleservice@gmail.com",
    actions: [{ label: "Email", href: "mailto:rgmbicycleservice@gmail.com" }],
    icon: (
      <>
        <rect x="4" y="6" width="16" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="m5 7 7 6 7-6" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4 10h12M11.5 5.5 16 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f5f4f0] text-[#161714]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/8 bg-[#f5f4f0]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-10 lg:px-16">
          <a href="#top" className="flex items-center gap-3" aria-label="RGM Bicycle Service home">
            <img
              src={rgmLogo}
              alt="RGM Bicycle Service"
              className="h-auto w-[172px] sm:w-[205px]"
            />
          </a>
          <nav
            className="hidden items-center gap-7 text-[13px] font-medium lg:flex"
            aria-label="Main navigation"
          >
            <a className="transition-opacity hover:opacity-50" href="#how">
              How I work
            </a>
            <a className="transition-opacity hover:opacity-50" href="#services">
              Services & Pricing
            </a>
            <a className="transition-opacity hover:opacity-50" href="#schedule">
              Schedule
            </a>
            <a className="transition-opacity hover:opacity-50" href="#about">
              About
            </a>
          </nav>
          <a
            href="#schedule"
            className="hidden rounded-full bg-[#171815] px-5 py-3 text-[13px] font-semibold text-white transition-transform hover:-translate-y-0.5 lg:inline-flex"
          >
            Get in touch
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-black/10 lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <span className="relative h-3.5 w-4">
              <span
                className={`absolute left-0 top-0 h-px w-4 bg-current transition-transform ${menuOpen ? "translate-y-[6px] rotate-45" : ""}`}
              />
              <span
                className={`absolute left-0 top-[6px] h-px w-4 bg-current transition-opacity ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-4 bg-current transition-transform ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
        {menuOpen && (
          <nav
            className="border-t border-black/8 bg-[#f5f4f0] px-5 py-5 lg:hidden"
            aria-label="Mobile navigation"
          >
            {[
              ["How I work", "how"],
              ["Services & Pricing", "services"],
              ["Schedule", "schedule"],
              ["About", "about"],
            ].map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="block border-b border-black/8 py-4 text-2xl tracking-[-0.04em]"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-24 pt-28 md:px-10 lg:grid-cols-[0.94fr_1.06fr] lg:px-16 lg:py-32">
          <div className="relative flex flex-col justify-between py-4 lg:h-[clamp(560px,50vw,767px)] lg:py-10">
            <div>
              <p className="mb-8 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.19em] text-black/50">
                <span className="h-2 w-2 rounded-full bg-[#f05a28]" />
                Mobile bicycle mechanic
              </p>
              <h1 className="max-w-[650px] text-[clamp(3.5rem,7vw,7rem)] font-medium leading-[0.88] tracking-[-0.075em]">
                Bike service.
                <br />
                At your door.
              </h1>
              <p className="mt-8 max-w-md text-[17px] leading-7 text-black/57">
                Professional bicycle servicing at your home or workplace. No drop-off, no waiting
                room — just more time to ride.
              </p>
              <p className="mt-4 max-w-md text-[17px] leading-7 text-black/57">
                A minimum of $60 in services is required per appointment. This amount applies toward
                your selected services and is not an additional fee.
                <span className="mt-4 block">
                  Cancellations, rescheduling requests, or missed appointments with less than 24
                  hours&apos; notice are subject to a $60 fee.
                </span>
              </p>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-5 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0">
              <a
                href="#schedule"
                className="group inline-flex items-center gap-8 rounded-full bg-[#f05a28] px-6 py-4 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                Contact RGM
                <span className="w-5 transition-transform group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </a>
              <span className="text-[12px] leading-5 text-black/45">
                Homes & businesses
                <br />
                serviced on location
              </span>
            </div>
          </div>
          <div className="relative min-h-[333px] overflow-hidden rounded-[28px] bg-[#dddcd6] lg:h-[clamp(560px,50vw,767px)] lg:min-h-0 lg:self-start">
            <img
              src={heroImage}
              alt="A wide view across the hills toward the city under a bright blue sky"
              className="h-full w-full object-cover"
              style={{ objectPosition: "center calc(50% - 20px)" }}
            />
          </div>
        </section>

        <section id="how" className="px-5 py-24 md:px-10 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-[1312px]">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.19em] text-black/40">
              01 / How I work
            </p>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
              <h2 className="max-w-lg text-5xl font-medium leading-[0.95] tracking-[-0.06em] md:text-7xl">
                Easy from first message to first ride.
              </h2>
              <div className="divide-y divide-black/10 border-y border-black/10">
                {[
                  [
                    "Send a message",
                    "Text, call, email or message on Instagram. Tell me about your bike and what it needs.",
                  ],
                  [
                    "We arrange a time",
                    "I’ll agree a convenient appointment at your home, office or business.",
                  ],
                  [
                    "I service it on site",
                    "I bring the stand, tools and expertise. You get a bike that’s ready to ride.",
                  ],
                ].map(([title, copy], index) => (
                  <div
                    key={title}
                    className="grid grid-cols-[42px_1fr] gap-4 py-7 md:grid-cols-[60px_1fr] md:py-9"
                  >
                    <span className="text-xs text-black/35">0{index + 1}</span>
                    <div>
                      <h3 className="text-xl font-semibold tracking-[-0.025em]">{title}</h3>
                      <p className="mt-2 max-w-md text-sm leading-6 text-black/48">{copy}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="px-5 py-24 md:px-10 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-[1312px]">
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.19em] text-black/40">
                  02 / Service Prices
                </p>
                <h2 className="max-w-3xl text-5xl font-medium tracking-[-0.055em] md:text-7xl">
                  Services & pricing.
                </h2>
              </div>
              <p className="max-w-xs text-sm leading-6 text-black/50">
                Service pricing for on-site bicycle care. Contact RGM if you don’t see what you
                need. Parts are extra.
              </p>
            </div>
            <div className="overflow-hidden rounded-[20px] border border-black/12">
              <div className="hidden grid-cols-[1fr_2fr_0.6fr] border-b border-black/12 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-black/40 md:grid">
                <span>Service Name</span>
                <span>Description</span>
                <span className="text-right">Price</span>
              </div>
              <div>
                {serviceGroups.map((group) => (
                  <div key={group.name} className="border-b border-black/12 last:border-b-0">
                    <h3 className="bg-black/[0.04] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-black/55 md:px-7">
                      {group.name}
                    </h3>
                    <div className="divide-y divide-black/10">
                      {group.services.map((service) => (
                        <div
                          key={service.name}
                          className="grid gap-4 px-5 py-6 transition-colors hover:bg-black/[0.025] md:grid-cols-[1fr_2fr_0.6fr] md:items-center md:px-7"
                        >
                          <div>
                            <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.13em] text-black/35 md:hidden">
                              Service Name
                            </span>
                            <span className="text-base font-semibold tracking-[-0.02em]">
                              {service.name}
                            </span>
                          </div>
                          <div>
                            <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.13em] text-black/35 md:hidden">
                              Description
                            </span>
                            <p className="max-w-xl text-sm leading-6 text-black/50">
                              {service.description}
                            </p>
                          </div>
                          <div className="md:text-right">
                            <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.13em] text-black/35 md:hidden">
                              Price
                            </span>
                            <span className="text-base font-semibold">{service.price}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="schedule" className="px-5 py-24 md:px-10 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-[1312px]">
            <div className="mb-12 grid gap-6 lg:grid-cols-2">
              <div>
                <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.19em] text-black/40">
                  03 / Schedule
                </p>
                <h2 className="text-5xl font-medium leading-[0.95] tracking-[-0.06em] md:text-7xl">
                  Let’s get your bike sorted.
                </h2>
              </div>
              <p className="max-w-md self-end text-sm leading-6 text-black/50 lg:justify-self-end">
                No forms or online booking. Get in touch whichever way suits you and I’ll come back
                with availability. Adding a photo of your bike helps a lot.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {contactMethods.map((method) => (
                <div
                  key={method.label}
                  className="flex min-h-[180px] flex-col justify-between rounded-[20px] border border-black/10 p-6"
                >
                  <svg
                    aria-hidden="true"
                    className="h-6 w-6 text-[#f05a28]"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    {method.icon}
                  </svg>
                  <div>
                    <span className="block text-xl font-semibold tracking-[-0.03em]">
                      {method.label}
                    </span>
                    <span className="mt-1 block text-xs text-black/45">{method.detail}</span>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {method.actions.map((action) => (
                        <a
                          key={action.label}
                          href={action.href}
                          target={action.href.startsWith("https://") ? "_blank" : undefined}
                          rel={action.href.startsWith("https://") ? "noreferrer" : undefined}
                          className="rounded-full border border-black/15 px-4 py-2 text-xs font-semibold transition-colors hover:border-[#f05a28] hover:bg-[#f05a28] hover:text-white"
                        >
                          {action.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="about" className="px-5 py-24 md:px-10 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-[1312px]">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.19em] text-black/40">
              04 / About
            </p>
            <div className="grid gap-8 rounded-[28px] border border-black/12 px-6 py-14 md:px-14 md:py-16 lg:grid-cols-[1fr_0.7fr] lg:items-end lg:px-20">
              <h2 className="max-w-3xl text-[clamp(2rem,4.2vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.055em]">
                Your place. Your schedule. Your bike, looked after properly.
              </h2>
              <p className="max-w-sm text-sm leading-6 text-black/55 lg:justify-self-end">
                I ride all the bikes and I hope you do, too. To keep enjoying the ride, the bicycle
                needs to perform as expected. I would appreciate an opportunity to earn your
                business by enabling you to enjoy riding all your bikes.
                <span className="mt-4 block">
                  I worked at Palo Alto Bicycles and Crossroads Bicycles in Los Gatos, apprenticed
                  under two master mechanics and worked as a full time bicycle mechanic.
                </span>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/10 px-5 py-8 md:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1312px] flex-col justify-between gap-5 text-xs text-black/45 md:flex-row md:items-center">
          <img src={rgmLogo} alt="RGM Bicycle Service" className="h-auto w-[180px]" />
          <p>
            RGM Bicycle Service LLC is an independent business for&nbsp;&nbsp;bicycle care for homes
            and businesses.
          </p>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </div>
  );
}
