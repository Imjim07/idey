import {
  BuildingsIcon,
  ChalkboardTeacherIcon,
  CheckIcon,
  ClockIcon,
  FileTextIcon,
  GasPumpIcon,
  ListChecksIcon,
  QrCodeIcon,
} from "@phosphor-icons/react/dist/ssr";
import { AuditLog } from "@/components/audit-log";
import { HeroMockup } from "@/components/hero-mockup";
import { Nav } from "@/components/nav";
import { PageView } from "@/components/page-view";
import { WaitlistForm } from "@/components/waitlist-form";
import { Wordmark } from "@/components/wordmark";

const MODULES = [
  {
    id: "schools",
    name: "Schools",
    Icon: ChalkboardTeacherIcon,
    fill: "bg-mod-schools",
    text: "text-mod-schools",
    heading: "Know who was at work, and when",
    points: [
      "See who came, who was late and who was absent",
      "Check from anywhere, even when you’re abroad",
      "Download the record when you need to talk to someone",
    ],
    link: "How it works for schools",
    steps: [
      "Set resumption time and how many minutes of grace you allow.",
      "Staff scan the code at the gate and take a selfie.",
      "You see the late and absent list the same morning.",
    ],
  },
  {
    id: "estates",
    name: "Estates",
    Icon: BuildingsIcon,
    fill: "bg-mod-estates",
    text: "text-mod-estates-text",
    heading: "Know your guards were at their post",
    points: [
      "Every shift start is logged at the gate",
      "Missed patrol points are flagged",
    ],
    later: "Gate passes for visitors will come later",
    link: "How it works for estates",
    steps: [
      "Set the shifts, the gates and the patrol points.",
      "Guards check in at the gate, then scan each point on patrol.",
      "The exco sees who was on duty and which points were missed.",
    ],
  },
  {
    id: "facilities",
    name: "Facilities",
    Icon: GasPumpIcon,
    fill: "bg-mod-facilities",
    text: "text-mod-facilities",
    heading: "Know where the diesel went",
    points: [
      "Every delivery is logged with litres and a receipt photo",
      "Generator hours are logged with a photo of the meter",
      "Diesel that doesn’t match the hours run is flagged",
    ],
    link: "How it works for facilities",
    steps: [
      "Add each generator and how much diesel it burns per hour.",
      "The technician scans it, then logs the meter and diesel level.",
      "You see diesel bought against diesel used, and any gap.",
    ],
  },
];

const STEPS = [
  { title: "Set the rules", body: "Say who should be where, and by what time.", Icon: ListChecksIcon },
  { title: "People check in", body: "They scan a code at the site with their own phone.", Icon: QrCodeIcon },
  { title: "You get proof", body: "Each check-in is saved with the time, the place and the person.", Icon: FileTextIcon },
];

