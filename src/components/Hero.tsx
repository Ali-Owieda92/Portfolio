import { Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import me from "../assets/me.jpeg"
import pdf from "../assets/me.pdf"
import { FaGithub, FaLinkedin } from "react-icons/fa";
const techStack = [
  "React",
  "Node.js",
  "TypeScript",
  "MongoDB",
  "Express",
  "Next.js",
];

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative mt-12"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center lg:text-left">
            <p className="text-primary font-medium mb-4 tracking-wide">
              Hello, I'm
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
              <span className="text-gradient">Ali Owieda</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-muted-foreground font-medium mb-6">
              Full-Stack JavaScript / MERN Developer
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mb-8 leading-relaxed">
              Building scalable, performant web applications with modern
              JavaScript. Passionate about clean architecture, exceptional user
              experiences, and AI-powered solutions.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
              <Button size="lg" className="glow-sm" asChild>
                <a href="#projects">View Projects</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#contact">Contact</a>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <a href={pdf} download>
                  <Download size={18} className="mr-2" />
                  Resume
                </a>
              </Button>
            </div>
          </div>
          <div className="flex-shrink-0">
            <div className="flex justify-between w-full">
              <a href="mailto:owiedaali92@gmail.com" target="_blank" className="">
                <Mail size={20}/>
              </a>
              <a href="www.linkedin.com/in/ali-owieda-59aa9a2a1" target="_blank">
                <FaLinkedin size={20} />
              </a>
            </div>
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/30 glow">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-cyan-500/20 flex items-center justify-center">
                  <img src={me} alt="MY-PERSONAL-PHOTO" />
                </div>
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-pulse" />
            </div>
            <div className="flex justify-between">
              <a href="https://github.com/Ali-Owieda92" target="_blank">
                <FaGithub size={20}/>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-16 text-center">
          <p className="text-muted-foreground text-sm mb-8">Tech Stack</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full bg-secondary text-sm font-medium transition-colors hover:bg-gray-800 hover:text-white"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;