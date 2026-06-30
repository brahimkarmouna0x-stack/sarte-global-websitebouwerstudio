import { STUDIO_WHY_PILLARS, STUDIO_WHY_SECTION } from "@/constants/studio-sections";

import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

export function StudioWhy() {
  return (
    <section className="studio-why cv-section" id="waarom-studio" aria-labelledby="studio-why-h">
      <Container>
        <Reveal as="header" className="section-head">
          <div>
            <span className="eyebrow">{STUDIO_WHY_SECTION.eyebrow}</span>
            <h2 className="h2" id="studio-why-h">
              {STUDIO_WHY_SECTION.titleLead} <em>{STUDIO_WHY_SECTION.titleEm}</em>
            </h2>
          </div>
          <p className="sub">{STUDIO_WHY_SECTION.sub}</p>
        </Reveal>

        <div className="studio-why__grid">
          {STUDIO_WHY_PILLARS.map((pillar, index) => (
            <Reveal key={pillar.number} index={index} className="studio-why__card">
              <span className="studio-why__num">{pillar.number}</span>
              <h3 className="studio-why__title">{pillar.title}</h3>
              <p className="studio-why__desc">{pillar.description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
