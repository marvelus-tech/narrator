import Link from "next/link";
import { CinemaHero } from "@/components/cinema-hero";
import { pageMeta } from "@/server/meta";
import { creditExamples, landing, steps } from "@/shared/content";
import { pages, routes } from "@/shared/routes";

export const metadata = pageMeta("home");

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Nr8tr",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "15", priceCurrency: "USD" },
    description: pages.home.description,
  };
  return (
    <div className="cinema landing">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="wrap">
        <CinemaHero />
        <section className="section-spacious" aria-labelledby="steps-title">
          <p className="kicker">Three steps</p>
          <h2 id="steps-title">From idea to priced clip</h2>
          <div className="steps">
            {steps.map((step) => (
              <article key={step.n} className="panel">
                <p className="num">{step.n}</p>
                <h3>{step.title}</h3>
                <p className="muted">{step.body}</p>
              </article>
            ))}
          </div>
          <p>
            <Link className="btn-ghost" href={routes.how}>
              Learn the full workflow
            </Link>
          </p>
        </section>
        <section className="section-spacious" aria-labelledby="pricing-teaser-title">
          <h2 id="pricing-teaser-title">Know the cost before you roll</h2>
          <p className="lede">Sample quotes from today&apos;s catalog. Your project may differ.</p>
          <div className="landing-teaser cinema-ledger-ticker">
            {creditExamples.map((item) => (
              <p key={item.label} className="landing-teaser-row">
                <span>
                  <strong>{item.label}</strong>
                  <span className="muted"> {item.detail}</span>
                </span>
                <span className="cinema-price">
                  {item.credits} cr · {item.dollars}
                </span>
              </p>
            ))}
          </div>
          <p className="muted cinema-limit">{landing.limit}</p>
          <p>
            <Link className="btn-ghost" href={routes.pricing}>
              See full pricing
            </Link>
          </p>
        </section>
        <section className="landing-cta-band" aria-labelledby="cta-title">
          <h2 id="cta-title">Ready when you are</h2>
          <p className="lede">Create a free account, verify email, and try your first scene with 15 credits.</p>
          <Link className="btn" href={routes.signup}>
            Create free account
          </Link>
        </section>
      </div>
    </div>
  );
}