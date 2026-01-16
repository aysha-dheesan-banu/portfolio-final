import { motion } from "framer-motion";
import { ExternalLink, BookOpen, Award, Cloud } from "lucide-react";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/PageTransition";
import { GradientBlurs } from "@/components/GradientBlurs";
import { Link } from "react-router-dom";

const platforms = [
  {
    name: "AI & Data Science Insights",
    slug: "medium",
    icon: BookOpen,
    description: "Technical articles on Machine Learning, AI, Google Tools, Data Science, and Python development.",
    profileUrl: "https://medium.com/@aysha",
    gradient: "from-emerald-500 via-green-500 to-teal-500",
    bgGlow: "bg-emerald-500/20",
    blogCount: 4,
    topics: ["Machine Learning", "Google Tools", "Data Science", "Python"],
  },
  {
    name: "Hackathon Chronicles",
    slug: "devpost",
    icon: Award,
    description: "Hackathon projects and challenge submissions showcasing innovative solutions and award-winning projects.",
    profileUrl: "https://devpost.com/aysha",
    gradient: "from-blue-500 via-indigo-500 to-purple-500",
    bgGlow: "bg-blue-500/20",
    blogCount: 3,
    topics: ["Hackathons", "Innovation", "Challenges", "Tech Solutions"],
  },
  {
    name: "Cloud & AWS Adventures",
    slug: "aws",
    icon: Cloud,
    description: "AWS challenge completions and cloud computing articles. Deep dives into serverless and cloud-native solutions.",
    profileUrl: "https://community.aws/@aysha",
    gradient: "from-orange-500 via-amber-500 to-yellow-500",
    bgGlow: "bg-orange-500/20",
    blogCount: 2,
    topics: ["AWS Services", "Cloud Computing", "Amazon Bedrock", "Serverless"],
  },
];

const PlatformCard = ({ platform, index }: { platform: (typeof platforms)[0]; index: number }) => {
  const Icon = platform.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
      className="glass rounded-3xl overflow-hidden relative group"
    >
      {/* Background glow effect */}
      <div className={`absolute -top-20 -right-20 w-40 h-40 ${platform.bgGlow} rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-500`} />
      
      {/* Gradient accent line */}
      <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${platform.gradient}`} />
      
      <div className="p-8 relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <motion.div
              whileHover={{ rotate: 10 }}
              className={`p-4 rounded-2xl bg-gradient-to-br ${platform.gradient} shadow-lg`}
            >
              <Icon size={28} className="text-white" />
            </motion.div>
            <div>
              <h3 className="text-2xl font-display font-bold">
                {platform.name}
              </h3>
              <p className="text-sm text-muted-foreground">{platform.blogCount} articles</p>
            </div>
          </div>
          
          <a
            href={platform.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass hover:bg-primary/20 transition-colors"
          >
            <ExternalLink size={20} className="text-primary" />
          </a>
        </div>

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed mb-6">
          {platform.description}
        </p>

        {/* Topics */}
        <div className="flex flex-wrap gap-2 mb-6">
          {platform.topics.map((topic) => (
            <span
              key={topic}
              className="px-3 py-1 text-xs font-medium rounded-full glass text-foreground/80 border border-white/10"
            >
              {topic}
            </span>
          ))}
        </div>

        {/* View Blogs Button - Links to detail page */}
        <Link to={`/blogs/${platform.slug}`}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full py-3 px-6 rounded-xl bg-gradient-to-r ${platform.gradient} text-white font-medium flex items-center justify-center gap-2 shadow-lg cursor-pointer`}
          >
            <span>View My Blogs</span>
            <motion.span
              initial={{ x: 0 }}
              whileHover={{ x: 5 }}
            >
              →
            </motion.span>
          </motion.div>
        </Link>
      </div>
    </motion.div>
  );
};

const Blogs = () => {
  return (
    <PageTransition className="section-container gradient-bg">
      <GradientBlurs />

      <div className="relative z-10 min-h-screen px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <StaggerContainer>
            <StaggerItem>
              <motion.div className="text-center mb-16">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="inline-block mb-4"
                >
                  <span className="px-4 py-2 rounded-full glass text-sm font-medium">
                    ✍️ Writing & Community
                  </span>
                </motion.div>
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
                  My <span className="gradient-text">Blogs & Articles</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Sharing knowledge across platforms — from technical tutorials to hackathon experiences and cloud computing insights
                </p>
              </motion.div>
            </StaggerItem>

            <div className="grid gap-8">
              {platforms.map((platform, index) => (
                <PlatformCard key={platform.name} platform={platform} index={index} />
              ))}
            </div>
          </StaggerContainer>
        </div>
      </div>
    </PageTransition>
  );
};

export default Blogs;