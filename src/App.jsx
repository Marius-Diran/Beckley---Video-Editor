import Navbar from "./layout/Navbar";
import Hero from "./pages/Hero";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Approach from "./pages/Approach";
import Services from "./pages/Service";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";
import Footer from "./layout/Footer";

const App = () => {
  return (
    <section>
      <div>
        <nav>
          <Navbar />
        </nav>
        <main>
          <Hero />
          <About />
          <Projects />
          <Approach />
          <Services />
          <Testimonials />
          <Contact />
        </main>

        <footer>
          <Footer />
        </footer>
      </div>
    </section>
  );
};

export default App;
