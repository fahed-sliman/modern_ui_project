export const  codeExmples = {
    "App.jsx": `import Navbar from "./components/Navbar";
    import Hero from "./components/Hero";
    import Pricing from "./components/Pricing";
    import Testimonials from "./components/Testimonials";
    import Footer from "./components/Footer";
    import  Features  from "./components/Features";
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
    
    export default App
    `,
    "Hero.jsx": `import Navbar from "./components/Navbar";
    import Hero from "./components/Hero";
    import Pricing from "./components/Pricing";
    import Testimonials from "./components/Testimonials";
    import Footer from "./components/Footer";
    import  Features  from "./components/Features";
    function App() {
      
        return (
        <div className="min-h-screen bg-slate-950  text-white overflow-hidden">
            <Hero />
    
        </div>
        );
    
    }
    
    export default App
    `,
    "Navbar.jsx": `import Navbar from "./components/Navbar";
    import Hero from "./components/Hero";
    import Pricing from "./components/Pricing";
    import Testimonials from "./components/Testimonials";
    import Footer from "./components/Footer";
    import  Features  from "./components/Features";
    function App() {
      
        return (
        <div className="min-h-screen bg-slate-950  text-white overflow-hidden">
            <Navbar />            
        </div>
        );
    
    }
    
    export default App
    `
}


export const cartDetils = {
  "App.jsx": {
    title: "Smart Completion",
    titleColor: "text-gray-300",
    icon: "AI",
    iconColor: "text-blue-200",       // ✅ fixed
    content: "AI-powered code suggestions in real time",
    contentColor: "text-gray-300",
    bgColor: "bg-blue-500/20",
  },
  "Hero.jsx": {
    title: "Auto Automation",
    titleColor: "text-gray-300",
    icon: "⚡",
    iconColor: "text-yellow-300",     // ✅ fixed
    content: "Dynamic typing effect generated automatically",
    contentColor: "text-gray-300",
    bgColor: "bg-purple-500/20",
  },
  "Navbar.jsx": {
    title: "Smart Search",
    titleColor: "text-gray-300",
    icon: "🔍",
    iconColor: "text-gray-200",       // ✅ fixed
    content: "Intelligent code search across your project",
    contentColor: "text-gray-300",
    bgColor: "bg-green-500/20",
  },
};