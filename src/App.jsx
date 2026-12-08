import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Highlights from './components/Highlights';
import GettingThere from './components/GettingThere';
import Gallery from './components/Gallery';
import CommunityContact from './components/CommunityContact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Highlights />
        <GettingThere />
        <Gallery />
        <CommunityContact />
      </main>

      <Footer />
    </>
  );
}
