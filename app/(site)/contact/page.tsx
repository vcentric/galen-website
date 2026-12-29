import Link from "next/link";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";
import { CONTACT, LINKS, SITE } from "@/lib/site";
import CtaLink from "@/app/components/v2/CtaLink";
import JsonLd from "@/app/components/v2/JsonLd";
import { Breadcrumbs, Headline, Kicker } from "@/app/components/v2/ui";

export const metadata = buildMetadata({
  title: "Contact: Student Support and College Demos",
  description:
    "Get in touch with GalenAI: student support, medical college and faculty enquiries, demos and partnerships. Email, phone and WhatsApp. Bengaluru, India.",
  path: "/contact",
  image: "/og/contact.png",
});

type Way = { label: string; value: string; href: string; external?: boolean };

const COLLEGES: Way[] = [
  { label: "Email", value: CONTACT.corporate, href: `mailto:${CONTACT.corporate}` },
  { label: "Phone", value: CONTACT.phone, href: CONTACT.phoneHref },
  { label: "LinkedIn", value: "galenai-india", href: LINKS.linkedin, external: true },
];
const STUDENTS: Way[] = [
  { label: "Email", value: CONTACT.support, href: `mailto:${CONTACT.support}` },
  { label: "Instagram", value: "@galen_ai", href: LINKS.instagram, external: true },
];

function Ways({ ways }: { ways: Way[] }) {
  return (
    <ul className="contact-ways">
      {ways.map((w) => (
        <li key={w.label}>
          <a href={w.href} rel={w.external ? "noopener" : undefined}>
            <span className="contact-label">{w.label}</span>
            <span className="contact-value">{w.value}</span>
            <span aria-hidden className="fout-go">
              {w.external ? "↗" : "→"}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

const contactPageLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE.url}/contact#webpage`,
  url: `${SITE.url}/contact`,
  name: `Contact ${SITE.name}`,
  description:
    "Get in touch with GalenAI: student support, medical college and faculty enquiries, demos and partnerships. Email, phone and WhatsApp. Bengaluru, India.",
  isPartOf: { "@id": `${SITE.url}/#website` },
  mainEntity: {
    "@id": `${SITE.url}/#organization`,
    "@type": "Organization",
    name: SITE.name,
    email: CONTACT.corporate,
    telephone: CONTACT.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.address,
      addressLocality: "Bengaluru",
      postalCode: "560078",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT.corporate,
        telephone: CONTACT.phone,
        areaServed: "IN",
        availableLanguage: "en",
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: CONTACT.support,
        availableLanguage: "en",
      },
    ],
  },
};

/** Contact details must match lib/site.ts exactly (design system section 8). */
export default function ContactPage() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];
  return (
    <div className="v2 contact-page">
      <JsonLd data={[breadcrumbLd(trail), contactPageLd]} />
      <header className="wrap exam-head">
        <Breadcrumbs trail={trail} />
        <Kicker>Contact</Kicker>
        <div className="mt-5">
          <Headline text="Talk to" accent="us." />
        </div>
        <p className="lead mt-6">Student support, college and faculty enquiries, demos and partnerships.</p>
      </header>

      <section className="wrap contact-wrap">
        <div className="contact">
        <div className="contact-col">
          <span className="happening-n">01</span>
          <h2 className="lidx-name">Colleges and faculty</h2>
          <Ways ways={COLLEGES} />
          <div className="mt-7">
            <CtaLink intent="demo" source="contact" />
          </div>
        </div>
        <div className="contact-col">
          <span className="happening-n">02</span>
          <h2 className="lidx-name">Students</h2>
          <Ways ways={STUDENTS} />
          <div className="mt-7">
            <CtaLink intent="whatsapp" source="contact" variant="ghost" />
          </div>
        </div>
        </div>
      </section>

      <div className="tone-dark contact-foot">
        <div className="wrap contact-address">
          <p>
            <span className="vs-label">Looking for help with the app?</span>
            <Link href="/how-to-use" className="vs-link">
              How to use GalenAI <span aria-hidden>→</span>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
