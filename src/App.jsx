import Navbar from "./layout/Navbar";
import Hero from "./pages/Hero";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Approach from "./pages/Approach";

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
        </main>
      </div>
    </section>
  );
};

export default App;
