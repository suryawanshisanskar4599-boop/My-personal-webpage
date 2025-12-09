import { motion } from "framer-motion";
import { ExternalLink, Github, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Radio Altimeter Avionics",
    category: "Engineering",
    description: "Designed and simulated a radio altimeter system for aviation altitude measurement. Implemented signal processing algorithms to calculate altitude based on frequency modulation.",
    tags: ["Electronics", "Signal Processing", "Avionics", "Matlab"],
    links: { github: "#", demo: "#" },
  },
  {
    title: "AI Search Algorithms",
    category: "Artificial Intelligence",
    description: "Implementation of various search algorithms (A*, BFS, DFS) for pathfinding and problem solving. Analyzed time and space complexity for different heuristics.",
    tags: ["Python", "AI", "Algorithms", "Data Structures"],
    links: { github: "#", demo: "#" },
  },
  {
    title: "Secure Network Chat",
    category: "Cybersecurity",
    description: "A secure chat application utilizing end-to-end encryption. Demonstrates understanding of socket programming and cryptographic primitives.",
    tags: ["Java", "Networking", "Cryptography", "Sockets"],
    links: { github: "#", demo: "#" },
  },
  {
    title: "Operating System Simulator",
    category: "Systems",
    description: "Simulation of OS scheduling algorithms (Round Robin, FCFS, SJF) and memory management techniques to visualize process handling.",
    tags: ["C++", "OS", "Simulation", "GUI"],
    links: { github: "#", demo: "#" },
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl font-bold font-heading mb-4">Featured Projects</h2>
            <div className="h-1 w-20 bg-primary rounded-full" />
          </div>
          <Button variant="outline" className="gap-2">
            <Github className="w-4 h-4" /> View All on GitHub
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-card border border-border rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                    {project.category}
                  </div>
                  <div className="flex gap-2">
                    <a href={project.links.github} className="text-muted-foreground hover:text-primary transition-colors">
                      <Github className="w-5 h-5" />
                    </a>
                    <a href={project.links.demo} className="text-muted-foreground hover:text-primary transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold font-heading mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs font-medium text-foreground/80 bg-secondary px-2 py-1 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="h-1 w-full bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 absolute bottom-0" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
