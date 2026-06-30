import { STUDIO_PROCESS_SECTION, STUDIO_PROCESS_STEPS } from "@/constants/studio-sections";

import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

export function StudioProcess() {
  return (
    <section className="studio-proc cv-section" id="creatief-proces" aria-labelledby="studio-proc-h">
      <Container>
        <Reveal as="header" className="section-head centered">
          <div>
            <span className="eyebrow">{STUDIO_PROCESS_SECTION.eyebrow}</span>
            <h2 className="h2" id="studio-proc-h">
              {STUDIO_PROCESS_SECTION.titleLead} <em>{STUDIO_PROCESS_SECTION.titleEm}</em>
            </h2>
          </div>
          <p className="sub">{STUDIO_PROCESS_SECTION.sub}</p>
        </Reveal>

        <div className="studio-proc__track">
          {STUDIO_PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} index={index} className="studio-proc__step">
              <div className="studio-proc__connector" aria-hidden="true" />
              <div className="studio-proc__dot" aria-hidden="true" />
              <span className="studio-proc__num">{step.number}</span>
              <h3 className="studio-proc__phase">{step.phase}</h3>
              <p className="studio-proc__desc">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
