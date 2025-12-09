import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/modern_abstract_blue_and_indigo_geometric_technology_background..png";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background z-10" />
        <img 
          src={heroBg} 
          alt="Abstract Technology Background" 
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      <div className="container mx-auto px-6 z-20 relative">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block px-3 py-1 mb-4 border border-primary/30 rounded-full bg-primary/10 backdrop-blur-sm">
              <span className="text-sm font-medium text-primary">Portfolio 2025</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-heading leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-blue-200">
              Hi, I'm Sanskar <br />
              <span className="text-primary">Developer.</span> Engineer.
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
              18-year-old Engineering Student at TCET. Passionate about Full Stack Development, Cybersecurity, and building intelligent systems.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="h-12 px-8 text-base">
                View Projects <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              
              <div className="flex items-center gap-4 ml-2">
                <a href="#" className="p-2 text-muted-foreground hover:text-primary transition-colors">
                  <Github className="w-6 h-6" />
                </a>
                <a href="#" className="p-2 text-muted-foreground hover:text-primary transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="#" className="p-2 text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
