import { ExternalLink, Github, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Qutuf Company",
    description:
      "Qutuf Company delivers high-quality construction solutions for residential, commercial, and industrial projects. Combining expertise, modern technology, and a commitment to excellence, we build durable, innovative structures that exceed client expectations.",
    tech: ["React", "Node.js", "MongoDB", "Express", "JWT"],
    github: "https://github.com/Ali-Owieda92/Qutuf-Company",
    demo: "https://qutufeg.com/",
  },
  {
    title: "E-commerce",
    description:
      "We specialize in building seamless and engaging user interfaces for e-commerce platforms, focusing on responsive design, fast performance, and an exceptional user experience that drives customer satisfaction and boosts sales.",
    tech: ["React", "Tailwind"],
    github: "https://github.com/Ali-Owieda92/Ecommerce",
    demo: "https://ecommerce-peach-theta.vercel.app/",
  },
  {
    title: "EMR",
    description:
      "We provide secure and efficient Electronic Medical Record (EMR) systems designed to streamline healthcare operations. Our solutions enable easy patient data management, improve clinical workflows, and enhance care delivery with reliability, compliance, and user-friendly interfaces.",
    tech: ["Node.js", "OpenAI API", "TypeScript", "MongoDB", "Express", "Socket.io"],
    github: "https://github.com/Ali-Owieda92/EMR-system",
  },
  {
    title: "Code Snippet Manager",
    description:
      "Developer tool for organizing, searching, and sharing code snippets. Features syntax highlighting, tagging, and quick copy functionality.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Prism.js"],
    github: "https://github.com/aliowieda/snippet-manager",
    demo: "https://snippets.demo.com",
  },
  {
    title: "Portfolio Dashboard",
    description:
      "Analytics dashboard for tracking portfolio metrics, visitor statistics, and project engagement. Clean data visualization with real-time updates.",
    tech: ["React", "TypeScript", "Recharts", "TanStack Query", "Node.js"],
    github: "https://github.com/aliowieda/portfolio-dashboard",
    demo: null,
  },
  {
    title: "Movies",
    description:
    "We create engaging and visually appealing front-end experiences for movie platforms, focusing on responsive design, smooth navigation, and interactive interfaces that make discovering and enjoying films seamless for users.",
    tech: ["React", "tailwindscss"],
    github: "https://github.com/Ali-Owieda92/Movie",
    demo: "https://movie-3ucp.vercel.app/",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-8" />
          <p className="text-muted-foreground text-lg">
            A selection of projects showcasing my skills in full-stack
            development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 flex flex-col"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Folder className="w-6 h-6 text-primary" />
              </div>

              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <div className="flex gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-secondary transition-colors"
                  >
                    <Github size={18} className="text-muted-foreground hover:text-foreground" />
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-secondary transition-colors"
                    >
                      <ExternalLink size={18} className="text-muted-foreground hover:text-foreground" />
                    </a>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-secondary text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
