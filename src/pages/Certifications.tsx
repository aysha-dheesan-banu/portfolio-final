import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ExternalLink, Calendar, Building2, BadgeCheck, Medal, GraduationCap, ArrowLeft } from "lucide-react";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/PageTransition";
import { GradientBlurs } from "@/components/GradientBlurs";

type Achievement = {
  name: string;
  issuer: string;
  date: string;
  description: string;
  url: string;
  color: string;
  gradient: string;
  image: string;
};

type Category = "participation" | "courses" | "badges";

const participationCertificates: Achievement[] = [
  {
    name: "AWS Summit",
    issuer: "Amazon Web Services",
    date: "2024",
    description: "Participated in AWS Summit covering latest cloud technologies and innovations",
    url: "https://aws.amazon.com",
    color: "#FF9900",
    gradient: "from-orange-500 to-yellow-500",
    image: "/Certifications/event participation/aws summit.jpg",
  },
  {
    name: "AI for Engineers",
    issuer: "Technical Workshop",
    date: "2024",
    description: "Hands-on workshop on implementing AI solutions for engineering applications",
    url: "#",
    color: "#6366F1",
    gradient: "from-indigo-500 to-purple-500",
    image: "/Certifications/event participation/ai for engineers.jpg",
  },
  {
    name: "AI Workshop",
    issuer: "Industry Event",
    date: "2024",
    description: "Comprehensive AI workshop covering machine learning and deep learning fundamentals",
    url: "#",
    color: "#8B5CF6",
    gradient: "from-purple-500 to-pink-500",
    image: "/Certifications/event participation/ai.jpg",
  },
  {
    name: "Be 10x Developer",
    issuer: "Professional Development",
    date: "2024",
    description: "Productivity and efficiency workshop for software developers",
    url: "#",
    color: "#10B981",
    gradient: "from-emerald-500 to-green-500",
    image: "/Certifications/event participation/be 10 x.jpg",
  },
  {
    name: "Christ University Event",
    issuer: "Christ University",
    date: "2024",
    description: "Technical event participation at Christ University",
    url: "#",
    color: "#3B82F6",
    gradient: "from-blue-500 to-cyan-500",
    image: "/Certifications/event participation/christ.jpg",
  },
  {
    name: "Edureka Workshop",
    issuer: "Edureka",
    date: "2024",
    description: "Professional training workshop on emerging technologies",
    url: "https://edureka.co",
    color: "#EF4444",
    gradient: "from-red-500 to-orange-500",
    image: "/Certifications/event participation/edureka.jpg",
  },
  {
    name: "Penmai Event",
    issuer: "Penmai",
    date: "2024",
    description: "Community event participation and networking",
    url: "#",
    color: "#F59E0B",
    gradient: "from-amber-500 to-yellow-500",
    image: "/Certifications/event participation/penmai.jpg",
  },
];

