import { motion } from "framer-motion";
import { User, GraduationCap, Target } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
            <div className="space-y-6">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center relative overflow-hidden group">
                <User className="w-24 h-24 text-primary/50 group-hover:text-primary transition-colors duration-500" />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-background border border-border/50">
                  <GraduationCap className="w-6 h-6 text-primary mb-2" />
                  <div className="font-bold text-lg">TCET</div>
                  <div className="text-xs text-muted-foreground">Engineering</div>
                </div>
                <div className="p-4 rounded-xl bg-background border border-border/50">
                  <Target className="w-6 h-6 text-primary mb-2" />
                  <div className="font-bold text-lg">Goal</div>
                  <div className="text-xs text-muted-foreground">Software Dev</div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold font-heading mb-4">About Me</h2>
                <div className="h-1 w-20 bg-primary rounded-full mb-6" />
              </div>
              
              <div className="prose prose-invert prose-lg text-muted-foreground">
                <p>
                  I'm Sanskar Satish Suryawanshi, an 18-year-old engineering student specializing in Computer Engineering at TCET. My journey in technology is driven by a deep curiosity for how things work under the hood—from the low-level logic of Operating Systems to the high-level architecture of Full Stack Applications.
                </p>
                <p>
                  I achieved a 78 percentile in CET, reflecting my dedication to academic excellence. Beyond the classroom, I actively participate in hackathons, present technical papers, and lead teams in Model United Nations conferences.
                </p>
                <p>
                  My current focus is bridging the gap between software development and cybersecurity, ensuring that the systems I build are not just functional, but secure and resilient.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
