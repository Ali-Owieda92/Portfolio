import { Mail, Heart, GitBranch } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="py-16 bg-card/50 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-8" />
          <p className="text-muted-foreground text-lg mb-8">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="mailto:owiedaali92@gmail.com"
              className="flex items-center gap-3 px-6 py-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors group"
            >
              <Mail className="w-5 h-5 text-primary" />
              <span className="text-foreground group-hover:text-primary transition-colors">
                ali@example.com
              </span>
            </a>
            <a
              href="https://github.com/Ali-Owieda92"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors group"
            >
              <FaGithub className="w-5 h-5 text-primary" />
              <span className="text-foreground group-hover:text-primary transition-colors">
                GitHub
              </span>
            </a>
            <a
              href="www.linkedin.com/in/ali-owieda-59aa9a2a1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors group"
            >
              <FaLinkedin className="w-5 h-5 text-primary" />
              <span className="text-foreground group-hover:text-primary transition-colors">
                LinkedIn
              </span>
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Copyright */}
        <div className="text-center text-muted-foreground text-sm">
          <p className="flex items-center justify-center gap-2">
            © {currentYear} Ali Owieda. Built with
            <Heart className="w-4 h-4 text-primary" />
            and modern web technologies.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
