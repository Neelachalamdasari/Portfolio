import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Profiles from "./components/Profiles";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <div className="section-separator" />
      <About />
      <div className="section-separator" />
      <Skills />
      <div className="section-separator" />
      <Projects />
      <div className="section-separator" />
      <Profiles />
      <div className="section-separator" />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;