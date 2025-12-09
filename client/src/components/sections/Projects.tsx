import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Radio Altimeter Avionics",
    category: "Engineering",
    description: "Designed and simulated a radio altimeter system for aviation altitude measurement. Implemented signal processing algorithms.",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&q=80&w=800",
    tags: ["Electronics", "Signal Processing", "Matlab"],
    links: { github: "#", demo: "#" },
  },
  {
    title: "AI Search Algorithms",
    category: "Artificial Intelligence",
    description: "Implementation of various search algorithms (A*, BFS, DFS) for pathfinding. Analyzed time and space complexity.",
    image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80&w=800",
    tags: ["Python", "AI", "Algorithms"],
    links: { github: "#", demo: "#" },
  },
  {
    title: "Secure Network Chat",
    category: "Cybersecurity",
    description: "A secure chat application utilizing end-to-end encryption. Demonstrates socket programming and cryptography.",
    image: "https://images.unsplash.com/photo-1563206767-5b1d97289374?auto=format&fit=crop&q=80&w=800",
    tags: ["Java", "Networking", "Security"],
    links: { github: "#", demo: "#" },
  },
  {
    title: "OS Simulator",
    category: "Systems",
    description: "Simulation of OS scheduling algorithms (Round Robin, FCFS) and memory management visualization.",
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&q=80&w=800",
    tags: ["C++", "OS", "Simulation"],
    links: { github: "#", demo: "#" },
  },
];

export function Projects() {
  return (
    <section id="projects" className="section-padding bg-secondary/20 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">Featured <span className="text-gradient">Projects</span></h2>
            <p className="text-muted-foreground text-lg">
              Showcasing practical applications of theory and code.
            </p>
          </motion.div>
          
          <Button variant="outline" className="gap-2 rounded-full px-6 border-primary/20 hover:bg-primary/10 hover:text-primary hover:border-primary transition-all">
            <Github className="w-4 h-4" /> View GitHub Profile
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative rounded-3xl overflow-hidden bg-card border border-white/5 hover:border-primary/50 transition-all duration-500"
            >
              {/* Image Section */}
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent z-10" />
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 rounded-full bg-background/80 backdrop-blur-md border border-white/10 text-xs font-semibold uppercase tracking-wider text-primary">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-8 relative z-20 -mt-10">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold font-heading group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-4 group-hover:translate-x-0 duration-300">
                     <a href={project.links.github} className="p-2 rounded-full bg-secondary hover:bg-primary hover:text-white transition-colors">
                      <Github className="w-5 h-5" />
                    </a>
                    <a href={project.links.demo} className="p-2 rounded-full bg-secondary hover:bg-primary hover:text-white transition-colors">
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6 line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs font-medium text-primary/80 bg-primary/10 px-3 py-1 rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
