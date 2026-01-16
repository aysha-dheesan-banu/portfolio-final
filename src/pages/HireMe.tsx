import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/PageTransition";
import { GradientBlurs } from "@/components/GradientBlurs";
import { ParticlesBackground } from "@/components/ParticlesBackground";

const HireMe = () => {
  return (
    <PageTransition className="section-container gradient-bg">
      <ParticlesBackground />
      <GradientBlurs />

      <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-24">
        <div className="max-w-3xl mx-auto text-center">
          <StaggerContainer>
            <StaggerItem>
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-primary"
              >
                <Rocket className="w-12 h-12 text-primary-foreground" />
              </motion.div>
            </StaggerItem>

            <StaggerItem>
              <motion.h1
                className="text-5xl md:text-7xl font-display font-bold mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Ready to{" "}
                <span className="gradient-text glow-text">Collaborate?</span>
              </motion.h1>
            </StaggerItem>

            <StaggerItem>
              <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
                I'm passionate about data science, AI, and building innovative solutions.
                Let's create something amazing together!
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link to="/contact">
                  <motion.button
                    whileHover={{ 
                      scale: 1.1,
                      boxShadow: "0 0 50px hsl(var(--primary) / 0.8)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative px-12 py-5 rounded-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold text-xl overflow-hidden"
                  >
                    {/* Animated shine effect */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.5 }}
                      style={{
                        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                      }}
                    />
                    <span className="relative flex items-center gap-3">
                      Hire Me <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                    </span>
                  </motion.button>
                </Link>

                <Link to="/projects">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-12 py-5 rounded-full glass font-semibold text-xl hover:bg-muted/50 flex items-center gap-3"
                  >
                    <Sparkles className="w-5 h-5" /> View Work
                  </motion.button>
                </Link>
              </div>
            </StaggerItem>

            {/* Animated floating elements */}
            <motion.div
              className="absolute top-1/4 left-1/4 w-4 h-4 rounded-full bg-primary"
              animate={{
                y: [0, -30, 0],
                x: [0, 20, 0],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{ repeat: Infinity, duration: 4 }}
            />
            <motion.div
              className="absolute bottom-1/3 right-1/4 w-6 h-6 rounded-full bg-secondary"
              animate={{
                y: [0, 20, 0],
                x: [0, -15, 0],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{ repeat: Infinity, duration: 5, delay: 1 }}
            />
            <motion.div
              className="absolute top-1/3 right-1/3 w-3 h-3 rounded-full bg-primary"
              animate={{
                y: [0, -20, 0],
                scale: [1, 1.5, 1],
              }}
              transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}
            />
          </StaggerContainer>
        </div>
      </div>
    </PageTransition>
  );
};

export default HireMe;
