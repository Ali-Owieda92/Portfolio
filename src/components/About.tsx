import { Code2, Cpu, Layers, Zap } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, well-documented code that scales",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimizing for speed and exceptional user experience",
  },
  {
    icon: Layers,
    title: "Full-Stack",
    description: "End-to-end development from database to UI",
  },
  {
    icon: Cpu,
    title: "AI Integration",
    description: "Leveraging AI to build smarter applications",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-8" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About Text */}
          <div className="space-y-6">
            <p className="text-muted-foreground text-lg leading-relaxed">
              I'm a Full-Stack JavaScript developer with a strong foundation in
              modern JavaScript and TypeScript. I specialize in building
              scalable frontend and backend systems using the MERN stack.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              My approach emphasizes clean architecture, performance
              optimization, and maintainability. I believe in writing code that
              not only works but is also elegant and easy to understand.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Currently, I'm exploring AI-powered applications and modern
              tooling to push the boundaries of what's possible in web
              development. I'm passionate about creating exceptional user
              experiences and solving complex technical challenges.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
