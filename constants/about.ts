import type { AboutCompanyContent } from "@/types";

export const ABOUT_COMPANY = {
  eyebrow: "Over Website Bouwer Studio",
  brand: "Website Bouwer Studio",
  titleLead: "is het bureau achter",
  titleEm: "websites",
  titleTail: "die écht resultaat opleveren.",
  mediaImage: "/images/company-img.webp",
  mediaAlt:
    "Binnen bij Website bouwer Studio — onze werkplek waar premium, moderne websites worden gebouwd voor bedrijven en ondernemers in Nederland.",
  mediaCaption: "Website bouwer Studio · Nederland",
  lead: "Website bouwer Studio is een premium website design & development bureau. We bouwen professionele, moderne en conversiegerichte websites voor bedrijven en ondernemers in Nederland — met een focus op sterke SEO, snelle oplevering en meetbare resultaten.",
  paragraphs: [
    "Website bouwer Studio is opgericht met één duidelijk doel: elke Nederlandse ondernemer en elk bedrijf een professionele, toekomstbestendige website geven die past bij de ambities van vandaag. Onze ervaren designers en developers werken vanaf dag één samen — geen overdrachten, geen verborgen kosten, alleen werk dat live gaat.",
    "Naast websites bouwt Website bouwer Studio webshops, landingspagina's en complete digitale groeitrajecten — denk aan SEO, UI/UX design, website onderhoud en technische optimalisatie. Eén partner voor jouw digitale aanwezigheid, die meegroeit met jouw bedrijf.",
  ],
  pillars: [
    {
      title: "Alleen senior specialisten",
      description:
        "Elk project bij Websitebouwer Studio wordt geleid door ervaren designers, developers en strategen — niet door juniors die op jouw kosten leren.",
    },
    {
      title: "Eén team voor alles",
      description:
        "Bij Websitebouwer Studio zitten strategie, design en development in hetzelfde team. Sneller schakelen, minder verlies tussen disciplines.",
    },
    {
      title: "Resultaat boven uren",
      description:
        "We sturen op zichtbaarheid, conversie en groei — niet op opgeleverde uren of bestanden.",
    },
    {
      title: "Modern, snel & vindbaar",
      description:
        "Elke website wordt gebouwd op een snelle, moderne basis met sterke technische SEO — klaar om gevonden te worden in Google.",
    },
  ],
  metrics: [
    { value: "150+", label: "Projecten opgeleverd" },
    { value: "98%", label: "Tevreden klanten" },
    { value: "2 wk", label: "Gemiddelde oplevertijd" },
    { value: "NL", label: "Werkzaam in heel Nederland" },
  ],
  badge: "WEBSITEBOUWER STUDIO · PREMIUM WEBSITE DEVELOPMENT · NEDERLAND",
  ctaLabel: "Plan kennismaking",
  ctaHref: "#cta",
  secondaryLabel: "Lees ons verhaal",
  secondaryHref: "/over-ons",
} as const satisfies AboutCompanyContent;
