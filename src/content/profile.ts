export interface SkillGroup {
  group: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  shortName?: string;
  role: string;
  tagline: string;
  location: string;
  availability: string;
  email: string;
  bio: string[];
  skills: SkillGroup[];
  social: SocialLink[];
}

export const profile: Profile = {
  name: "Guruvu Gnana Maheswar",
  shortName: "Gnana Maheswar",
  role: "AI & ML Engineering Student",
  tagline:
    "I build Python and machine-learning projects, plus simple web and database tools.",
  location: "Visakhapatnam, Andhra Pradesh, India",
  availability: "Open to internships and junior roles",
  email: "mahiguruvu@gmail.com",
  bio: [
    "Motivated AI & ML Engineering student with a strong foundation in Python, Machine Learning, and Artificial Intelligence. Passionate about solving real-world problems using data-driven solutions and eager to contribute to innovative software projects while continuously learning new technologies.",
  ],
  skills: [
    { group: "Programming", items: ["Python", "Java", "C"] },
    { group: "Web", items: ["HTML", "CSS"] },
    { group: "Database", items: ["SQL"] },
    {
      group: "Core",
      items: ["Machine Learning", "Data Structures & Algorithms", "OOP"],
    },
    { group: "Tools", items: ["Git", "GitHub", "MS Office"] },
    {
      group: "Education",
      items: [
        "B.Tech, CSE (Artificial Intelligence & Machine Learning) — Raghu Engineering College. Expected graduation 2027, CGPA 7.3.",
      ],
    },
    {
      group: "Certifications",
      items: [
        "Introduction to Artificial Intelligence",
        "Python Programming",
        "Machine Learning Fundamentals",
      ],
    },
    { group: "Languages", items: ["English", "Telugu", "Hindi"] },
  ],
  social: [],
};
