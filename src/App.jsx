import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Journey from "./components/sections/Journey";
import Stats from "./components/sections/Stats";
import Work from "./components/sections/Work";

import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import CursorGlow from "./components/ui/CursorGlow";
import Skills from "./components/sections/Skills";

function App() {
  return (
    <>
   
    <CursorGlow/>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Work />
        <Journey />
        <Stats />
        <Contact />
        <Footer/>
      </main>
    </>
  );
}

export default App;