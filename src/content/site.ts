// All site wording lives here, so it can be edited in one place.
// Anything with `placeholder: true` is waiting on real details from the founder
// and shows a dashed "To confirm" marker on the page until it is filled in.

export type Text = { text: string; placeholder?: boolean };

export const site = {
  name: "Lanka Incorporated",
  shortName: "Lanka",
  url: "https://lankaincorporated.com",
  tagline: "Technology for national security",
  description:
    "Lanka Incorporated is an early-stage technology company building for national security, with a focus on engineering rigour, reliability and responsible use.",
  email: { text: "hello@lankaincorporated.com", placeholder: true } as Text,
  location: { text: "City, Country", placeholder: true } as Text,
  founded: "2026",
};

export const nav = [
  { label: "Mission", href: "#mission" },
  { label: "Principles", href: "#principles" },
  { label: "Company", href: "#company" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Early-stage · Founded 2026",
  title: ["Engineering for the", "security of nations."],
  body:
    "Lanka Incorporated is a new technology company working on national security. We are starting small, building carefully and talking with the people who will rely on our work.",
};

export const mission = {
  heading: "Why we exist",
  intro: {
    text:
      "A short paragraph in the founder's own words on what problem Lanka Incorporated wants to solve and for whom.",
    placeholder: true,
  } as Text,
  pillars: [
    {
      title: "Sovereign capability",
      body: "We believe nations should be able to design, build and maintain the technology they depend on.",
    },
    {
      title: "Engineering rigour",
      body: "Reliability is earned through careful design, honest testing and clear documentation.",
    },
    {
      title: "Long-term partnership",
      body: "We work closely with the people who use our work and stay accountable after delivery.",
    },
  ],
};

export const focus = {
  heading: "What we are working on",
  body: {
    text:
      "One or two sentences describing the company's first area of work, written by the founder.",
    placeholder: true,
  } as Text,
  note: "We share details with partners and qualified organisations on request.",
};

export const principles = {
  heading: "How we work",
  items: [
    {
      title: "Lawful and accountable",
      body: "We work only with legitimate institutions and in line with applicable national and international law, including export controls.",
    },
    {
      title: "Human judgement first",
      body: "People stay in charge of consequential decisions. Our work is built to support that, not replace it.",
    },
    {
      title: "Security by default",
      body: "We protect the information entrusted to us and keep access limited to those who need it.",
    },
    {
      title: "Plain speaking",
      body: "We say what our work can and cannot do. We would rather under-promise than overstate.",
    },
  ],
};

export const company = {
  heading: "The company",
  facts: [
    { label: "Founded", value: { text: "2026" } as Text },
    { label: "Stage", value: { text: "Early stage", placeholder: true } as Text },
    { label: "Based in", value: site.location },
    { label: "Registered as", value: { text: "Legal entity name", placeholder: true } as Text },
  ],
  team: [
    {
      name: { text: "Founder name", placeholder: true } as Text,
      role: "Founder",
      bio: { text: "A two-line bio, if the founder wants to be named.", placeholder: true } as Text,
    },
  ],
};

export const careers = {
  heading: "Build with us",
  body: "We are looking to meet engineers, researchers and advisers who care about doing difficult work well. If that is you, we would like to hear from you.",
  cta: "Introduce yourself",
};

export const contact = {
  heading: "Get in touch",
  body: "For partnerships, careers or general questions, write to us and we will reply.",
};