const courseCompletions: Achievement[] = [
  {
    name: "Python for Data Science",
    issuer: "Online Learning Platform",
    date: "2024",
    description: "Comprehensive Python programming for data science applications",
    url: "#",
    color: "#3776AB",
    gradient: "from-blue-600 to-blue-400",
    image: "/Certifications/Course completion/python for data science.jpg",
  },
  {
    name: "Data Analytics",
    issuer: "Professional Course",
    date: "2024",
    description: "Complete data analytics course covering analysis techniques and tools",
    url: "#",
    color: "#0056D2",
    gradient: "from-blue-500 to-cyan-500",
    image: "/Certifications/Course completion/Data analytics.jpg",
  },
  {
    name: "Data Analytics using Excel",
    issuer: "Microsoft Training",
    date: "2024",
    description: "Advanced Excel for data analysis and business intelligence",
    url: "#",
    color: "#217346",
    gradient: "from-green-600 to-emerald-500",
    image: "/Certifications/Course completion/data anaytics using excel.jpg",
  },
  {
    name: "Data Visualization and Storytelling in Python",
    issuer: "Data Science Course",
    date: "2024",
    description: "Creating compelling data visualizations and narratives using Python",
    url: "#",
    color: "#F59E0B",
    gradient: "from-amber-500 to-orange-500",
    image: "/Certifications/Course completion/data visualization and story telling in python.jpg",
  },
  {
    name: "Generative AI",
    issuer: "AI Training Program",
    date: "2024",
    description: "Fundamentals of generative AI and large language models",
    url: "#",
    color: "#8B5CF6",
    gradient: "from-purple-500 to-pink-500",
    image: "/Certifications/Course completion/generative ai.jpg",
  },
  {
    name: "Introduction to AI",
    issuer: "AI Foundation Course",
    date: "2024",
    description: "Core concepts of artificial intelligence and machine learning",
    url: "#",
    color: "#6366F1",
    gradient: "from-indigo-500 to-purple-500",
    image: "/Certifications/Course completion/intro to ai.jpg",
  },
  {
    name: "Introduction to AI & Vector Search",
    issuer: "Advanced AI Course",
    date: "2024",
    description: "AI fundamentals with focus on vector databases and semantic search",
    url: "#",
    color: "#EC4899",
    gradient: "from-pink-500 to-rose-500",
    image: "/Certifications/Course completion/Intro to ai vector.jpeg",
  },
  {
    name: "Introduction to Process Mining",
    issuer: "Business Analytics",
    date: "2024",
    description: "Process mining techniques for business process optimization",
    url: "#",
    color: "#14B8A6",
    gradient: "from-teal-500 to-cyan-500",
    image: "/Certifications/Course completion/Intro to process mining.jpg",
  },
  {
    name: "MongoDB Basics",
    issuer: "MongoDB University",
    date: "2024",
    description: "Fundamentals of MongoDB database and NoSQL concepts",
    url: "https://university.mongodb.com",
    color: "#00ED64",
    gradient: "from-green-500 to-emerald-400",
    image: "/Certifications/Course completion/mongodb basics.jpeg",
  },
  {
    name: "MongoDB Aggregation",
    issuer: "MongoDB University",
    date: "2024",
    description: "Advanced aggregation framework and data processing in MongoDB",
    url: "https://university.mongodb.com",
    color: "#00ED64",
    gradient: "from-green-500 to-emerald-400",
    image: "/Certifications/Course completion/mongodb aggregation.jpeg",
  },
  {
    name: "MongoDB Data Modelling",
    issuer: "MongoDB University",
    date: "2024",
    description: "Best practices for data modeling in MongoDB databases",
    url: "https://university.mongodb.com",
    color: "#00ED64",
    gradient: "from-green-500 to-emerald-400",
    image: "/Certifications/Course completion/mongodb data modelling.jpeg",
  },
  {
    name: "MongoDB Indexes",
    issuer: "MongoDB University",
    date: "2024",
    description: "Optimizing MongoDB performance with indexing strategies",
    url: "https://university.mongodb.com",
    color: "#00ED64",
    gradient: "from-green-500 to-emerald-400",
    image: "/Certifications/Course completion/mongodb indexes.jpeg",
  },
  {
    name: "MongoDB Transactions",
    issuer: "MongoDB University",
    date: "2024",
    description: "Implementing ACID transactions in MongoDB",
    url: "https://university.mongodb.com",
    color: "#00ED64",
    gradient: "from-green-500 to-emerald-400",
    image: "/Certifications/Course completion/mongodb transactions.jpeg",
  },
  {
    name: "Power Platform Fundamentals",
    issuer: "Microsoft",
    date: "2024",
    description: "Microsoft Power Platform including Power Apps, Power Automate, and Power BI",
    url: "https://microsoft.com",
    color: "#742774",
    gradient: "from-purple-700 to-purple-500",
    image: "/Certifications/Course completion/power platform fundamentals.jpg",
  },
  {
    name: "Probabilistic and Statistics using Python",
    issuer: "Data Science Course",
    date: "2024",
    description: "Statistical analysis and probability theory with Python",
    url: "#",
    color: "#3B82F6",
    gradient: "from-blue-500 to-indigo-500",
    image: "/Certifications/Course completion/probalistic and statistic using python.jpg",
  },
  {
    name: "Statistical Inference using Python",
    issuer: "Statistics Course",
    date: "2024",
    description: "Advanced statistical inference techniques using Python",
    url: "#",
    color: "#8B5CF6",
    gradient: "from-violet-500 to-purple-500",
    image: "/Certifications/Course completion/statistical inference using python.jpg",
  },
  {
    name: "Statistics for Data Science",
    issuer: "Data Science Program",
    date: "2024",
    description: "Core statistical concepts for data science applications",
    url: "#",
    color: "#06B6D4",
    gradient: "from-cyan-500 to-blue-500",
    image: "/Certifications/Course completion/Statistics for data science.jpg",
  },
  {
    name: "Basics of Linear Algebra using Python",
    issuer: "Mathematics Course",
    date: "2024",
    description: "Linear algebra fundamentals with Python implementation",
    url: "#",
    color: "#10B981",
    gradient: "from-emerald-500 to-teal-500",
    image: "/Certifications/Course completion/Basic of linear algebra using python.jpg",
  },
  {
    name: "Basics of Python",
    issuer: "Programming Course",
    date: "2024",
    description: "Python programming fundamentals and core concepts",
    url: "#",
    color: "#3776AB",
    gradient: "from-blue-600 to-sky-500",
    image: "/Certifications/Course completion/basic of python.jpg",
  },
  {
    name: "Ticket in a Week",
    issuer: "Agile Training",
    date: "2024",
    description: "Agile development and rapid delivery methodologies",
    url: "#",
    color: "#F59E0B",
    gradient: "from-amber-500 to-yellow-500",
    image: "/Certifications/Course completion/ticket in a week.jpg",
  },
  {
    name: "WS Cube Tech Course",
    issuer: "WS Cube Tech",
    date: "2024",
    description: "Web development and technology training program",
    url: "#",
    color: "#EF4444",
    gradient: "from-red-500 to-pink-500",
    image: "/Certifications/Course completion/ws cube tech.jpg",
  },
];

