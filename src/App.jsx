import Navbar from "./Layouts/Navbar";
import Testimonials from "./components/Testimonials";
import {useEffect, useState} from "react";
import Aos from "aos";
import "aos/dist/aos.css";
import { lazy, Suspense } from "react";
import { Analytics } from "@vercel/analytics/react"


const Hero = lazy(() => import("./components/Hero"));
const Skills = lazy(() => import("./components/Skills"));
const Service = lazy(() => import("./components/Services"));
const Projects = lazy(() => import("./components/Projects"));
const Hireme = lazy(() => import("./components/Hireme"));
const Contact = lazy(() => import("./components/Contact"));

const App = () => {
  useEffect(() => {
    Aos.init({
      duration: 1200,
      offset: 100,
      disable: "",
    });
  }, []);

  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
      setYear(new Date().getFullYear());
  })

  return (
    <Suspense fallback={<div>Loading...</div>}>
        <Analytics/>
      <Navbar />
      <Hero />
      <Skills />
      <Service />
      <Projects />
       {/*<Testimonials />*/}
      <Hireme />
      <Contact />
      <footer className="p-3 text-center">
        <h6 className="mb-3">Tracy | Tech Girlie</h6>
        <p>{`Tech Girlie © All Copyrights Reserved ${year}`}</p>
      </footer>
    </Suspense>
  );
};

export default App;
