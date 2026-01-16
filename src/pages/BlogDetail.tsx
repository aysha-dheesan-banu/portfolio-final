import { motion } from "framer-motion";
import { ExternalLink, BookOpen, Award, Cloud, ArrowLeft, BookOpenCheck, Brain, Sparkles, Rocket, Bot, Zap, Database } from "lucide-react";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/PageTransition";
import { GradientBlurs } from "@/components/GradientBlurs";
import { useParams, Link } from "react-router-dom";

const platformsData = {
  medium: {
    name: "AI & Data Science Insights",
    icon: BookOpen,
    description: "Technical articles on Machine Learning, AI, Google Tools, Data Science, and Python development. Sharing insights and tutorials to help others learn and grow.",
    profileUrl: "https://medium.com/@dheesanaysha",
    gradient: "from-emerald-500 via-green-500 to-teal-500",
    bgGlow: "bg-emerald-500/20",
    blogs: [
      {
        title: "Retrieval-Augmented Generation",
        description: "This blog is about retrieval augmented generation where you upload PDF and get insights.",
        url: "https://medium.com/@dheesanaysha/retrieval-augmented-generation-18362b76183f",
        gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
        icon: "brain",
      },
      {
        title: "Gemini Deep Research",
        description: "This blog tells about how we think, analyze, and build knowledge using Gemini Deep Research.",
        url: "https://medium.com/@dheesanaysha/gemini-deep-research-redefining-how-we-think-analyze-and-build-knowledge-13680624e7af",
        gradient: "from-cyan-500 via-blue-500 to-indigo-500",
        icon: "sparkles",
      },
    ],
  },
  devpost: {
    name: "Hackathon Chronicles",
    icon: Award,
    description: "Hackathon projects and challenge submissions showcasing innovative solutions. Explore my competition entries and award-winning projects.",
    profileUrl: "https://devpost.com/aysha",
    gradient: "from-blue-500 via-indigo-500 to-purple-500",
    bgGlow: "bg-blue-500/20",
    blogs: [
      {
        title: "FitByte - Health & Wellness Platform",
        description: "A comprehensive fitness tracking app with BMI calculator, calorie tracker, and personalized meal planner.",
        url: "https://devpost.com/aysha/fitbyte",
      },
      {
        title: "RAG Document ChatBot",
        description: "AI-powered document interaction using LangChain, Groq, and HuggingFace embeddings for semantic search.",
        url: "https://devpost.com/aysha/rag-chatbot",
      },
      {
        title: "Data Oracle - AI Insight Companion",
        description: "Smart AI-powered web application for complex data analysis made simple and intuitive.",
        url: "https://devpost.com/aysha/data-oracle",
      },
    ],
  },
  aws: {
    name: "Cloud & AWS Adventures",
    icon: Cloud,
    description: "AWS challenge completions and cloud computing articles. Deep dives into Amazon Web Services, serverless architecture, and cloud-native solutions.",
    profileUrl: "https://community.aws/@aysha",
    gradient: "from-orange-500 via-amber-500 to-yellow-500",
    bgGlow: "bg-orange-500/20",
    blogs: [
      {
        title: "Snake Evolution with Amazon Q CLI",
        description: "Classic Snake game combined with 10 educational and arcade mini-games built using Amazon Q CLI.",
        url: "https://community.aws/@aysha/snake-evolution",
      },
      {
        title: "Titan AI Studio - GenAI Platform",
        description: "Multi-functional Generative AI platform using Amazon Bedrock's foundation models and Streamlit.",
        url: "https://community.aws/@aysha/titan-studio",
      },
    ],
  },
};

