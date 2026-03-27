import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Github, Linkedin, Mail, ExternalLink, Award, Code, Briefcase } from "lucide-react";

/**
 * Design Philosophy: Modern Minimalist with Depth
 * - Clean, spacious layouts with intentional negative space
 * - Glassmorphic cards with subtle depth and blur effects
 * - Navy blue (#0F172A) and Teal (#14B8A6) color scheme
 * - Smooth animations and hover effects
 * - Asymmetric layouts with staggered content placement
 */

export default function Home() {
  const profileImage = "https://d2xsxph8kpxj0f.cloudfront.net/310519663484508079/C5qh3tJWmGheQR8DN49R8D/monish-profile_82d28884.jpg";
  const achievementImage = "https://d2xsxph8kpxj0f.cloudfront.net/310519663484508079/C5qh3tJWmGheQR8DN49R8D/achievement-certificate_2ab657ad.webp";
  const heroBackground = "https://d2xsxph8kpxj0f.cloudfront.net/310519663484508079/C5qh3tJWmGheQR8DN49R8D/hero-background-jBVNzuxkSpijpnSN7Eibur.webp";
  const achievementsPattern = "https://d2xsxph8kpxj0f.cloudfront.net/310519663484508079/C5qh3tJWmGheQR8DN49R8D/achievements-pattern-V662MB8cVFDkc5gVSCpi3u.webp";
  const projectsAccent = "https://d2xsxph8kpxj0f.cloudfront.net/310519663484508079/C5qh3tJWmGheQR8DN49R8D/projects-accent-feKvDx2ynfL8aWsRtVwVLd.webp";

  const projects = [
    {
      title: "Smart Packaging Recycling System",
      description: "Developed and implemented a barcode-enabled packaging recycling system for the campus canteen to promote sustainable consumption and reduce waste.",
      features: ["Barcode Integration", "30% Security Deposit Mechanism", "Sustainability Focus"],
      tags: ["System Design", "Backend", "Database"],
    },
    {
      title: "Dynamic Weather-Based Recommendation App",
      description: "Developed a real-time weather intelligence application that delivers personalized lifestyle recommendations based on live weather data.",
      features: ["Real-time Weather APIs", "Location-based Suggestions", "Personalization Engine"],
      tags: ["React", "APIs", "Frontend"],
    },
  ];

  const skills = {
    languages: ["C", "C++", "Java", "SQL (MySQL)"],
    web: ["HTML", "CSS", "React"],
    aiml: ["NLP", "Computer Vision"],
    backend: ["Spring Boot"],
    tools: ["Git", "GitHub", "Google Colab", "WordPress"],
  };

  const achievements = [
    {
      title: "First Place - Bioideathon",
      subtitle: "National Level",
      icon: "🏆",
    },
    {
      title: "Third Place - Tanrotsav Technical Symposium",
      subtitle: "Amrita Vishwa Vidyapeetham",
      icon: "🥉",
    },
    {
      title: "Third Place - Green Hackathon",
      subtitle: "Amrita Chennai",
      icon: "🌱",
    },
  ];

  const experience = [
    {
      role: "Affiliate Marketing Website Developer",
      company: "Amazon Associates",
      year: "2024",
      description: "Built and managed WordPress-based self-care affiliate website with SEO-optimized content and affiliate link integration.",
      highlights: ["WordPress Development", "SEO Optimization", "Revenue Generation", "Digital Marketing"],
    },
  ];

  const leadership = [
    {
      role: "GeeksforGeeks Club Organizer & Leader",
      description: "Organized and led multiple technical events, successfully coordinated three major programs by managing planning, logistics, and cross-team collaboration.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200/50 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-teal-600 bg-clip-text text-transparent">
            Monish R
          </div>
          <div className="flex gap-6 items-center">
            <a href="#projects" className="text-slate-600 hover:text-teal-600 transition-colors text-sm font-medium">
              Projects
            </a>
            <a href="#skills" className="text-slate-600 hover:text-teal-600 transition-colors text-sm font-medium">
              Skills
            </a>
            <a href="#achievements" className="text-slate-600 hover:text-teal-600 transition-colors text-sm font-medium">
              Achievements
            </a>
            <a href="#contact" className="text-slate-600 hover:text-teal-600 transition-colors text-sm font-medium">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url('${heroBackground}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 to-white/80" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Profile Image */}
            <div className="flex justify-center md:justify-start animate-fade-in">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-400/30 to-blue-400/30 rounded-2xl blur-2xl" />
                <img
                  src={profileImage}
                  alt="Monish R"
                  className="relative w-64 h-80 rounded-2xl object-cover shadow-2xl hover:shadow-3xl transition-shadow duration-300"
                />
              </div>
            </div>

            {/* Right: Hero Content */}
            <div className="space-y-6 animate-fade-in-delay">
              <div>
                <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-4 leading-tight">
                  Hi, I'm <span className="bg-gradient-to-r from-blue-700 to-teal-600 bg-clip-text text-transparent">Monish</span>
                </h1>
                <p className="text-xl text-slate-600 font-light leading-relaxed">
                  A passionate B.Tech Computer Science student at Amrita Vishwa Vidyapeetham, Chennai. I build innovative solutions combining web development, AI/ML, and sustainable technology.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a href="https://github.com/darmoni1234" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-blue-700 hover:bg-blue-800 text-white gap-2">
                    <Github size={18} />
                    GitHub
                  </Button>
                </a>
                <a href="https://linkedin.com/in/monish-ramachandran" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="border-teal-600 text-teal-600 hover:bg-teal-50 gap-2">
                    <Linkedin size={18} />
                    LinkedIn
                  </Button>
                </a>
                <a href="mailto:darmoni1234@gmail.com">
                  <Button variant="outline" className="border-slate-300 gap-2">
                    <Mail size={18} />
                    Email
                  </Button>
                </a>
              </div>

              <div className="pt-4 flex gap-8 text-sm">
                <div>
                  <div className="text-2xl font-bold text-blue-700">3</div>
                  <div className="text-slate-600">Major Projects</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-teal-600">3</div>
                  <div className="text-slate-600">Awards Won</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-700">10+</div>
                  <div className="text-slate-600">Tech Skills</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-12">
            <Code className="text-teal-600" size={32} />
            <h2 className="text-4xl font-bold text-slate-900">Featured Projects</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <Card
                key={idx}
                className="group relative overflow-hidden bg-gradient-to-br from-white to-slate-50 border-slate-200/50 hover:border-teal-300 hover:shadow-xl transition-all duration-300 p-8"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br from-teal-400 to-blue-400 transition-opacity duration-300" />
                <div className="relative">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{project.title}</h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">{project.description}</p>

                  <div className="mb-4">
                    <div className="text-sm font-semibold text-slate-700 mb-2">Key Features:</div>
                    <ul className="space-y-1">
                      {project.features.map((feature, i) => (
                        <li key={i} className="text-sm text-slate-600 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-900 mb-12">Technical Skills</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <Card
                key={category}
                className="bg-white/80 backdrop-blur-sm border-slate-200/50 hover:border-teal-300 hover:shadow-lg transition-all duration-300 p-6"
              >
                <h3 className="text-lg font-bold text-slate-900 mb-4 capitalize">
                  {category.replace(/([A-Z])/g, " $1").trim()}
                </h3>
                <div className="space-y-2">
                  {items.map((skill, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-teal-500" />
                      <span className="text-slate-700">{skill}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 bg-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url('${achievementsPattern}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 to-white/80" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-12">
            <Award className="text-blue-700" size={32} />
            <h2 className="text-4xl font-bold text-slate-900">Achievements & Awards</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {achievements.map((achievement, idx) => (
              <Card
                key={idx}
                className="bg-gradient-to-br from-white to-slate-50 border-slate-200/50 hover:border-teal-300 hover:shadow-xl transition-all duration-300 p-8 text-center"
              >
                <div className="text-5xl mb-4">{achievement.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{achievement.title}</h3>
                <p className="text-slate-600">{achievement.subtitle}</p>
              </Card>
            ))}
          </div>

          {/* Achievement Certificate */}
          <Card className="bg-white border-slate-200/50 overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="p-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Certificate of Achievement</h3>
              <img
                src={achievementImage}
                alt="Achievement Certificate"
                className="w-full rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              />
            </div>
          </Card>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-12">
            <Briefcase className="text-teal-600" size={32} />
            <h2 className="text-4xl font-bold text-slate-900">Experience</h2>
          </div>

          <div className="space-y-6">
            {experience.map((exp, idx) => (
              <Card
                key={idx}
                className="bg-white/80 backdrop-blur-sm border-slate-200/50 hover:border-teal-300 hover:shadow-lg transition-all duration-300 p-8"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">{exp.role}</h3>
                    <p className="text-teal-600 font-semibold">{exp.company}</p>
                  </div>
                  <span className="text-slate-600 font-medium">{exp.year}</span>
                </div>
                <p className="text-slate-600 mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.highlights.map((highlight, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-teal-100 text-teal-700"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-900 mb-12">Leadership & Community</h2>

          <div className="space-y-6">
            {leadership.map((lead, idx) => (
              <Card
                key={idx}
                className="bg-gradient-to-r from-blue-50 to-teal-50 border-blue-200/50 hover:border-teal-300 hover:shadow-lg transition-all duration-300 p-8"
              >
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{lead.role}</h3>
                <p className="text-slate-600 leading-relaxed">{lead.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-900 mb-12">Education</h2>

          <Card className="bg-white border-slate-200/50 hover:border-teal-300 hover:shadow-lg transition-all duration-300 p-8">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">B.Tech in Computer Science</h3>
                <p className="text-teal-600 font-semibold">Amrita Vishwa Vidyapeetham, Chennai</p>
              </div>
              <span className="text-slate-600 font-medium">2023 - 2027</span>
            </div>
            <p className="text-slate-600">Currently pursuing a Bachelor of Technology degree in Computer Science with focus on AI/ML and web development.</p>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-blue-700 to-teal-600">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Let's Connect</h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:darmoni1234@gmail.com">
              <Button className="bg-white text-blue-700 hover:bg-blue-50 gap-2 text-lg px-8 py-6">
                <Mail size={20} />
                Send Email
              </Button>
            </a>
            <a href="https://linkedin.com/in/monish-ramachandran" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 gap-2 text-lg px-8 py-6">
                <Linkedin size={20} />
                LinkedIn
              </Button>
            </a>
            <a href="https://github.com/darmoni1234" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 gap-2 text-lg px-8 py-6">
                <Github size={20} />
                GitHub
              </Button>
            </a>
          </div>

          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-blue-100">
              Phone: <a href="tel:+918122918387" className="text-white font-semibold hover:underline">+91 8122918387</a>
            </p>
            <p className="text-blue-100 mt-2">
              © 2026 Monish R. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
