import './App.css'
import About from './components/About'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services';
import CoursesCard from './components/Courses/CourseCard';
import AOS from 'aos';
import "aos/dist/aos.css";
import { useEffect } from 'react';
import Contact from './components/Contact';
import Footer from './components/Footer';


function App() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: "ease-in-out" });
  }, []);

  return (
    <>
      <Header />
      <main className="pt-20">
        <Hero />
        <About />
        <Services />
        <CoursesCard />
        <Contact /> 
      </main>
      <Footer />
    </>
  )
}

export default App
