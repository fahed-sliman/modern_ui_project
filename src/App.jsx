import Navbar from "./UI/Navbar";
import Hero from "./UI/Hero";
import Pricing from "./UI/Pricing";
import Testimonials from "./UI/Testimonials";
import Footer from "./UI/Footer";
import Features from "./UI/Features";
function App() {
  return (
    <div className="min-h-screen bg-slate-950  text-white overflow-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
