import Navbar from "./layout/Navbar";
import Hero from "./pages/Hero";
import About from "./pages/About";
import Projects from "./pages/Projects";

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
        </main>
      </div>
    </section>
  );
};

export default App;