export default function Page() {
  const email = process.env.CONTACT_EMAIL;
  const whatsapp = process.env.CONTACT_WHATSAPP?.replace(/\D/g, "");

  return (
    <div id="top" className="pt-3">
      <Nav />
      <main>
        <section className="pt-12 md:pt-20">
          <div className="shell flex flex-col items-center text-center">
            <p className="rounded-pill border border-fog px-3 py-1.5 text-caption">
              <span className="mr-2 font-semibold text-violet">PILOT</span>
              Pilot programme now open in Lagos
            </p>
            <h1 className="mt-6 max-w-[760px] text-display">Know who came in, when, and what they did.</h1>
            <p className="mt-5 max-w-[540px] text-subheading text-graphite">
              Idey logs every check-in at your school, estate or facility, with proof you can see from anywhere.
            </p>
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href="#waitlist" className="button-primary">Join the pilot waitlist</a>
              <a href="#how" className="button-secondary">See how it works</a>
            </div>
          </div>
          <div className="hero-band mt-12 py-8 md:mt-16 md:py-14">
            <HeroMockup />
          </div>
        </section>

        <section id="places" className="shell py-16 md:py-24">
          <h2 className="text-heading-lg">One system, three places</h2>
          <p className="mt-4 max-w-[560px] text-subheading text-graphite">
            We’re starting with staff attendance in schools. Guards, generators and diesel come next.
          </p>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {MODULES.map(({ id, name, Icon, fill, text, heading, points, later, link }) => (
              <article key={id} className="flex flex-col items-start rounded-card border border-fog p-5 sm:p-8">
                <p className={`inline-flex items-center gap-2 rounded-pill border border-fog py-1 pr-3 pl-1 text-caption font-semibold ${text}`}>
                  <span className={`grid size-7 place-items-center rounded-pill text-paper ${fill}`}>
                    <Icon weight="fill" size={16} aria-hidden="true" />
                  </span>
                  {name}
                </p>
                <h3 className="mt-5 text-heading-sm">{heading}</h3>
                <ul className="mt-4 mb-6 space-y-3 text-graphite">
                  {points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <CheckIcon weight="bold" size={16} className={`mt-1 shrink-0 ${text}`} aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                  {later && (
                    <li className="flex gap-2.5">
                      <ClockIcon weight="fill" size={16} className="mt-1 shrink-0 text-slate" aria-hidden="true" />
                      {later}
                    </li>
                  )}
                </ul>
                <a href={`#how-${id}`} className="mt-auto inline-flex min-h-11 items-center text-label underline-offset-4 hover:underline">
                  {link} →
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="border-t border-fog py-16 md:py-24">
          <div className="shell">
            <h2 className="text-heading-lg md:text-center">How it works</h2>
            <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
              {STEPS.map(({ title, body, Icon }) => (
                <li key={title} className="flex flex-col items-start md:items-center md:text-center">
                  <span className="grid size-11 place-items-center rounded-pill bg-violet-wash text-carbon">
                    <Icon weight="fill" size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-heading-sm">{title}</h3>
                  <p className="mt-2 max-w-[300px] text-graphite">{body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-14 divide-y divide-fog border-y border-fog">
              {MODULES.map(({ id, name, text, steps }) => (
                <div key={id} id={`how-${id}`} className="py-7">
                  <h3 className={`text-label ${text}`}>{name}</h3>
                  <ol className="mt-3 grid list-decimal gap-3 pl-5 text-graphite md:grid-cols-3 md:gap-10">
                    {steps.map((step) => (
                      <li key={step} className="pl-1">{step}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="proof" className="shell pb-16 md:pb-24">
          <h2 className="max-w-[720px] text-heading-lg">Every check-in is logged, timestamped and traceable.</h2>
          <p className="mt-4 max-w-[600px] text-subheading text-graphite">
            Nobody can quietly change an entry. A correction is added as a new line, with a name and a reason, and the
            first entry stays.
          </p>
          <div className="mt-10">
            <AuditLog />
          </div>
        </section>

        <section id="waitlist" className="bg-linen py-16 md:py-24">
          <div className="shell grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div>
              <h2 className="text-heading-lg">Join the pilot waitlist</h2>
              <p className="mt-4 max-w-[460px] text-subheading text-graphite">
                Tell us about your school, estate or facility. We’ll message you on WhatsApp to find out what you need
                to keep track of.
              </p>
            </div>
            <WaitlistForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-fog">
        <div className="shell flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <Wordmark />
          {(email || whatsapp) && (
            <ul className="flex flex-wrap gap-x-6 text-label text-violet">
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{email}</a>
                </li>
              )}
              {whatsapp && (
                <li>
                  <a href={`https://wa.me/${whatsapp}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Chat on WhatsApp</a>
                </li>
              )}
            </ul>
          )}
          <p className="text-caption text-graphite">Built in Lagos. © {new Date().getFullYear()} Idey</p>
        </div>
      </footer>
      <PageView />
    </div>
  );
}
