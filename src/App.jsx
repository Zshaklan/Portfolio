import About from "./components/About";
import Certificate from "./components/Certificate";
import Contact from "./components/Contact";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";

const App = () => {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Certificate />
      <Projects />
      <Contact />
    </>
  );
};

export default App;
