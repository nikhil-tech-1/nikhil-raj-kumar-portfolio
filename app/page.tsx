import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { EducationSection } from "@/sections/EducationSection";
import { SkillsSection } from "@/sections/SkillsSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { ExperienceSection } from "@/sections/ExperienceSection";
import { CertificatesSection } from "@/sections/CertificatesSection";
import { GitHubSection } from "@/sections/GitHubSection";
import { ContactSection } from "@/sections/ContactSection";
import { FooterSection } from "@/sections/FooterSection";
import { portfolioConfig } from "@/lib/config";
import { fetchGitHubProfile } from "@/lib/github";

export default async function HomePage() {
  const { user, repos } = await fetchGitHubProfile(portfolioConfig.social.githubUsername);

  return (
    <div className="cyber-grid-bg relative min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificatesSection />
        <GitHubSection user={user} repos={repos} />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  );
}

