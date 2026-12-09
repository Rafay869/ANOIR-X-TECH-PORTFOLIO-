import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Contact from "./components/Contact";

function App() {
  return(
    <>
      <Navbar />
      <main>
      <Hero />
      <Projects />
      <Services />
      <Contact />
      </main>
    </>
  );
}
export default App;