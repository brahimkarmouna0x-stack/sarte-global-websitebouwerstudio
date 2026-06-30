import Link from "next/link";

import { STUDIO_SOLUTIONS, STUDIO_SOLUTIONS_SECTION } from "@/constants/studio-sections";

import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

export function StudioSolutions() {
  return (
    <section className="studio-sol cv-section" id="website-oplossingen" aria-labelledby="studio-sol-h">
      <Container>
        <Reveal as="header" className="section-head">
          <div>
            <span className="eyebrow">{STUDIO_SOLUTIONS_SECTION.eyebrow}</span>
            <h2 className="h2" id="studio-sol-h">
              {STUDIO_SOLUTIONS_SECTION.titleLead} <em>{STUDIO_SOLUTIONS_SECTION.titleEm}</em>
            </h2>
          </div>
          <p className="sub">{STUDIO_SOLUTIONS_SECTION.sub}</p>
        </Reveal>

        <div className="studio-sol__groups">
          {STUDIO_SOLUTIONS.map((group, gi) => (
            <Reveal key={group.category} index={gi} className="studio-sol__group">
              <h3 className="studio-sol__category">{group.category}</h3>
              <ul className="studio-sol__list">
                {group.items.map((item) => (
                  <li key={item.label} className="studio-sol__item">
                    <Link href={item.href} className="studio-sol__link">
                      <span className="studio-sol__label">{item.label}</span>
                      <span className="studio-sol__item-desc">{item.description}</span>
                      <span className="studio-sol__arrow" aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal as="div" className="studio-sol__foot">
          <Link href={STUDIO_SOLUTIONS_SECTION.ctaHref} className="btn btn-ghost">
            {STUDIO_SOLUTIONS_SECTION.ctaLabel} <span className="arr">→</span>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
