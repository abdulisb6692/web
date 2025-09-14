import "./App.css";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Services from "./components/Services";
import Work from "./components/Work";
import "./styles/global.scss";
 
function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Hero/>
        <About/>
        <Services/>
        <Work/>
        <Contact/>
        <Footer/>
      </main>
    </div>
  );
}

export default App;
