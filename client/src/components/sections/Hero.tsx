import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/modern_abstract_blue_and_indigo_geometric_technology_background..png";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const nameVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.5,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 20, rotateX: 90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Modern Gradient Overlay */}
      <div className="absolute inset-0 z-0 select-none">
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/80 to-background z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-background/90 z-10" />
        <img 
          src={heroBg} 
          alt="Abstract Technology Background" 
          className="w-full h-full object-cover opacity-50 scale-105 animate-pulse duration-[10000ms] dark:opacity-50 opacity-20"
        />
        {/* Grid Overlay for Cyber effect */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-10 mix-blend-overlay" />
      </div>

      <div className="container mx-auto px-6 z-20 relative">
        <div className="max-w-4xl mx-auto text-center md:text-left">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center px-4 py-2 mb-8 border border-accent/20 rounded-full bg-accent/5 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse mr-2" />
              <span className="text-sm font-medium text-accent tracking-wide">Available for Hire</span>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-bold font-heading leading-tight mb-6">
              Hi, I'm{" "}
              <motion.span 
                variants={nameVariants}
                initial="hidden"
                animate="visible"
                className="inline-block text-foreground dark:text-white"
              >
                {Array.from("Sanskar").map((char, index) => (
                  <motion.span
                    key={index}
                    variants={letterVariants}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.span>
              <br />
              <span className="text-gradient">Future Architect.</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl leading-relaxed md:mx-0 mx-auto">
              Engineering Student & Full Stack Developer crafting secure, scalable, and intelligent digital experiences.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-center gap-4 justify-center md:justify-start">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all hover:scale-105 text-white">
                Explore Work <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-foreground/10 hover:bg-foreground/5 transition-all hover:scale-105">
                Download Resume
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
