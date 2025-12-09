import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <footer id="contact" className="bg-card border-t border-border py-16">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold font-heading mb-6">Let's Connect</h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-10">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
          
          <div className="flex justify-center gap-6 mb-12">
            {[Github, Linkedin, Mail, Twitter].map((Icon, index) => (
              <motion.a 
                key={index}
                href="#"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 260, damping: 20 }}
                className="p-4 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <Icon className="w-6 h-6" />
              </motion.a>
            ))}
          </div>
          
          <div className="flex flex-col items-center gap-4">
            <Button size="lg" className="px-8">
              Say Hello
            </Button>
            <p className="text-sm text-muted-foreground mt-8">
              © 2025 Sanskar Suryawanshi. Built with React & Tailwind.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
