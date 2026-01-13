import {
  Code,
  Layout,
  Server,
  Database,
  Brain,
  GitBranch,
  Wrench,
} from "lucide-react";

const skillCategories = [
  {
    icon: Code,
    title: "Languages",
    skills: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    icon: Layout,
    title: "Frontend",
    skills: [
      "React (Hooks, Components)",
      "Next.js (App Router)",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "Performance & A11y",
    ],
  },
  {
    icon: Server,
    title: "Backend",
    skills: [
      "Node.js (LTS)",
      "Express.js",
      "RESTful APIs",
      "TypeScript Patterns",
      "JWT Auth",
      "Zod Validation",
    ],
  },
  {
    icon: Database,
    title: "Database & Data",
    skills: [
      "MongoDB",
      "MongoDB Atlas",
      "Mongoose",
      "Indexing & Performance",
      "Data Modeling",
    ],
  },
  {
    icon: Brain,
    title: "AI Integration",
    skills: [
      "OpenAI API",
      "Chat & Embeddings",
      "RAG Concepts",
      "Streaming Responses",
    ],
  },
  {
    icon: GitBranch,
    title: "DevOps & Infra",
    skills: [
      "Git & GitHub",
      "Branching Strategies",
      "Serverless",
      "Env Management",
      "Docker Basics",
    ],
  },
  {
    icon: Wrench,
    title: "Tooling",
    skills: ["Postman", "ESLint", "Prettier", "Vitest"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-card/50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-8" />
          <p className="text-muted-foreground text-lg">
            A comprehensive toolkit for building modern, scalable web
            applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <category.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">{category.title}</h3>
              </div>
              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-muted-foreground text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
