import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import BackToTop from '@/components/BackToTop';
import { getSortedPostsData } from '@/lib/blog';

const Skills = dynamic(() => import('@/components/Skills'));
const Achievements = dynamic(() => import('@/components/Achievements'));
const Testimonials = dynamic(() => import('@/components/Testimonials'));
const Blog = dynamic(() => import('@/components/Blog'));
const Contact = dynamic(() => import('@/components/Contact'));
const Footer = dynamic(() => import('@/components/Footer'));

export default function Home() {
  const posts = getSortedPostsData();

  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Achievements />
      <Projects />
      <Skills />
      <Testimonials />
      <Blog posts={posts} />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  );
}
