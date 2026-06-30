import Link from "next/link";

import {
  STUDIO_ADV_CTA,
  STUDIO_ADV_FEATURES,
  STUDIO_ADV_SECTION,
  STUDIO_ADV_STATS,
} from "@/constants/studio-sections";

import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

export function StudioAdvantages() {
  return (
    <section className="studio-adv cv-section" id="studio-voordelen" aria-labelledby="studio-adv-h">
      <Container>
        <Reveal as="header" className="section-head">
          <div>
            <span className="eyebrow">{STUDIO_ADV_SECTION.eyebrow}</span>
            <h2 className="h2" id="studio-adv-h">
              {STUDIO_ADV_SECTION.titleLead} <em>{STUDIO_ADV_SECTION.titleEm}</em>
            </h2>
          </div>
          <p className="sub">{STUDIO_ADV_SECTION.sub}</p>
        </Reveal>

        <div className="studio-adv__stats">
          {STUDIO_ADV_STATS.map((stat, index) => (
            <Reveal key={stat.label} index={index} className="studio-adv__stat">
              <span className="studio-adv__stat-value">{stat.value}</span>
              <span className="studio-adv__stat-label">{stat.label}</span>
            </Reveal>
          ))}
        </div>

        <Reveal className="studio-adv__features">
          <ul className="studio-adv__feat-list">
            {STUDIO_ADV_FEATURES.map((feature) => (
              <li key={feature} className="studio-adv__feat-item">
                <span className="studio-adv__feat-check" aria-hidden="true">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal as="div" className="studio-adv__cta">
          <h3 className="studio-adv__cta-heading">{STUDIO_ADV_CTA.heading}</h3>
          <div className="studio-adv__cta-actions">
            <Link href={STUDIO_ADV_CTA.primaryHref} className="btn btn-primary">
              {STUDIO_ADV_CTA.primaryLabel} <span className="arr">→</span>
            </Link>
            <Link href={STUDIO_ADV_CTA.secondaryHref} className="btn btn-ghost">
              {STUDIO_ADV_CTA.secondaryLabel}
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
