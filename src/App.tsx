import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Button } from './components/ui/Button';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { EventsPage } from './pages/EventsPage';
import { FaqPage } from './pages/FaqPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { JoinUsPage } from './pages/JoinUsPage';
import { PartnersPage } from './pages/PartnersPage';
import { WhatWeDoPage } from './pages/WhatWeDoPage';

function NotFoundPage() {
  return (
    <Layout darkHero>
      <section className="bg-[#071B46] text-white py-28 lg:py-36">
        <div className="mx-auto max-w-3xl px-6 text-center space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F9C52B]">404</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
            This Page Is Beyond Our Map.
          </h1>
          <p className="text-base text-white/80 max-w-lg mx-auto">
            The page you requested could not be found. Explore our programs or return to the Beyond
            Community homepage.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Button to="/" variant="gold" size="md">
              Back to Home
            </Button>
            <Button to="/what-we-do" variant="outline-light" size="md">
              Explore Programs
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/what-we-do" element={<WhatWeDoPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/join" element={<JoinUsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/partners" element={<PartnersPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
