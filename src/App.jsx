import Navbar from "./layout/Navbar";
import Hero from "./pages/Hero";

const App = () => {
  return (
    <section>
      <div>
        <nav>
          <Navbar />
        </nav>
        <main>
          <Hero />
        </main>
      </div>
    </section>
  );
};

export default App;
