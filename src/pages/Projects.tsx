import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/PageTransition";
import { GradientBlurs } from "@/components/GradientBlurs";

const projects = [
  {
    title: "FitByte",
    description: "A seamless health platform combining BMI Calculator, Calorie Tracker, Ideal Weight Estimator, and Personalized Meal Planner & Recipe Finder.",
    tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "Streamlit"],
    category: "Web Applications",
    github: "https://github.com/aysha-dheesan-banu/Fitness-Backend",
    demo: "https://mini-login-fitbyte.netlify.app/",
  },
  {
    title: "RAG-based Document ChatBot",
    description: "Advanced document interaction using LangChain, Groq (Llama 3), HuggingFace embeddings, and ChromaDB for semantic search and conversational AI.",
    tags: ["LangChain", "Groq", "HuggingFace", "ChromaDB", "Streamlit"],
    category: "AI Applications",
    github: "https://github.com/aysha-dheesan-banu/RAg-with-groq",
    demo: "https://rag-with-groq-di5zw3luegyfreosmnzrok.streamlit.app/",
  },
  {
    title: "Data Oracle",
    description: "AI-powered web application making complex data analysis simple and intuitive for students, analysts, and decision-makers.",
    tags: ["Streamlit", "Pandas", "Seaborn", "Plotly", "Scikit-learn"],
    category: "AI Applications",
    github: "https://github.com/aysha-dheesan-banu/Data-Oracle",
    demo: "https://data-oracle-fnn2ajm4n2bx9s42xuzqub.streamlit.app/",
  },
  {
    title: "WeatherWise 360°",
    description: "Real-time weather prediction and information app built with Python, Streamlit, and OpenWeatherMap API.",
    tags: ["Python", "Streamlit", "OpenWeatherMap API"],
    category: "Web Applications",
    github: "https://github.com/aysha-dheesan-banu/Weather",
    demo: "https://weather-ku9ldnprsvseydqnfcmjrj.streamlit.app/",
  },
  {
    title: "Smart CalcMail",
    description: "A sleek interactive app combining smart calculations and quick email automation in one beautifully designed interface.",
    tags: ["Python", "Streamlit", "Pandas", "Pillow"],
    category: "Web Applications",
    github: "https://github.com/aysha-dheesan-banu/Virtu-Task2-smart-calcmail",
    demo: "https://virtu-task2-smart-calcmail-xeqvzi3genfjhb896b8t22.streamlit.app/",
  },
  {
    title: "FinAura",
    description: "Smart Finance Tracker - a modern, intuitive personal finance tracker app for managing your finances effectively.",
    tags: ["Python", "Streamlit", "Finance"],
    category: "Web Applications",
    github: "https://github.com/aysha-dheesan-banu/virtu-3-finance-tracker",
    demo: "https://finance-tracker-apps.streamlit.app/",
  },
  {
    title: "Snake Evolution",
    description: "Classic Snake game with 10 mini-games - 5 educational (Math, Science, Geography, History, Vocabulary) and 5 Python arcade games built with Amazon Q CLI.",
    tags: ["Amazon Q CLI", "Python", "Gaming", "Education"],
    category: "AWS Projects",
    github: "https://github.com/aysha-dheesan-banu/amazon-q-cli-game",
    demo: "https://drive.google.com/drive/folders/1H7s5wwRkuv1UeprLnA79iQM57TelakUs",
  },
  {
    title: "Titan AI Studio",
    description: "Multi-functional GenAI platform using Amazon Bedrock for text generation, summarization, Q&A, story generation, email drafting, text-to-image, and conversational AI.",
    tags: ["Amazon Bedrock", "Python", "Streamlit", "GenAI"],
    category: "AWS Projects",
    github: "https://github.com/aysha-dheesan-banu/Titan-Studio-Bedrock",
    demo: "https://drive.google.com/drive/folders/1SmT_GPqk27zGp1O-hOuA2lRnJ0henBYh",
  },
];

interface Project {
  title: string;
  description: string;
  tags: string[];
  category: string;
  github: string;
  demo: string;
}

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ 
        y: -10, 
        rotateY: 5,
        transition: { duration: 0.3 }
      }}
      className="glass rounded-2xl p-6 relative overflow-hidden group"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Background glow on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "radial-gradient(circle at center, hsl(var(--primary) / 0.1) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <span className={`text-xs px-3 py-1 rounded-full font-medium ${
            project.category === "AWS Projects" 
              ? "bg-orange-500/20 text-orange-400" 
              : project.category === "AI Applications"
              ? "bg-purple-500/20 text-purple-400"
              : "bg-primary/20 text-primary"
          }`}>
            {project.category}
          </span>
          <div className="flex gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg glass hover:bg-primary/20 transition-colors cursor-pointer z-20"
            >
              <Github size={18} />
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg glass hover:bg-primary/20 transition-colors cursor-pointer z-20"
            >
              <ExternalLink size={18} />
            </a>
          </div>
        </div>

        <h3 className="text-xl font-display font-bold mb-2 group-hover:gradient-text transition-all">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom gradient line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100"
        style={{
          background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)))",
        }}
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

const Projects = () => {
  return (
    <PageTransition className="section-container gradient-bg">
      <GradientBlurs />

      <div className="relative z-10 min-h-screen px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <StaggerContainer>
            <StaggerItem>
              <motion.div className="text-center mb-16">
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
                  My <span className="gradient-text">Projects</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  A collection of AI applications, chatbots, and innovative solutions I've built
                </p>
              </motion.div>
            </StaggerItem>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>
          </StaggerContainer>
        </div>
      </div>
    </PageTransition>
  );
};

export default Projects;
