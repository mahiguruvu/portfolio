export type BodyBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  year?: number;
  role: string;
  stack: string[];
  tags: string[];
  featured?: boolean;
  links: ProjectLink[];
  body: BodyBlock[];
}

export const projects: Project[] = [
  {
    slug: "student-performance-prediction",
    title: "Student Performance Prediction",
    summary:
      "A machine-learning project that predicts student performance, covering data preprocessing, feature selection, model evaluation, and comparison of algorithms in Python.",
    role: "Developer",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    tags: ["Machine Learning", "Python"],
    featured: true,
    links: [],
    body: [
      { type: "h2", text: "What I did" },
      {
        type: "ul",
        items: [
          "Built a predictive model using Python, Pandas, NumPy and Scikit-learn.",
          "Performed data preprocessing, feature selection and model evaluation.",
          "Compared algorithms to improve prediction accuracy.",
        ],
      },
    ],
  },
  {
    slug: "library-management-system",
    title: "Library Management System",
    summary:
      "A Python application for managing library records, with add, search, issue, and return operations backed by file handling.",
    role: "Developer",
    stack: ["Python"],
    tags: ["Python", "File handling"],
    featured: false,
    links: [],
    body: [
      { type: "h2", text: "Features" },
      {
        type: "ul",
        items: [
          "Developed a Python-based application to manage library records.",
          "Implemented add, search, issue and return book operations using file handling.",
        ],
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
