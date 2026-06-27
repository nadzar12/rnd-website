import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Footer from "@/components/Footer";
import FeatureCard from "@/components/FeatureCard";
import SectionTitle from "@/components/ui/SectionTitle";
import Team from "@/components/Team";
import Contact from "@/components/contact";
import {
  BookOpen,
  Calendar,
  Trophy,
  Lightbulb,
  Presentation,
  Camera,
} from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Statistik */}
      <Stats />

      {/* Knowledge Center */}
      <section
        id="knowledge"
        className="max-w-7xl mx-auto py-20 px-6"
      >
       <SectionTitle
    title="Apa yang tersedia di RND HUB?"
    subtitle="Seluruh kebutuhan anggota Divisi RND tersedia dalam satu platform." 
/>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

  <FeatureCard
    href="/knowledge"
    icon={<BookOpen size={42} />}
    title="Knowledge Center"
    description="Materi Arduino, ESP32, PLC, IoT, Python, OpenCV, Elektronika dan lainnya."
  />

  <FeatureCard
    href="/calendar"
    icon={<Calendar size={42} />}
    title="Kalender"
    description="Jadwal rapat, pelatihan, sharing knowledge, dan agenda RND."
  />

  <FeatureCard
    href="/competition"
    icon={<Trophy size={42} />}
    title="Competition"
    description="Informasi lomba internal, nasional, hingga internasional."
  />

  <FeatureCard
    href="/project"
    icon={<Lightbulb size={42} />}
    title="Project"
    description="Daftar project yang sedang dikembangkan anggota Divisi RND."
  />

  <FeatureCard
    href="/sharing"
    icon={<Presentation size={42} />}
    title="Sharing Knowledge"
    description="Materi sharing mingguan beserta dokumentasinya."
  />

  <FeatureCard
    href="/gallery"
    icon={<Camera size={42} />}
    title="Gallery"
    description="Dokumentasi seluruh kegiatan Divisi RND."
  />

</div>
      </section>

      {/* Competition */}
      <section
        id="competition"
        className="max-w-7xl mx-auto py-24 px-6"
      >
        <h2 className="text-4xl font-bold text-slate-900">
          Competition Center
        </h2>

        <p className="mt-4 text-slate-600">
          Seluruh informasi lomba akan ditampilkan di sini.
        </p>
      </section>

      {/* Project */}
      <section
        id="project"
        className="max-w-7xl mx-auto py-24 px-6"
      >
        <h2 className="text-4xl font-bold text-slate-900">
          Project Showcase
        </h2>

        <p className="mt-4 text-slate-600">
          Semua project Divisi RND akan ditampilkan di sini.
        </p>
      </section>
      <Team />
      <Contact />
      {/* Footer */}
      <Footer />
    </>
  );
}