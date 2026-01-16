import { motion } from "framer-motion";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/PageTransition";
import { GradientBlurs } from "@/components/GradientBlurs";

const skills = [
  { name: "Python", level: 95, category: "Programming" },
  { name: "Machine Learning", level: 90, category: "Data Science" },
  { name: "TensorFlow", level: 85, category: "ML Libraries" },
  { name: "SQL", level: 88, category: "Programming" },
  { name: "Power BI", level: 82, category: "Visualization" },
  { name: "Deep Learning", level: 80, category: "Data Science" },
  { name: "NLP", level: 78, category: "Data Science" },
  { name: "JavaScript", level: 75, category: "Programming" },
  { name: "AWS", level: 70, category: "Tools" },
  { name: "Pandas/NumPy", level: 92, category: "ML Libraries" },
  { name: "Tableau", level: 80, category: "Visualization" },
  { name: "Git/GitHub", level: 85, category: "Tools" },
];

const categories = ["All", "Programming", "Data Science", "ML Libraries", "Visualization", "Tools"];

const SkillBar = ({ name, level, delay }: { name: string; level: number; delay: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="glass rounded-xl p-4"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium">{name}</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.5 }}
          className="text-primary font-bold"
        >
          {level}%
        </motion.span>
      </div>
      <div className="skill-bar">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ delay: delay + 0.3, duration: 1, ease: "easeOut" }}
          className="skill-bar-fill"
        />
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <PageTransition className="section-container gradient-bg">
      <GradientBlurs />
      
      <div className="relative z-10 min-h-screen px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <StaggerContainer>
            <StaggerItem>
              <motion.div className="text-center mb-16">
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
                  My <span className="gradient-text">Skills</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  A showcase of my technical expertise across programming, data science, and visualization tools
                </p>
              </motion.div>
            </StaggerItem>

            {/* Category Pills */}
            <StaggerItem>
              <div className="flex flex-wrap justify-center gap-3 mb-12">
                {categories.map((cat, i) => (
                  <motion.button
                    key={cat}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      i === 0
                        ? "bg-primary text-primary-foreground glow-primary"
                        : "glass hover:bg-muted/50"
                    }`}
                  >
                    {cat}
                  </motion.button>
                ))}
              </div>
            </StaggerItem>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={0.5 + index * 0.1}
                />
              ))}
            </div>

            {/* Tech Stack Icons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="mt-16 text-center"
            >
              <h3 className="text-xl font-display font-semibold mb-8 text-muted-foreground">
                Technologies I work with
              </h3>
              <div className="flex flex-wrap justify-center gap-6">
                {["🐍", "🤖", "📊", "☁️", "🔥", "📈"].map((emoji, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.7 + i * 0.1, type: "spring" }}
                    whileHover={{ scale: 1.3, rotate: 10 }}
                    className="text-4xl cursor-pointer"
                  >
                    {emoji}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </StaggerContainer>
        </div>
      </div>
    </PageTransition>
  );
};

export default Skills;
