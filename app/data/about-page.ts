export type AboutSlideId = "vision" | "mission" | "clients";

export type AboutSlide = {
  id: AboutSlideId;
  label: string;
  statement: string;
  industries?: string[];
};

export type TeamMember = {
  name: string;
  role: string;
  photo?: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Jeffery Nwankwo",
    role: "Founder and Creative director",
    photo: "/images/team/jeffery-nwankwo.jpg",
  },
  {
    name: "Maxmillian Ogbuabor",
    role: "AI Backend Engineer and HOF",
    photo: "/images/team/maxmillian-ogbuabor.jpg",
  },
  {
    name: "Daniel T. Nnalue",
    role: "Video editor & Motion designer",
    photo: "/images/team/daniel-nnalue.jpg",
  },
  {
    name: "Victor Maxwell",
    role: "Social media & Marketing strategist",
    photo: "/images/team/victor-maxwell.jpg",
  },
];

export const aboutSlides: AboutSlide[] = [
  {
    id: "vision",
    label: "Our Vision",
    statement:
      "Our ambition is to become one of Africa’s most respected creative studios, empowering businesses to grow through strategic design, branding and visual communication.",
  },
  {
    id: "mission",
    label: "Our Mission",
    statement:
      "Help businesses communicate with clarity, build trust and achieve their goals. We do this through thoughtful design, creative strategy and exceptional client service.",
  },
  {
    id: "clients",
    label: "Our Clients",
    statement: "We work with people who take their business seriously.",
    industries: [
      "SMEs",
      "Professional service firms",
      "Startups",
      "Corporate organizations",
      "Non-Profit",
      "Technology Companies",
      "Real estate & construction",
    ],
  },
];
