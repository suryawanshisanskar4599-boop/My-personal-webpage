import { motion } from "framer-motion";
import { Code, Server, Shield, Database, Cpu, Globe, Terminal, Lock, Cloud } from "lucide-react";

const skills = [
  {
    category: "Languages",
    icon: Code,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    items: ["Java", "Python", "C/C++", "JavaScript", "TypeScript"],
  },
  {
    category: "Full Stack",
    icon: Globe,
    color: "text-indigo-400",
    bg: "bg-indigo-400/10",
    items: ["React.js", "Node.js", "Express", "Tailwind CSS", "HTML5/CSS3"],
  },
  {
    category: "Cybersecurity",
    icon: Shield,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    items: ["Network Security", "Ethical Hacking", "Cryptography", "Linux Hardening", "Pen Testing"],
  },
  {
    category: "Core Engineering",
    icon: Cpu,
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    items: ["Data Structures", "Algorithms", "OS Architecture", "Computer Networks"],
  },
  {
    category: "Data & Storage",
    icon: Database,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    items: ["SQL", "MongoDB", "PostgreSQL", "DBMS"],
  },
  {
    category: "DevOps & Tools",
    icon: Terminal,
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    items: ["Git/GitHub", "Linux/Unix", "VS Code", "Docker Basics", "Postman"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">Technical <span className="text-gradient">Arsenal</span></h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              A comprehensive toolkit covering the full spectrum of modern software engineering, from low-level systems to high-level interfaces.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-2xl group relative overflow-hidden"
            >
              {/* Card Gradient Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${skill.bg} ${skill.color} group-hover:scale-110 transition-transform duration-300`}>
                  <skill.icon className="w-6 h-6" />
                </div>
                
                <h3 className="font-bold text-xl mb-4 group-hover:text-primary transition-colors">{skill.category}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-xs font-medium rounded-md bg-secondary/50 text-secondary-foreground border border-white/5 hover:border-primary/30 transition-colors"
                    >
                      {item}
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
