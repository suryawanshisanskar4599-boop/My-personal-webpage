import { motion } from "framer-motion";
import { Trophy, Award, FileText, TrendingUp } from "lucide-react";

export function Achievements() {
  return (
    <section id="achievements" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Achievements Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold font-heading mb-8">Achievements</h2>
            <div className="space-y-6">
              {[
                {
                  icon: Trophy,
                  title: "94 Percentile in CET",
                  desc: "Secured top rank in Common Entrance Test, demonstrating strong aptitude in Physics, Chemistry, and Mathematics.",
                  color: "text-yellow-500",
                },
                {
                  icon: Award,
                  title: "MUN First Place",
                  desc: "Winner of Model United Nations conference. Led the committee with diplomatic skills and strategic thinking.",
                  color: "text-blue-500",
                },
                {
                  icon: FileText,
                  title: "Paper Presentation Winner",
                  desc: "First prize in Technical Paper Presentation on 'Future of AI in Cybersecurity' at College Tech Fest.",
                  color: "text-purple-500",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
                >
                  <div className={`p-3 rounded-lg bg-background ${item.color}`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Learning Roadmap Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold font-heading mb-8">Current Learning</h2>
            <div className="relative border-l border-border pl-8 space-y-12">
              {[
                {
                  title: "Full Stack Mastery",
                  status: "In Progress",
                  desc: "Deep diving into advanced React patterns, Next.js, and backend scalability.",
                  progress: 75,
                },
                {
                  title: "Cybersecurity Roadmap",
                  status: "Active",
                  desc: "Learning network penetration testing, ethical hacking tools (Kali Linux, Metasploit).",
                  progress: 40,
                },
                {
                  title: "Cloud & DevOps",
                  status: "Planned",
                  desc: "Upcoming focus on AWS, Docker, and CI/CD pipelines for automated deployment.",
                  progress: 10,
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <div className="absolute -left-[39px] top-1 p-1 bg-background border border-border rounded-full">
                    <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                  </div>
                  
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-lg">{item.title}</h3>
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{item.desc}</p>
                  
                  {/* Progress Bar */}
                  <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progress}%` }}
                      viewport={{ once: false }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-primary to-blue-400"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
