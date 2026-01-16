import { motion } from "framer-motion";
import { Calendar, Tag, ExternalLink } from "lucide-react";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/PageTransition";
import { GradientBlurs } from "@/components/GradientBlurs";

type TechTalk = {
  title: string;
  role: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
};

const techTalks: TechTalk[] = [
  {
    title: "Accelerating Cloud Development & Deployment with AI and Amazon Q CLI",
    role: "Lightning Talk Speaker",
    description: "Delivered a lightning talk on how AI and Amazon Q CLI accelerate cloud development and deployment using natural language-driven automation. Demonstrated real-world DevOps use cases to boost productivity.",
    image: "/techtalks/Aws student community day.jpg",
    tags: ["AWS", "Amazon Q", "Cloud", "DevOps", "AI"],
    link: "https://www.linkedin.com/posts/awscloudclubaurcm_aws-awsstudentcommunityday-awsdevelopers-ugcPost-7388933368467357696-tDh1?utm_source=share&utm_medium=member_desktop",
  },
  {
    title: "Panelist at Google DevFest Madurai 2025",
    role: "Panelist",
    description: "Participated as a panelist at Google DevFest Madurai 2025. Shared experiences, answered audience questions, and gained valuable insights into public speaking and community collaboration.",
    image: "/techtalks/google devfest-Panelist.jpg",
    tags: ["GDG", "DevFest", "Public Speaking", "Community"],
    link: "https://www.linkedin.com/posts/aysha-dheesan-banu_googledevfest-gdgmadurai-speakerexperience-activity-7405899876816838656-4diL?utm_source=share&utm_medium=member_desktop",
  },
  {
    title: "AI for Bharat – AWS Kiro: Agentic AI for Production-Ready Software",
    role: "Speaker",
    description: "Delivered a talk on AWS Kiro and how agentic AI helps transform ideas into production-ready software using intelligent workflows.",
    image: "/techtalks/Aws -Ai for Bharat.jpg",
    tags: ["AWS Kiro", "Agentic AI", "Cloud", "AI for Bharat"],
    link: "https://www.linkedin.com/posts/aysha-dheesan-banu_awskiro-aibharat-agenticai-activity-7412101818102546432-NTRk?utm_source=share&utm_medium=member_desktop",
  },
];

const TechTalks = () => {
  return (
    <PageTransition className="section-container gradient-bg">
      <GradientBlurs />

      <div className="relative z-10 min-h-screen px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <StaggerContainer>
            <StaggerItem>
              <motion.div className="text-center mb-12">
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
                  Tech <span className="gradient-text">Talks</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Speaking engagements and panel discussions on cloud, AI, and emerging technologies
                </p>
              </motion.div>
            </StaggerItem>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
              {techTalks.map((talk, index) => (
                <StaggerItem key={talk.title}>
                  <motion.a
                    href={talk.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="glass rounded-2xl overflow-hidden group block h-full"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={talk.image}
                        alt={talk.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/90 text-primary-foreground">
                          {talk.role}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-display font-bold mb-3 line-clamp-2">
                        {talk.title}
                      </h3>

                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                        {talk.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {talk.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs bg-muted text-muted-foreground"
                          >
                            <Tag size={12} />
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 text-primary text-sm font-medium">
                        <ExternalLink size={16} />
                        View My Talk
                      </div>
                    </div>
                  </motion.a>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </div>
    </PageTransition>
  );
};

export default TechTalks;
