import { BeforeAfter } from "@/components/BeforeAfter";
import { PhoneDemo } from "@/components/PhoneDemo";
import { CountUp, Reveal } from "@/components/Reveal";
import { StickyBar } from "@/components/StickyBar";
import {
  ArrowIcon,
  ChatIcon,
  CheckIcon,
  ClockIcon,
  CrossIcon,
  GridIcon,
  LogoMark,
  MailIcon,
  MicIcon,
  MoonIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/icons";
import {
  BRAND,
  BUNDLE_MAILTO,
  CONTACT_EMAIL,
  MOCKUP_MAILTO,
  PRICE_INTRO,
  PRICE_STANDARD,
  PROOF_LABEL,
  PROOF_URL,
} from "@/lib/site";

/**
 * WOW redesign 12 Dec 2026 (Hipal: "It looks very normal. We need
 * something."). Visuals: Pixel spec website-offer-redesign-pixel.md.
 * Copy: Mask website-offer-redesign-copy.md (wins on wording).
 * Price comparison: Mask market scan §5, prices checked Dec 2026.
 * Honesty: $49/$99 one-time, free mockup first, no fake
 * testimonials/logos/counts/scarcity, phone + slider labelled EXAMPLE.
 */

const FEATURE_CHIPS = [
  "Tap-to-WhatsApp",
  "Tap-to-call",
  "Google Maps directions",
  "Opening hours",
] as const;

const MARQUEE =
  "BARBERS ✦ SALONS ✦ GYMS ✦ CAFÉS ✦ BAKERIES ✦ PLUMBERS ✦ ELECTRICIANS ✦ NAIL STUDIOS ✦ TATTOO STUDIOS ✦ PET GROOMERS ✦ FOOD TRUCKS ✦ COACHES ✦ CLEANERS ✦ PHOTOGRAPHERS ✦ PODCASTERS ✦ CREATORS ✦ ";

const INCLUDED = [
  {
    heading: "One clean page",
    line: "Hero, services or episodes, about, photos, contact — mobile-first, because that's where your visitors are.",
  },
  {
    heading: "One clear action",
    line: "WhatsApp, call, book, listen, or buy. No maze of buttons.",
  },
  {
    heading: "Your links, owned",
    line: "Instagram, YouTube, Spotify, maps — one link for every bio, on a page that's yours.",
  },
  {
    heading: "Email capture, if you want it",
    line: "A signup box wired to your list, so visitors become an audience you own.",
  },
  {
    heading: "Live in 48 hours",
    line: "From approval, on a real link for your bio, Google profile, and shop board.",
  },
  {
    heading: "Dark mode + share preview",
    line: "Where it fits your brand, so the link looks good everywhere it's pasted.",
  },
] as const;

const REACH = [
  {
    icon: <ChatIcon />,
    heading: "WhatsApp chat button",
    line: "Customers tap once and message you directly on WhatsApp — no missed orders or bookings.",
    wa: true,
  },
  {
    icon: <PhoneIcon />,
    heading: "Direct call button",
    line: "One tap dials your number. No copying digits off a screenshot.",
    wa: false,
  },
  {
    icon: <PinIcon />,
    heading: "Google Maps directions",
    line: "A directions button that opens your location in Maps, ready to navigate.",
    wa: false,
  },
  {
    icon: <ClockIcon />,
    heading: "Opening hours",
    line: "Your real hours, right on the page — so nobody arrives to a closed shutter.",
    wa: false,
  },
] as const;

const STEPS = [
  {
    heading: "Tell us about you",
    line: "15 minutes on chat. Your links, prices or episodes, photos if you have them.",
  },
  {
    heading: "See your homepage free",
    line: "A real mockup with your name and content. Not a template screenshot.",
  },
  {
    heading: "Love it? Then pay",
    line: `$${PRICE_INTRO} intro via PayPal. Don't love it? You owe nothing.`,
  },
  {
    heading: "Live in 48 hours",
    line: "We finish, you check it on your phone, we fix, you share the link.",
  },
] as const;

const CLOCK_STOPS = [
  { label: "Hour 0", line: `You say "Love it" and pay $${PRICE_INTRO} via PayPal` },
  {
    label: "Next",
    line: "We build it. You check it on your phone. We fix what you flag.",
  },
  {
    label: "By hour 48",
    line: "You're live. One link for your bio, Google profile, and shop window.",
  },
] as const;

const PRICE_CHECKLIST = [
  "Free homepage mockup first — pay only if you love it",
  "Live in 48 hours from approval, payment, and final content",
  "WhatsApp, call, and directions buttons, plus opening hours",
  "Mobile-first, dark mode where it fits your brand",
  "Your links, socials, and contact — email capture if you want it",
  "Pay by PayPal (UPI in India)",
] as const;

/**
 * Market scan §5 rows (USD, checked Dec 2026). Bar width = stated
 * amount vs the $649 freelancer median; rent rows repeat every year,
 * ours is one-time — the footnote says so plainly. No Beacons, no
 * Fiverr buyer fee (unverified in the scan).
 */
const COMPARE = [
  { name: "Us — intro", price: "$49", period: "one-time · done for you, free mockup first", amount: 49, us: true },
  { name: "Us — regular", price: "$99", period: "one-time · done for you, free mockup first", amount: 99, us: true },
  { name: "Wix Light", price: "$204", period: "per year, every year · DIY", amount: 204, us: false },
  { name: "Squarespace Basic", price: "$228", period: "per year, every year · DIY", amount: 228, us: false },
  { name: "Durable Launch", price: "$264", period: "per year, every year · AI draft, you fix it", amount: 264, us: false },
  { name: "GoDaddy Starter", price: "$119.88", period: "first year · DIY (renewal not shown)", amount: 119.88, us: false },
  { name: "Linktree Pro", price: "$168", period: "per year, every year · a link page, not a website · DIY", amount: 168, us: false },
  { name: "Carrd Pro Standard", price: "$19", period: "per year + your own domain · cheapest DIY one-pager, fully DIY", amount: 19, us: false },
  { name: "Typical Fiverr one-page gig", price: "~$140", period: "median starting price · one-time, pay upfront, no free mockup", amount: 140, us: false },
  { name: "Typical freelancer one-pager", price: "~$649", period: "median of published packages · one-time", amount: 649, us: false },
] as const;

const GOOD_FIT = [
  "You have a shop, channel, or podcast and no real website",
  "Your link-in-bio is a pile of links that says nothing about you",
  "You want something live this week, not a three-month project",
  "You'd rather approve a mockup than imagine a design from a quote",
] as const;

const NOT_FIT = [
  "You need an online store with checkout",
  "You need many pages, logins, or a blog with hundreds of posts",
  "You need it live in less than 48 hours",
] as const;

const FAQ = [
  {
    q: "What if I don't love the mockup?",
    a: "Then you don't pay. That's the deal. We'd rather earn it than argue about it.",
  },
  {
    q: "What do you need from me?",
    a: "Your name, what you do, your links, your services/prices or episodes, and photos if you have them. Fifteen minutes on chat covers it.",
  },
  {
    q: "Can customers WhatsApp or call me from the page?",
    a: "Yes — that's the point. Your page gets a WhatsApp chat button, a direct call button, Google Maps directions, and your opening hours, so customers message you directly instead of scrolling past.",
  },
  {
    q: 'How fast is "48 hours"?',
    a: "From when you approve the mockup, pay, and give us final content — your page is live within 48 hours.",
  },
  {
    q: "Can I use my own domain?",
    a: "Yes — if you own one, we'll connect it. If not, you get a clean live link first and can add a domain anytime. Domain and hosting are arranged at intake, and we confirm the exact setup before you pay — no surprise bundle.",
  },
  {
    q: "Is it really one page?",
    a: "Yes, and that's the point: everything a visitor needs, one scroll, one action. Need more pages, a store, or booking? We'll quote it separately, before any work.",
  },
  {
    q: "How do I pay?",
    a: "PayPal — only after you love the mockup. In India? UPI works too.",
  },
  {
    q: "What about changes later?",
    a: "Small fixes right after launch are on us. Bigger changes later are quoted upfront — no surprise bills.",
  },
] as const;

function SectionHead({
  eyebrow,
  title,
  id,
  intro,
}: {
  eyebrow?: string;
  title: string;
  id: string;
  intro?: string;
}) {
  return (
    <Reveal>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title" id={id}>
        {title}
      </h2>
      {intro && <p className="section-intro">{intro}</p>}
    </Reveal>
  );
}

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <div className="page header-inner">
          <a className="brand" href="#top" aria-label={`${BRAND} — home`}>
            <LogoMark />
            <span className="wordmark">{BRAND}</span>
          </a>
          <div className="header-actions">
            <span className="header-price">${PRICE_INTRO} intro</span>
            <a className="cta cta--amber header-cta" href={MOCKUP_MAILTO}>
              Show me my free mockup
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        {/* ---------- HERO — dark stage + live phone ---------- */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="page hero-grid">
            <div className="hero-text">
              <p className="hero-badge rise-in">
                <span className="badge-dot" aria-hidden="true" />
                FREE MOCKUP FIRST — NO CARD, NO COMMITMENT
              </p>
              <h1
                className="hero-title rise-in"
                id="hero-title"
                style={{ animationDelay: "80ms" }}
              >
                <span className="hero-line">
                  Your shop online in{" "}
                  <span className="hero-amber">
                    48 hours.
                    <span className="hero-underline" aria-hidden="true" />
                  </span>
                </span>
                <span className="hero-line">See it first.</span>
                <span className="hero-line">Pay only if you love it.</span>
              </h1>
              <p
                className="hero-lead rise-in"
                style={{ animationDelay: "160ms" }}
              >
                We build your homepage free — with your prices, hours, and
                one-tap WhatsApp, call, and directions buttons. Love it? Pay{" "}
                <strong>${PRICE_INTRO} intro</strong> (then ${PRICE_STANDARD})
                via PayPal and you&rsquo;re live in 48 hours. Don&rsquo;t love
                it? <strong>Pay nothing.</strong>
              </p>
              <ul
                className="feature-chips rise-in"
                style={{ animationDelay: "240ms" }}
              >
                {FEATURE_CHIPS.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
              <div
                className="hero-ctas rise-in"
                style={{ animationDelay: "320ms" }}
              >
                <a className="cta cta--amber cta--big" href={MOCKUP_MAILTO}>
                  Show me my free mockup
                  <ArrowIcon />
                </a>
                <a className="cta cta--glass cta--big" href="#proof">
                  See a site we built
                </a>
              </div>
              <p
                className="hero-micro rise-in"
                style={{ animationDelay: "400ms" }}
              >
                $0 today · ${PRICE_INTRO} intro only if you love it · PayPal
                <span className="hero-micro-small">
                  In India? UPI works too.
                </span>
              </p>
              <p
                className="hero-audience rise-in"
                style={{ animationDelay: "440ms" }}
              >
                Also for creators and podcasters tired of living on a link
                page.
              </p>
              <div
                className="stat-row rise-in"
                style={{ animationDelay: "480ms" }}
              >
                <div className="stat-cell">
                  <p className="stat-figure">$0</p>
                  <p className="stat-label">to see your mockup</p>
                </div>
                <div className="stat-cell">
                  <p className="stat-figure">
                    <CountUp to={48} suffix="h" />
                  </p>
                  <p className="stat-label">from approval to live</p>
                </div>
                <div className="stat-cell">
                  <p className="stat-figure">1</p>
                  <p className="stat-label">page. One tap to reach you</p>
                </div>
                <div className="stat-cell">
                  <p className="stat-figure">${PRICE_INTRO}</p>
                  <p className="stat-label">
                    intro price — then ${PRICE_STANDARD}
                  </p>
                </div>
              </div>
            </div>

            <div className="hero-phone rise-in" style={{ animationDelay: "200ms" }}>
              <PhoneDemo />
            </div>
          </div>
        </section>

        {/* ---------- Marquee ---------- */}
        <div className="marquee" aria-label="One page for barbers, salons, gyms, cafés, bakeries, plumbers, electricians, nail studios, tattoo studios, pet groomers, food trucks, coaches, cleaners, photographers, podcasters, and creators">
          <span className="marquee-prefix" aria-hidden="true">
            ONE PAGE FOR —
          </span>
          <div className="marquee-viewport" aria-hidden="true">
            <div className="marquee-track">
              <span className="marquee-copy">{MARQUEE}</span>
              <span className="marquee-copy marquee-copy--dup">{MARQUEE}</span>
            </div>
          </div>
        </div>

        {/* ---------- Before / After ---------- */}
        <section className="page section" id="difference" aria-labelledby="difference-title">
          <SectionHead
            eyebrow="The difference"
            title={'From "DM for prices" to "Booked."'}
            id="difference-title"
            intro="Drag to compare. Same shop, same customers — one of these takes bookings."
          />
          <Reveal className="section-body">
            <BeforeAfter />
          </Reveal>
        </section>

        {/* ---------- Proof ---------- */}
        <section className="page section" id="proof" aria-labelledby="proof-title">
          <Reveal>
            <div className="proof-card">
              <div className="proof-grid">
                <div>
                  <p className="eyebrow">Proof, not promises</p>
                  <h2 className="section-title" id="proof-title">
                    A site we built — and still run
                  </h2>
                  <p className="proof-body">
                    We built <strong>Waytopick</strong> ({PROOF_LABEL}) in a
                    day — collections, dark mode, email capture, click
                    counting, live and working. It&rsquo;s ours, not a
                    client&rsquo;s — we won&rsquo;t pretend otherwise. No
                    testimonials yet, and we won&rsquo;t invent any.
                    That&rsquo;s why your mockup is free: judge us on your
                    own homepage.
                  </p>
                  <a
                    className="cta cta--outline proof-cta"
                    href={PROOF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit {PROOF_LABEL}
                    <ArrowIcon />
                  </a>
                </div>
                <ul className="feature-rows">
                  <li className="feature-row">
                    <span className="icon-tile">
                      <GridIcon />
                    </span>
                    <span className="feature-text">
                      <span className="feature-heading">Collections</span>
                      <span className="feature-line">
                        Themed shelves and filter chips, so visitors find the
                        right thing in seconds.
                      </span>
                    </span>
                  </li>
                  <li className="feature-row">
                    <span className="icon-tile">
                      <MoonIcon />
                    </span>
                    <span className="feature-text">
                      <span className="feature-heading">Dark mode</span>
                      <span className="feature-line">
                        Follows each visitor&rsquo;s phone setting
                        automatically — this page does it too.
                      </span>
                    </span>
                  </li>
                  <li className="feature-row">
                    <span className="icon-tile">
                      <MailIcon />
                    </span>
                    <span className="feature-text">
                      <span className="feature-heading">Email capture</span>
                      <span className="feature-line">
                        A signup section wired to a real mailing list, ready
                        to grow your audience.
                      </span>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ---------- What you get — bento ---------- */}
        <section className="page section" id="included" aria-labelledby="included-title">
          <SectionHead
            eyebrow="What you get"
            title="Everything on one page. Nothing you don't need."
            id="included-title"
          />
          <div className="section-body">
            <ul className="bento-grid">
              {INCLUDED.map((item, i) => (
                <li
                  className={`bento-item bento-item--${i + 1}`}
                  key={item.heading}
                >
                  <Reveal delay={(i % 3) * 80} className="bento-reveal">
                    <div className="bento-card">
                      <span className="check-disc">
                        <CheckIcon />
                      </span>
                      <div>
                        <h3 className="included-heading">
                          {i === 4 ? (
                            <>
                              Live in{" "}
                              <span className="bento-48">48 hours</span>
                            </>
                          ) : (
                            item.heading
                          )}
                        </h3>
                        <p className="included-line">{item.line}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Reach buttons ---------- */}
        <section className="page section" id="reach" aria-labelledby="reach-title">
          <SectionHead
            eyebrow="Customers reach you directly"
            title="One tap to WhatsApp, call, or directions."
            id="reach-title"
            intro="No missed orders or bookings because a customer couldn't find your number."
          />
          <div className="section-body">
            <ul className="reach-grid">
              {REACH.map((item, i) => (
                <li key={item.heading}>
                  <Reveal delay={i * 80} className="reach-reveal">
                    <div
                      className={`reach-card${item.wa ? " reach-card--wa" : ""}`}
                    >
                      <span className="icon-tile icon-tile--lg">{item.icon}</span>
                      <h3 className="reach-heading">{item.heading}</h3>
                      <p className="reach-line">{item.line}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- How it works + 48h clock ---------- */}
        <section className="page section" id="process" aria-labelledby="process-title">
          <SectionHead
            eyebrow="How it works"
            title="Mockup first. Money second. Live in 48 hours."
            id="process-title"
          />
          <div className="section-body process-grid">
            <Reveal className="clock-card">
              <h3 className="clock-title">The 48-hour clock</h3>
              <div className="ring-wrap" aria-hidden="true">
                <svg className="ring" viewBox="0 0 120 120">
                  <circle className="ring-track" cx="60" cy="60" r="52" />
                  <circle className="ring-progress" cx="60" cy="60" r="52" />
                </svg>
                <span className="ring-centre">
                  <CountUp to={48} className="ring-figure" />
                  <span className="ring-unit">hours</span>
                </span>
              </div>
              <p className="clock-honesty">
                Not a countdown deal. Your clock starts when you approve the
                mockup.
              </p>
              <ol className="clock-stops">
                {CLOCK_STOPS.map((stop) => (
                  <li key={stop.label}>
                    <span className="clock-stop-label">{stop.label}</span>
                    <span>{stop.line}</span>
                  </li>
                ))}
              </ol>
              <p className="clock-caption">
                From approval, payment, and final content — to live.
              </p>
            </Reveal>
            <ol className="steps">
              {STEPS.map((step, index) => (
                <li className="step" key={step.heading}>
                  <Reveal delay={index * 80}>
                    <div className="step-inner">
                      <span className="step-number" aria-hidden="true">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="step-heading">{step.heading}</h3>
                        <p className="step-line">{step.line}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Pricing ---------- */}
        <section className="page section" id="pricing" aria-labelledby="pricing-title">
          <SectionHead
            eyebrow="Price"
            title="One offer. One price."
            id="pricing-title"
            intro={`$${PRICE_INTRO} intro, then $${PRICE_STANDARD}. One-time. No monthly trap.`}
          />
          <div className="section-body pricing-grid">
            <Reveal className="price-reveal">
              <div className="price-card">
                <span className="price-badge">INTRO PRICE</span>
                <h3 className="price-heading">One-page website</h3>
                <p className="price-row">
                  <span className="price-figure">${PRICE_INTRO}</span>
                  <s className="price-standard">${PRICE_STANDARD}</s>
                  <span className="price-note">
                    one-time · then ${PRICE_STANDARD}
                  </span>
                </p>
                <ul className="price-checklist">
                  {PRICE_CHECKLIST.map((item) => (
                    <li key={item}>
                      <CheckIcon className="price-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a className="cta cta--filled" href={MOCKUP_MAILTO}>
                  Show me my free mockup
                  <ArrowIcon />
                </a>
                <p className="price-under">
                  Mockup is free. You pay ${PRICE_INTRO} only when you
                  approve it.
                  <span className="price-under-small">
                    PayPal worldwide · UPI in India
                  </span>
                </p>
              </div>
            </Reveal>

            <Reveal delay={80} className="price-reveal">
              <div className="bundle-card">
                <p className="eyebrow">Also from us</p>
                <div className="bundle-icon-row">
                  <span className="icon-tile">
                    <MicIcon />
                  </span>
                  <h3 className="bundle-heading">Podcast clips + website</h3>
                </div>
                <p className="bundle-body">
                  Clips get you discovered. The page is where discovery turns
                  into listeners, guests, and sponsors. Short clips from your
                  episodes — animated subtitles, 9:16 — plus a one-page site
                  where those clips, listen links, and guest/sponsor contact
                  live together. One team, one email thread.
                </p>
                <p className="bundle-price-line">
                  Bundle pricing depends on clip volume — ask and we&rsquo;ll
                  quote it plainly.
                </p>
                <a className="cta cta--outline" href={BUNDLE_MAILTO}>
                  Ask about the bundle
                  <ArrowIcon />
                </a>
                <p className="price-under">
                  Clips + website, quoted plainly before any work.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Price comparison (market scan §5) ---------- */}
        <section className="page section" id="compare" aria-labelledby="compare-title">
          <SectionHead
            eyebrow="Rent vs own"
            title="Builders rent you a website every year. We build yours once."
            id="compare-title"
            intro="One year of DIY rent, next to our one-time done-for-you price. Bars show the stated amount — rent repeats every year, ours doesn't."
          />
          <Reveal className="section-body">
            <div className="compare-card">
              <ul className="compare-list">
                {COMPARE.map((row) => (
                  <li
                    className={`compare-row${row.us ? " compare-row--us" : ""}`}
                    key={row.name}
                  >
                    <span className="compare-name">{row.name}</span>
                    <span className="compare-bar-track" aria-hidden="true">
                      <span
                        className="compare-bar"
                        style={{
                          width: `${Math.max(3, (row.amount / 649) * 100)}%`,
                        }}
                      />
                    </span>
                    <span className="compare-price">
                      {row.price}
                      <span className="compare-period">{row.period}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="compare-foot">
                Prices checked Dec 2026 from their pricing pages; yearly
                plans paid upfront, before tax; domain/hosting terms vary.
                DIY tools can be cheaper if you have the time — Carrd is
                $19/year and you build it yourself. With us, domain and
                hosting are arranged at intake: connect a domain you own, or
                start on a clean live link and add a domain anytime. We
                confirm the exact setup before you pay.
              </p>
            </div>
          </Reveal>
        </section>

        {/* ---------- Fit / not a fit ---------- */}
        <section className="page section" id="fit" aria-labelledby="fit-title">
          <SectionHead title="Is this for you?" id="fit-title" />
          <div className="section-body fit-grid">
            <Reveal>
              <div className="fit-card fit-card--good">
                <h3 className="fit-heading">
                  <span className="fit-pill fit-pill--good">Good fit</span>
                </h3>
                <ul className="fit-list">
                  {GOOD_FIT.map((item) => (
                    <li key={item}>
                      <span className="check-disc check-disc--sm">
                        <CheckIcon />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="fit-card fit-card--not">
                <h3 className="fit-heading">
                  <span className="fit-pill">Not a fit</span>
                </h3>
                <ul className="fit-list">
                  {NOT_FIT.map((item) => (
                    <li key={item}>
                      <CrossIcon className="fit-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="page section reading" id="faq" aria-labelledby="faq-title">
          <SectionHead title="Questions, answered plainly" id="faq-title" />
          <Reveal>
            <div className="faq-list">
              {FAQ.map((item) => (
                <details className="faq-item" key={item.q}>
                  <summary className="faq-question">{item.q}</summary>
                  <p className="faq-answer">{item.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ---------- Final CTA — stage echo ---------- */}
        <section className="final-stage" id="start" aria-labelledby="start-title">
          <div className="page final-inner">
            <Reveal>
              <h2 className="final-title" id="start-title">
                See your homepage before you spend a dollar.
              </h2>
              <p className="final-body">
                Email us your name, what you do, and your Instagram, YouTube,
                or podcast link. We&rsquo;ll reply with next steps and build
                your free mockup.
              </p>
              <a className="cta cta--amber cta--big" href={MOCKUP_MAILTO}>
                Show me my free mockup
                <ArrowIcon />
              </a>
              <p className="final-micro">
                No payment now. No card asked. Just tell us about your shop.
              </p>
              <p className="final-email">
                Or write to us directly:{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="page site-footer">
        <p className="footer-brand">
          <LogoMark />
          {BRAND}
        </p>
        <p>
          {BRAND} — websites for shops, creators, and podcasters. Mockup
          first. Pay only if you love it.
        </p>
        <p>
          One-page websites in 48 hours · ${PRICE_INTRO} intro · PayPal
        </p>
        <p>
          Contact:{" "}
          <a className="footer-email" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
        <p>
          Built the same way we&rsquo;d build yours — fast, mobile-first,
          dark-mode ready.
        </p>
        <p>© 2026 {BRAND}</p>
      </footer>

      <StickyBar />
    </>
  );
}
