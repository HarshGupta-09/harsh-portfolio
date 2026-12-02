import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Journey from "./components/sections/Journey";
import Stats from "./components/sections/Stats";
import Work from "./components/sections/Work";
import Stack from "./components/sections/Stack";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import CursorGlow from "./components/ui/CursorGlow";

function App() {
  return (
    <>
   
    <CursorGlow/>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Stack />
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