const badges: Achievement[] = [
  {
    name: "AWS Voice Emerging Speaker",
    issuer: "Amazon Web Services",
    date: "2024",
    description: "Recognition as an emerging speaker in the AWS community",
    url: "https://aws.amazon.com",
    color: "#FF9900",
    gradient: "from-orange-500 to-yellow-500",
    image: "/Certifications/Badges/Aws Voice emerging speaker.jpg",
  },
  {
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2024",
    description: "AWS Certified Cloud Practitioner - foundational cloud knowledge",
    url: "https://aws.amazon.com/certification",
    color: "#FF9900",
    gradient: "from-orange-500 to-amber-500",
    image: "/Certifications/Badges/cloud practitioner.png",
  },
  {
    name: "Fundamentals of Responsible Generative AI",
    issuer: "AI Ethics Program",
    date: "2024",
    description: "Understanding ethical considerations in generative AI development",
    url: "#",
    color: "#8B5CF6",
    gradient: "from-purple-500 to-pink-500",
    image: "/Certifications/Badges/fundamentals of responsible generative ai.jpg",
  },
  {
    name: "Google Cloud - Intro to Gen AI",
    issuer: "Google Cloud",
    date: "2024",
    description: "Introduction to generative AI on Google Cloud Platform",
    url: "https://cloud.google.com",
    color: "#4285F4",
    gradient: "from-blue-500 to-cyan-500",
    image: "/Certifications/Badges/google cloud -Intro to gen ai.jpg",
  },
  {
    name: "Program Neural Network with TensorFlow",
    issuer: "TensorFlow Certification",
    date: "2024",
    description: "Building and training neural networks using TensorFlow framework",
    url: "https://tensorflow.org",
    color: "#FF6F00",
    gradient: "from-orange-600 to-amber-500",
    image: "/Certifications/Badges/program neural network with tensorflow.png",
  },
];

const categories = [
  { id: "participation" as Category, label: "Participation", icon: Medal, gradient: "from-purple-500 to-pink-500", items: participationCertificates },
  { id: "courses" as Category, label: "Courses", icon: GraduationCap, gradient: "from-blue-500 to-cyan-500", items: courseCompletions },
  { id: "badges" as Category, label: "Badges", icon: BadgeCheck, gradient: "from-emerald-500 to-green-400", items: badges },
];

