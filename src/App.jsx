import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div className="bg-[#222831] text-white select-none">

      <Navbar />

      <div className="snap-y snap-mandatory h-screen overflow-y-scroll scroll-smooth">

        <Hero />
        <About />
        <Projects />
        <Contact />
        <Footer />

      </div>
    </div>
  );
}

export default App;
