export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  summary: string;
  tags: string[];
  href?: string;
}

export interface WorkLink {
  label: string;
  subtitle?: string;
  image: string;
  href: string;
}

export interface WorkCategory {
  id: string;
  title: string;
  image: string;
  items: WorkLink[];
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface AboutDetails {
  firstName: string;
  lastName: string;
  education: string;
  focus: string;
  bio: string;
  technicalBadges: string[];
  technicalSkills: string[];
  softSkills: string[];
  languages: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  type?: string;
  summary: string;
  highlights: string[];
}

export interface PortfolioData {
  name: string;
  role: string;
  headline: string;
  intro: string;
  about: string[];
  aboutDetails: AboutDetails;
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  workCategories: WorkCategory[];
  email: string;
  socials: SocialLink[];
}

export const portfolioData: PortfolioData = {
  name: "Anjali Dhull",
  role: "Content Writer · Social Media & Marketing · Copywriter",
  headline: "Words that turn attention into brand growth.",
  intro:
    "Content Writer and Marketing professional with an M.Com in Business Management—combining analytical thinking, SEO strategy, and creative storytelling.",
  about: [
    "Content Writer and Marketing professional with an M.Com in Business Management—combining analytical thinking, SEO strategy, and creative storytelling.",
  ],
  aboutDetails: {
    firstName: "Anjali",
    lastName: "Dhull",
    education: "M.Com in Business Management",
    focus: "Content, SEO & Brand Storytelling",
    bio: "I'm a content writer and marketing professional who turns complex ideas into clear, engaging stories. With a background in business management, I blend analytical SEO strategy with creative copywriting to help brands grow.",
    technicalBadges: ["SEO", "Copy", "Social", "CMS"],
    technicalSkills: ["Content Writing", "SEO Strategy", "Brand Copy"],
    softSkills: [
      "Storytelling",
      "Research",
      "Adaptability",
      "Communication",
      "Creative Strategy",
    ],
    languages: ["English (Fluent)", "Hindi (Native)"],
  },
  experiences: [
    {
      id: "savitara-infotel",
      role: "Content Writer & SME",
      company: "Savitara Infotel",
      period: "Jan 2026 — Present",
      type: "Full-time",
      summary:
        "Serving as Content Writer & Subject Matter Expert (SME).",
      highlights: [],
    },
    {
      id: "rysysth-technologies",
      role: "Content Writer",
      company: "Rysysth Technologies",
      period: "Sep 2025 — Jan 2026",
      location: "Ahmedabad, Gujarat, India",
      type: "Full-time & Internship",
      summary:
        "Progressed from a hybrid Content Writer internship into a full-time on-site Content Writer role.",
      highlights: [
        "Content Writer — Full-time On-site (Dec 2025 - Jan 2026).",
        "Content Writer — Internship | Hybrid (Sep 2025 - Nov 2025).",
      ],
    },
    {
      id: "icytales",
      role: "Content Writing Intern",
      company: "ICytales",
      period: "Nov 2022 — Jan 2023",
      type: "Internship",
      summary:
        "Produced SEO-oriented editorial articles and built foundational content marketing skills.",
      highlights: [
        "Wrote and published 20+ articles.",
        "Developed hands-on experience in content marketing, SEO and audience-focused writing.",
      ],
    },
    {
      id: "quickride",
      role: "Marketing Intern",
      company: "Quickride",
      period: "May 2019 — Jun 2019",
      type: "Internship",
      summary:
        "Assisted with marketing campaigns, lead generation, and audience research.",
      highlights: [
        "Supported marketing campaigns and lead generation activities.",
        "Contributed to consumer-behaviour analysis.",
      ],
    },
  ],
  projects: [
    {
      id: "project-one",
      title: "Project One",
      year: "2026",
      summary:
        "Placeholder summary describing the problem, approach, and outcome in one concise sentence.",
      tags: ["Next.js", "TypeScript", "Design System"],
      href: "#",
    },
    {
      id: "project-two",
      title: "Project Two",
      year: "2025",
      summary:
        "Placeholder summary describing the problem, approach, and outcome in one concise sentence.",
      tags: ["React", "Tailwind CSS", "Architecture"],
      href: "#",
    },
  ],
  workCategories: [
    {
      id: "website-content",
      title: "Website Content",
      image: "/images/works/site-savitar-realty.png",
      items: [
        {
          label: "Savitar Realty",
          subtitle: "Real estate portal copy & 360° tour descriptions",
          image: "/images/works/site-savitar-realty.png",
          href: "https://savitarrealty.com/",
        },
        {
          label: "Dawn & Dusk Studio",
          subtitle: "Architectural visualization & 3D flythrough copy",
          image: "/images/works/site-dawn-dusk-studio.png",
          href: "https://dawnduskstudio.com",
        },
        {
          label: "Gogo Trips — Paris",
          subtitle: "BAPS Mandir Paris inauguration landing page",
          image: "/images/works/site-gogo-trips-paris.png",
          href: "https://gogotripsus.com/baps-swaminarayan-hindu-mandir-paris/",
        },
        {
          label: "Upframe Studio",
          subtitle: "Website content & studio narrative",
          image: "/images/works/site-upframe-studio.png",
          href: "https://dev.upframestudio.com",
        },
        {
          label: "Savitar Realty Groups",
          subtitle: "Group portal & property copy",
          image: "/images/works/site-savitar-groups.png",
          href: "https://groups.savitarrealty.in/",
        },
      ],
    },
    {
      id: "instagram",
      title: "Instagram",
      image: "/images/works/ig-savitar-realty.png",
      items: [
        {
          label: "@savitar.realty",
          subtitle: "1,089 followers · Ghar se Ghar Tak ki Kahani",
          image: "/images/works/ig-savitar-realty.png",
          href: "https://www.instagram.com/savitar.realty?hvrq=cHhpb3J1eHZocnJ1",
        },
        {
          label: "@savitar.invest",
          subtitle: "Real estate investment & NRI insights",
          image: "/images/works/ig-savitar-invest.png",
          href: "https://www.instagram.com/savitar.invest?knvt=MWI1NDdtdWF5YWF2MA==",
        },
        {
          label: "@savitar.homes",
          subtitle: "Buyer tips & Ahmedabad property guidance",
          image: "/images/works/ig-savitar-homes.png",
          href: "https://www.instagram.com/savitar.homes?avpt=MWhhOWNocmhhNm44cQ==",
        },
        {
          label: "@dawndusk.studio",
          subtitle: "819 followers · Visual identity, CGI & brand films",
          image: "/images/works/ig-dawndusk-studio.png",
          href: "https://www.instagram.com/dawndusk.studio?cnvx=MWh0a3FnY2YxZDJpZQ==",
        },
        {
          label: "@gogotripsusa",
          subtitle: "485 followers · USA travel agency & global getaways",
          image: "/images/works/ig-gogotripsusa.png",
          href: "https://www.instagram.com/gogotripsusa?evlk=cXFlODh2NXB1YjFm",
        },
      ],
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      image: "/images/works/li-rysysth.png",
      items: [
        {
          label: "Rysysth Technologies",
          subtitle: "B2B & tech brand voice",
          image: "/images/works/li-rysysth.png",
          href: "https://www.linkedin.com/company/rysysth/",
        },
        {
          label: "Savitar Realty Portal",
          subtitle: "Corporate & property updates",
          image: "/images/works/li-savitar-portal.png",
          href: "https://www.linkedin.com/company/savitar-realty-portal/",
        },
      ],
    },
    {
      id: "youtube",
      title: "YouTube",
      image: "/images/works/yt-savitar-realty.png",
      items: [
        {
          label: "Savitar Realty Channel",
          subtitle: "Honest property reviews, facts & data",
          image: "/images/works/yt-savitar-realty.png",
          href: "https://youtube.com/@savitarrealty?si=WdTYQNqrKGcBOYsw",
        },
        {
          label: "Cursor AI Tutorial",
          subtitle: "10x Your Coding Productivity in 2026",
          image: "/images/works/yt-cursor-ai.png",
          href: "https://youtu.be/bsJkQGUKc1A?si=bQZfb9ipy5ZK1AO5",
        },
      ],
    },
  ],
  email: "anjalidhull200@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
};
