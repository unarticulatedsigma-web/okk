import React from 'react';
import { StarField } from '@/components/3d/StarField';
import { Navigation } from '@/components/portfolio/Navigation';
import { HeroSection } from '@/components/portfolio/HeroSection';
import { EducationSection } from '@/components/portfolio/EducationSection';
import { SkillsSection } from '@/components/portfolio/SkillsSection';
import { ProjectsSection } from '@/components/portfolio/ProjectsSection';
import { AchievementsSection } from '@/components/portfolio/AchievementsSection';
import { ContactSection } from '@/components/portfolio/ContactSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* 3D Starfield Background */}
      <StarField />
      
      {/* Floating Navigation */}
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Education Section */}
      <EducationSection />
      
      {/* Skills Section */}
      <SkillsSection />
      
      {/* Projects Section */}
      <ProjectsSection />
      
      {/* Achievements Section */}
      <AchievementsSection />
      
      {/* Contact Section */}
      <ContactSection />
    </div>
  );
};

export default Index;
