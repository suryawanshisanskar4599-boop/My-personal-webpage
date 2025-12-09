import { motion } from "framer-motion";
import { Code, Server, Shield, Database, Cpu, Globe } from "lucide-react";

const skills = [
  {
    category: "Languages",
    icon: Code,
    items: ["Java", "Python", "C/C++", "JavaScript", "TypeScript"],
  },
  {
    category: "Web Development",
    icon: Globe,
    items: ["HTML5", "CSS3", "React", "Node.js", "Express", "Tailwind CSS"],
  },
  {
    category: "Core Concepts",
    icon: Cpu,
    items: ["Data Structures", "Algorithms", "Operating Systems", "Computer Networks"],
  },
  {
    category: "Cybersecurity",
    icon: Shield,
    items: ["Network Security", "Cryptography Basics", "Ethical Hacking", "Linux Hardening"],
  },
  {
    category: "Databases",
    icon: Database,
    items: ["SQL", "MongoDB", "PostgreSQL", "DBMS Principles"],
  },
  {
    category: "Tools & Platforms",
    icon: Server,
    items: ["Git & GitHub", "Linux/Unix", "VS Code", "IntelliJ IDEA", "Postman"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl font-bold font-heading mb-4">Technical Arsenal</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 rounded-2xl hover:border-primary/50 transition-colors group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <skill.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-xl">{skill.category}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 text-sm rounded-full bg-secondary text-secondary-foreground border border-border"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
