import { motion } from "framer-motion";
import { Download, FileText, Eye } from "lucide-react";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/PageTransition";
import { GradientBlurs } from "@/components/GradientBlurs";

const Resume = () => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume/Aysha_Resume.pdf";
    link.download = "Aysha_Dheesan_Banu_Resume.pdf";
    link.click();
  };

  const handleView = () => {
    window.open("/resume/Aysha_Resume.pdf", "_blank");
  };

  return (
    <PageTransition className="section-container gradient-bg">
      <GradientBlurs />

      <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-24">
        <div className="max-w-2xl mx-auto text-center">
          <StaggerContainer>
            <StaggerItem>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-32 h-32 mx-auto mb-8 rounded-3xl glass flex items-center justify-center"
              >
                <FileText className="w-16 h-16 text-primary" />
              </motion.div>
            </StaggerItem>

            <StaggerItem>
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
                My <span className="gradient-text">Resume</span>
              </h1>
            </StaggerItem>

            <StaggerItem>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto">
                Download my resume to learn more about my education, skills, experience, and projects in data science and AI.
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  onClick={handleDownload}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-3 glow-primary animate-pulse-glow"
                >
                  <Download size={20} />
                  Download Resume
                </motion.button>

                <motion.button
                  onClick={handleView}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-full glass font-semibold flex items-center justify-center gap-3 hover:bg-muted/50"
                >
                  <Eye size={20} />
                  View Online
                </motion.button>
              </div>
            </StaggerItem>

            {/* Quick Stats */}
            <StaggerItem>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
              >
                {[
                  { label: "CGPA", value: "8.78" },
                  { label: "Projects", value: "10+" },
                  { label: "Certifications", value: "4+" },
                  { label: "Internships", value: "2" },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + i * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="glass rounded-xl p-4"
                  >
                    <p className="text-2xl font-display font-bold gradient-text">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </div>
    </PageTransition>
  );
};

export default Resume;
