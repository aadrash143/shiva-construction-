import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EnterpriseProofBand } from './components/EnterpriseProofBand';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { FieldGallerySection } from './components/FieldGallerySection';
import { WorkforceAndCompliance } from './components/WorkforceAndCompliance';
import { ContactSection, type PrefilledInquiry } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProfilePdfModal } from './components/ProfilePdfModal';
import type { ProjectRecord } from './data/companyData';

export function App() {
  const [prefilledInquiry, setPrefilledInquiry] = useState<PrefilledInquiry | null>(null);
  const [isPdfOpen, setIsPdfOpen] = useState(false);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setPrefilledInquiry({
      service: serviceTitle,
      message: `We would like to request a tender quotation and capability discussion for ${serviceTitle}.`,
      timestamp: Date.now(),
    });
    scrollToContact();
  };

  const handleInquireSimilarProject = (project: ProjectRecord) => {
    const mappedService =
      project.category === 'Piping & Mechanical'
        ? 'Above-Ground & Underground Piping'
        : project.category === 'Structural & Equipment'
        ? 'Structural Works & Heavy Equipment Erection'
        : 'Electrical & Instrumentation (E&I)';

    setPrefilledInquiry({
      service: mappedService,
      location: project.location,
      message: `We are seeking a quotation for a package similar to your ${project.endClient} execution (${project.scope}).`,
      timestamp: Date.now(),
    });
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection onOpenProfilePdf={() => setIsPdfOpen(true)} />
        <EnterpriseProofBand />
        <ServicesSection onSelectService={handleSelectService} />
        <ProjectsSection onInquireSimilar={handleInquireSimilarProject} />
        <FieldGallerySection />
        <WorkforceAndCompliance onOpenProfilePdf={() => setIsPdfOpen(true)} />
        <ContactSection prefilledInquiry={prefilledInquiry} />
      </main>
      <Footer />
      <ProfilePdfModal isOpen={isPdfOpen} onClose={() => setIsPdfOpen(false)} />
    </div>
  );
}

export default App;
