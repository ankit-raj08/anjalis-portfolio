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
      id: "content-seo-strategist",
      role: "Content Writer & SEO Strategist",
      company: "Savitar Realty",
      period: "2024 — Present",
      location: "Remote / India",
      type: "Full-time",
      summary:
        "Leading website copy, architectural storytelling, and organic search strategy across real estate portals and social channels.",
      highlights: [
        "Crafted conversion-focused landing pages, 360° property tour narratives, and brand messaging.",
        "Managed editorial calendars and copywriting for @savitar.realty and @savitar.invest.",
        "Aligned keyword research with high-intent buyer journeys to grow organic visibility.",
      ],
    },
    {
      id: "creative-copywriter",
      role: "Creative Copywriter & Social Media",
      company: "Dawn & Dusk Studio / Upframe Studio",
      period: "2023 — 2024",
      location: "Remote",
      type: "Contract",
      summary:
        "Developed studio narratives, 3D architectural flythrough scripts, and multi-platform social content for design-led brands.",
      highlights: [
        "Wrote website copy and project case studies tailored to architectural visualization clients.",
        "Structured LinkedIn and YouTube content hooks to strengthen brand authority.",
      ],
    },
    {
      id: "content-marketing-intern",
      role: "Content & Marketing Associate",
      company: "Gogo Trips",
      period: "2022 — 2023",
      location: "Remote",
      type: "Freelance",
      summary:
        "Produced travel and cultural destination landing pages with a focus on clarity, reader engagement, and on-page SEO.",
      highlights: [
        "Authored long-form destination guides and event inauguration pages.",
        "Collaborated with design and marketing teams to maintain consistent editorial voice.",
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
      image: "https://savitarrealty.com/_next/image?url=%2Fimages%2Fhero-bg.png&w=1920&q=85",
      items: [
        {
          label: "Savitar Realty",
          subtitle: "Real estate portal copy & 360° tour descriptions",
          image: "https://savitarrealty.com/_next/image?url=%2Fimages%2Fhero-bg.png&w=1920&q=85",
          href: "https://savitarrealty.com/",
        },
        {
          label: "Dawn & Dusk Studio",
          subtitle: "Architectural visualization & 3D flythrough copy",
          image: "https://d2fy5i6zi6y9y9.cloudfront.net/dawnduskstudio/dds-cms/seo/opengraph-image.webp",
          href: "https://dawnduskstudio.com",
        },
        {
          label: "Gogo Trips — Paris",
          subtitle: "BAPS Mandir Paris inauguration landing page",
          image: "https://gogotripsus.com/wp-content/uploads/2023/01/Artboard-2.png",
          href: "https://gogotripsus.com/baps-swaminarayan-hindu-mandir-paris/",
        },
        {
          label: "Upframe Studio",
          subtitle: "Website content & studio narrative",
          image: "/images/work-website.jpg",
          href: "https://dev.upframestudio.com",
        },
        {
          label: "Savitar Realty Groups",
          subtitle: "Group portal & property copy",
          image: "/images/work-website.jpg",
          href: "https://groups.savitarrealty.in/",
        },
      ],
    },
    {
      id: "instagram",
      title: "Instagram",
      image: "https://instagram.famd4-1.fna.fbcdn.net/v/t51.82787-19/619750837_17857839687597734_5292292537170368973_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=107&_nc_map=urlgen_bucketless&ig_cache_key=GLWl8CSm-ghPnHE-AM2ZfdUFAHJJbmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=CsCPcAW4NK0Q7kNvwHEkVZ1&_nc_oc=AdpWaqaV89Zu4MN4nwY_uGnlPqDM0nZeL9aNeVfvQKEJStC-AVcaXZwMpv_-jDLSZkRv8eefzxRjQRZPx6nY_VKW&_nc_zt=24&_nc_ht=instagram.famd4-1.fna&_nc_gid=pMu-7gud_-bDdB22xj3sXw&_nc_ss=7b7a8&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQW5p9U--L9tIaXxXk71LBHkPO-BNrFjageqIg8DLUNosA&oe=6B2F6BB2",
      items: [
        {
          label: "@savitar.realty",
          subtitle: "1,089 followers · Ghar se Ghar Tak ki Kahani",
          image: "https://instagram.famd4-1.fna.fbcdn.net/v/t51.82787-19/619750837_17857839687597734_5292292537170368973_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=107&_nc_map=urlgen_bucketless&ig_cache_key=GLWl8CSm-ghPnHE-AM2ZfdUFAHJJbmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=CsCPcAW4NK0Q7kNvwHEkVZ1&_nc_oc=AdpWaqaV89Zu4MN4nwY_uGnlPqDM0nZeL9aNeVfvQKEJStC-AVcaXZwMpv_-jDLSZkRv8eefzxRjQRZPx6nY_VKW&_nc_zt=24&_nc_ht=instagram.famd4-1.fna&_nc_gid=pMu-7gud_-bDdB22xj3sXw&_nc_ss=7b7a8&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQW5p9U--L9tIaXxXk71LBHkPO-BNrFjageqIg8DLUNosA&oe=6B2F6BB2",
          href: "https://www.instagram.com/savitar.realty?hvrq=cHhpb3J1eHZocnJ1",
        },
        {
          label: "@savitar.invest",
          subtitle: "Real estate investment & NRI insights",
          image: "https://instagram.famd4-1.fna.fbcdn.net/v/t51.82787-19/733955023_18035007185639403_7139645884322260698_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=109&_nc_map=urlgen_bucketless&ig_cache_key=GM9DvyvrV9JUvhJAANqmG7UaHhVjbmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=ey8ImD-KdRkQ7kNvwFq5VTH&_nc_oc=AdpfriuQPjGyqOYSyhG2knmPf-xLnM5TSOImc-dbKAVQm_GAVdr9qaV3i0RYxsJON9HQvHar-HCkGoFnWiry6iej&_nc_zt=24&_nc_ht=instagram.famd4-1.fna&_nc_gid=qE68NsUSWdG0NCwb9HKJoA&_nc_ss=7b7a8&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQV2xEY_QL1Sh0bZG8WV290xM-XtC32ZhYd1mFAG-n8mfA&oe=6B2F6EAD",
          href: "https://www.instagram.com/savitar.invest?knvt=MWI1NDdtdWF5YWF2MA==",
        },
        {
          label: "@savitar.homes",
          subtitle: "Buyer tips & Ahmedabad property guidance",
          image: "https://instagram.famd4-1.fna.fbcdn.net/v/t51.82787-19/741839578_18163536004415888_5455648484745571395_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=111&_nc_map=urlgen_bucketless&ig_cache_key=GNqSNyyQgWjHo4dAAENsqEBkW7ZLbmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=yP8NBq9KZHoQ7kNvwGiHye-&_nc_oc=AdqW81VbO3-ou5KY9zTPcrJix5I8hE9cEcvqrCi0a4CaGhs7_8e-9veJ3TX6sciLvFCylPYAJ0SFCRnew5e2Wwpn&_nc_zt=24&_nc_ht=instagram.famd4-1.fna&_nc_gid=-EVzK1dNLHe1d_xcmxguqg&_nc_ss=7b7a8&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQW6E9tLBG3Mr3LDegoVMaO-y16qi-KFPJ2Qa6abzbZbpQ&oe=6B2F4E79",
          href: "https://www.instagram.com/savitar.homes?avpt=MWhhOWNocmhhNm44cQ==",
        },
        {
          label: "@dawndusk.studio",
          subtitle: "819 followers · Visual identity, CGI & brand films",
          image: "https://instagram.famd4-1.fna.fbcdn.net/v/t51.82787-19/753445346_17942770569270070_8161746025057327575_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=111&_nc_map=urlgen_bucketless&ig_cache_key=GOKp6Cw2UxHS2r4-ANeZf1rEWERxbmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=opcWmXXr1tAQ7kNvwGONb5u&_nc_oc=Adom8pDIp8yHpF39_4vYPDwv_yfhb9u-QuPPFAP6Yo4gnB1_Fh0GBIMLF5gI5pbC7I5pkvye41DNl39iAFmpvvJB&_nc_zt=24&_nc_ht=instagram.famd4-1.fna&_nc_gid=k9BygznCaPjQeFhhmb1VgA&_nc_ss=7b7a8&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQUsFukjomQjbTGdn9XuWWDYWiiBsAnlpaMZvcwJqJdVHA&oe=6B2F4F65",
          href: "https://www.instagram.com/dawndusk.studio?cnvx=MWh0a3FnY2YxZDJpZQ==",
        },
        {
          label: "@gogotripsusa",
          subtitle: "485 followers · USA travel agency & global getaways",
          image: "https://instagram.famd4-1.fna.fbcdn.net/v/t51.82787-19/535201568_17859214542471271_1826115974858572672_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=109&_nc_map=urlgen_bucketless&ig_cache_key=GCCH5h9ngMVq3HI-AICDHNDNqlcZbmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=PHJ5q_g-9rMQ7kNvwGCuxTU&_nc_oc=AdppqnRO2daHMiZkiKkuqKK07DqwRX-cskhSyiaFL35SDOpJzbMNGbxmdilMCH77X9ASE9MPb2tbaWOBRWHqVthZ&_nc_zt=24&_nc_ht=instagram.famd4-1.fna&_nc_gid=vr1fjWTYDwcaCo7eLILLVQ&_nc_ss=7b7a8&_nc_ct=FQQlChUKLDwVAhUCAAAA&oh=00_AQV4OEB5qxlBIIaeNCv1YrCBNMDGdFNufhBDLffaRVgrjg&oe=6B2F5B96",
          href: "https://www.instagram.com/gogotripsusa?evlk=cXFlODh2NXB1YjFm",
        },
      ],
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      image: "https://media.licdn.com/dms/image/v2/D4D3DAQFuATI-_SapqA/image-scale_127_750/B4DZbH83aiGUAM-/0/1747111344523/rysysth_cover?e=1798491600&v=beta&t=eIYvV7Q9Icjn0lkd_UroCMOeLQUUFqO2rW-iA12mbL4",
      items: [
        {
          label: "Rysysth Technologies",
          subtitle: "B2B & tech brand voice",
          image: "https://media.licdn.com/dms/image/v2/D4D3DAQFuATI-_SapqA/image-scale_127_750/B4DZbH83aiGUAM-/0/1747111344523/rysysth_cover?e=1798491600&v=beta&t=eIYvV7Q9Icjn0lkd_UroCMOeLQUUFqO2rW-iA12mbL4",
          href: "https://www.linkedin.com/company/rysysth/",
        },
        {
          label: "Savitar Realty Portal",
          subtitle: "Corporate & property updates",
          image: "https://media.licdn.com/dms/image/v2/D4D3DAQFYMQm630Z92Q/image-scale_127_750/B4DZ3NpPyVJAAQ-/0/1777271635559/savitar_realty_portal_cover?e=1798491600&v=beta&t=V6kx68FEXB_7_2J-CctAdhxqfsa34N32cV_xKqSCJ7c",
          href: "https://www.linkedin.com/company/savitar-realty-portal/",
        },
      ],
    },
    {
      id: "youtube",
      title: "YouTube",
      image: "https://i.ytimg.com/vi/bsJkQGUKc1A/maxresdefault.jpg",
      items: [
        {
          label: "Savitar Realty Channel",
          subtitle: "Honest property reviews, facts & data",
          image: "https://yt3.googleusercontent.com/tMwOXJr7iW5hDqwtXvhwzh3KtWU2A-m4t21W5PfAmY3ihCmBkxbD5uz00Cao0rdN25PsPS5M=s900-c-k-c0x00ffffff-no-rj",
          href: "https://youtube.com/@savitarrealty?si=WdTYQNqrKGcBOYsw",
        },
        {
          label: "Cursor AI Tutorial",
          subtitle: "10x Your Coding Productivity in 2026",
          image: "https://i.ytimg.com/vi/bsJkQGUKc1A/maxresdefault.jpg",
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