const BlogDetail = () => {
  const { platform } = useParams<{ platform: string }>();
  const data = platformsData[platform as keyof typeof platformsData];

  if (!data) {
    return (
      <PageTransition className="section-container gradient-bg">
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Platform not found</h1>
            <Link to="/blogs" className="text-primary hover:underline">
              ← Back to Blogs
            </Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  const Icon = data.icon;

  return (
    <PageTransition className="section-container gradient-bg">
      <GradientBlurs />

      <div className="relative z-10 min-h-screen px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <StaggerContainer>
            {/* Back Button */}
            <StaggerItem>
              <Link to="/blogs">
                <motion.div
                  whileHover={{ x: -5 }}
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
                >
                  <ArrowLeft size={20} />
                  <span>Back to All Platforms</span>
                </motion.div>
              </Link>
            </StaggerItem>

            {/* Header */}
            <StaggerItem>
              <motion.div className="text-center mb-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className={`inline-flex p-5 rounded-3xl bg-gradient-to-br ${data.gradient} shadow-2xl mb-6`}
                >
                  <Icon size={48} className="text-white" />
                </motion.div>
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
                  <span className="gradient-text">{data.name}</span> Blogs
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  {data.description}
                </p>
              </motion.div>
            </StaggerItem>

            {/* Blog Cards */}
            <div className="grid gap-10 mb-8">
              {data.blogs.map((blog, index) => {
                const blogGradient = blog.gradient || data.gradient;
                const IconComponent = blog.icon === "brain" ? Brain : blog.icon === "sparkles" ? Sparkles : blog.icon === "rocket" ? Rocket : blog.icon === "bot" ? Bot : blog.icon === "zap" ? Zap : blog.icon === "database" ? Database : BookOpenCheck;
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50, rotateX: -10 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ delay: 0.15 * index, duration: 0.7, ease: "easeOut" }}
                    whileHover={{ scale: 1.02, y: -8 }}
                    className="glass rounded-3xl overflow-hidden relative group"
                  >
                    {/* Animated glow effect */}
                    <motion.div 
                      className={`absolute -top-20 -right-20 w-60 h-60 bg-gradient-to-br ${blogGradient} rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-700`}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    />
                    <motion.div 
                      className={`absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-br ${blogGradient} rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-700`}
                      animate={{ rotate: -360 }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    />
                    
                    {/* Top gradient accent */}
                    <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${blogGradient}`} />
                    
                    <div className="flex flex-col md:flex-row relative z-10">
                      {/* Left side - Icon/Visual */}
                      <div className={`md:w-2/5 p-10 md:p-12 flex items-center justify-center bg-gradient-to-br ${blogGradient} relative overflow-hidden`}>
                        {/* Animated background circles */}
                        <motion.div 
                          className="absolute inset-0"
                          initial={{ opacity: 0.1 }}
                        >
                          <motion.div 
                            className="absolute top-4 left-4 w-24 h-24 border-2 border-white/30 rounded-full"
                            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                            transition={{ duration: 4, repeat: Infinity }}
                          />
                          <motion.div 
                            className="absolute bottom-4 right-4 w-36 h-36 border-2 border-white/20 rounded-full"
                            animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
                            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                          />
                          <motion.div 
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-white/10 rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                          />
                        </motion.div>
                        
                        <motion.div
                          whileHover={{ rotate: 15, scale: 1.15 }}
                          animate={{ y: [0, -8, 0] }}
                          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                          className="relative z-10 p-8 rounded-3xl bg-white/20 backdrop-blur-sm shadow-2xl border border-white/20"
                        >
                          <IconComponent size={64} className="text-white" />
                        </motion.div>
                      </div>
                      
                      {/* Right side - Content */}
                      <div className="md:w-3/5 p-8 md:p-12 flex flex-col justify-between">
                        <div>
                          <motion.h3 
                            className="text-2xl md:text-4xl font-display font-bold mb-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                          >
                            <span className={`bg-gradient-to-r ${blogGradient} bg-clip-text text-transparent`}>
                              {blog.title}
                            </span>
                          </motion.h3>
                          <p className="text-muted-foreground leading-relaxed text-lg mb-8">
                            {blog.description}
                          </p>
                        </div>
                        
                        {/* Read Full Blog Button */}
                        <motion.a
                          href={blog.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.98 }}
                          className={`flex items-center justify-center gap-3 w-full px-8 py-5 rounded-2xl bg-gradient-to-r ${blogGradient} text-white font-bold text-lg shadow-2xl hover:shadow-xl transition-all relative overflow-hidden group/btn`}
                        >
                          <motion.div 
                            className="absolute inset-0 bg-white/20"
                            initial={{ x: "-100%" }}
                            whileHover={{ x: "100%" }}
                            transition={{ duration: 0.5 }}
                          />
                          <BookOpenCheck size={24} className="relative z-10" />
                          <span className="relative z-10">Read Full Blog</span>
                          <ExternalLink size={20} className="relative z-10" />
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Explore More Button */}
            <StaggerItem>
              <motion.a
                href={data.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 px-8 rounded-2xl bg-gradient-to-r ${data.gradient} text-white font-bold text-lg flex items-center justify-center gap-3 shadow-2xl`}
              >
                <span>Explore All My {data.name} Articles</span>
                <ExternalLink size={22} />
              </motion.a>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </div>
    </PageTransition>
  );
};

export default BlogDetail;