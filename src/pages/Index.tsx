import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Brain, Code2 } from "lucide-react";
import { Link } from "react-router-dom";
import { ParticlesBackground } from "@/components/ParticlesBackground";
import { Scene3D } from "@/components/Scene3D";
import { GradientBlurs } from "@/components/GradientBlurs";
import { SocialLinks } from "@/components/SocialLinks";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/PageTransition";

const achievements = [
  { icon: Brain, label: "ML Intern", value: "Datateach.ai" },
  { icon: Code2, label: "DS Intern", value: "Prompt Infotech" },
  { icon: Sparkles, label: "CGPA", value: "8.78" },
];

const Index = () => {
  return (
    <PageTransition className="section-container gradient-bg">
      <ParticlesBackground />
      <Scene3D />
      <GradientBlurs />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Hero Section */}
        <div className="flex-1 flex items-center justify-center px-6 pt-20">
          <StaggerContainer className="text-center max-w-4xl">
            <StaggerItem>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Data Science & Analytics Student</span>
              </motion.div>
            </StaggerItem>

            <StaggerItem>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 leading-tight">
                Hi, I'm{" "}
                <span className="gradient-text glow-text">Aysha</span>
                <br />
                <span className="text-3xl md:text-5xl lg:text-6xl text-muted-foreground">
                  Dheesan Banu
                </span>
              </h1>
            </StaggerItem>

            <StaggerItem>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
                Aspiring Data Scientist with expertise in{" "}
                <span className="text-primary">Python</span>,{" "}
                <span className="text-secondary">Machine Learning</span>, and{" "}
                <span className="text-primary">AI Applications</span>. Building the future with data.
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg glow-primary btn-glow"
                  >
                    Let's Connect
                  </motion.button>
                </Link>
                <Link to="/projects">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-full glass font-semibold text-lg hover:bg-muted/50"
                  >
                    View Projects
                  </motion.button>
                </Link>
              </div>
            </StaggerItem>

            <StaggerItem>
              <SocialLinks />
            </StaggerItem>
          </StaggerContainer>
        </div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="px-6 pb-20"
        >
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass rounded-2xl p-6 text-center card-hover"
              >
                <item.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <p className="text-2xl font-display font-bold gradient-text">{item.value}</p>
                <p className="text-sm text-muted-foreground">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default Index;