const AchievementCard = ({ item, index }: { item: Achievement; index: number }) => {
  return (
    <motion.a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.9 }}
      transition={{ 
        delay: index * 0.1, 
        duration: 0.5,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.03,
        y: -8,
        boxShadow: `0 20px 40px ${item.color}25`,
      }}
      className="glass rounded-2xl p-6 relative overflow-hidden group block"
    >
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${item.gradient}`}
      />

      <div className="relative z-10">
        <div className="mb-4 rounded-xl overflow-hidden">
          <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
        </div>
        <div className="flex items-start justify-between mb-4">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="p-3 rounded-xl"
            style={{ backgroundColor: `${item.color}20` }}
          >
            <Award size={28} style={{ color: item.color }} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.3 }}
            className="flex items-center gap-2 text-muted-foreground group-hover:text-primary transition-colors"
          >
            <ExternalLink size={16} />
          </motion.div>
        </div>

        <h3 className="text-lg font-display font-bold mb-2 line-clamp-2">{item.name}</h3>
        
        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
          <Building2 size={14} />
          <span>{item.issuer}</span>
        </div>
        
        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
          <Calendar size={14} />
          <span>{item.date}</span>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-3">{item.description}</p>
      </div>

      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
        style={{
          border: `2px solid ${item.color}`,
          boxShadow: `inset 0 0 20px ${item.color}15`,
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.a>
  );
};

const Certifications = () => {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  const currentCategory = activeCategory ? categories.find(c => c.id === activeCategory) : null;

  return (
    <PageTransition className="section-container gradient-bg">
      <GradientBlurs />

      <div className="relative z-10 min-h-screen px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <StaggerContainer>
            <StaggerItem>
              <motion.div className="text-center mb-12">
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
                  My <span className="gradient-text">Achievements</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Certifications, badges, and recognitions that showcase my learning journey
                </p>
              </motion.div>
            </StaggerItem>

            <AnimatePresence mode="wait">
              {!activeCategory ? (
                /* Category Cards - Initial View */
                <motion.div
                  key="categories"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                  {categories.map((category, index) => {
                    const Icon = category.icon;
                    
                    return (
                      <motion.div
                        key={category.id}
                        onClick={() => setActiveCategory(category.id)}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.03, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                        className="relative cursor-pointer glass rounded-2xl p-8 overflow-hidden hover:shadow-xl transition-all duration-300 group"
                      >
                        {/* Hover gradient background */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-15 transition-opacity duration-300`} />
                        
                        <div className="relative z-10">
                          <div className="flex items-center justify-between mb-6">
                            <motion.div
                              className={`p-4 rounded-xl bg-gradient-to-br ${category.gradient}`}
                              whileHover={{ rotate: 10, scale: 1.1 }}
                            >
                              <Icon size={32} className="text-white" />
                            </motion.div>
                            <span className="px-3 py-1 rounded-full text-sm font-medium bg-muted text-muted-foreground">
                              {category.items.length} items
                            </span>
                          </div>
                          
                          <h3 className="text-2xl font-display font-bold mb-2">{category.label}</h3>
                          <p className="text-muted-foreground mb-4">
                            {category.id === "participation" && "Event participations & workshops"}
                            {category.id === "courses" && "Completed online courses"}
                            {category.id === "badges" && "Earned skill badges"}
                          </p>
                          
                          <div className={`inline-flex items-center gap-2 text-sm font-medium bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}>
                            View all <ArrowLeft size={16} className="rotate-180 text-primary" />
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              ) : (
                /* Achievement Cards - Detail View */
                <motion.div
                  key="achievements"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 100 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Back Button */}
                  <motion.button
                    onClick={() => setActiveCategory(null)}
                    whileHover={{ scale: 1.05, x: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 glass px-4 py-2 rounded-xl mb-8 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ArrowLeft size={20} />
                    <span>Back to categories</span>
                  </motion.button>

                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-8">
                    <div className={`p-4 rounded-xl bg-gradient-to-br ${currentCategory?.gradient}`}>
                      {currentCategory && <currentCategory.icon size={28} className="text-white" />}
                    </div>
                    <div>
                      <h2 className="text-2xl md:text-3xl font-display font-bold">{currentCategory?.label}</h2>
                      <p className="text-muted-foreground">{currentCategory?.items.length} achievements</p>
                    </div>
                  </div>

                  {/* Achievement Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {currentCategory?.items.map((item, index) => (
                      <AchievementCard key={item.name} item={item} index={index} />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </StaggerContainer>
        </div>
      </div>
    </PageTransition>
  );
};

export default Certifications;
