import { ChevronDown, Sparkle, X } from "lucide-react";
import { useEffect, useState } from "react";
import { codeExmples , cartDetils} from "../static/editorData";
import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [selectedCode , setSelectedCode] = useState("App.jsx");
  const selectCard = cartDetils[selectedCode];
  const [showCode , setShowCode] = useState(true); 
  const [showCard, setShowCard] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShowCard(true);
  }, [selectedCode]);

  useEffect(() => {
    function handleMouseMove(e) {
      setMousePos({ x: e.clientX, y: e.clientY });
    }
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen bg-slate-950/50 flex justify-center items-center overflow-hidden pt-20 sm:pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59,130,246,0.15), transparent 40%)`,
        }}
      />   

      <div className="absolute -top-12 -left-12 w-72 h-72 md:w-112.5 md:h-112.5 rounded-full border border-blue-500/20 bg-linear-to-br from-blue-600/10 to-transparent blur-xl pointer-events-none mix-blend-screen animate-pulse duration-600" />

      {/* Bottom Right Ambient Orb Glow */}
      <div className="absolute -bottom-20 -right-20 w-80 h-80 md:w-125 md:h-125 rounded-full bg-radial from-blue-500/10 via-indigo-500/5 to-transparent blur-3xl pointer-events-none mix-blend-screen" />

      <div className="max-w-7xl mx-auto relative w-full">
        <div className="max-w-7xl mx-auto flex flex-col lg:grid grid-cols-2 gap-8 lg:gap-12">

          {/* LEFT COLUMN */}
          <div className="flex flex-col justify-center order-1">
            {/* Badge */}
            <div className="inline-flex animate-in slide-in-from-bottom duration-700 items-center gap-2 mb-6 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 w-fit mx-auto lg:mx-0">
              <Sparkle className="w-4 h-4 text-blue-400" />
              <span className="md:text-sm  text-xs text-blue-300 whitespace-nowrap">Introducing BirdCode AI</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-center lg:text-left leading-tight mb-4 animate-in slide-in-from-bottom duration-700 delay-200">
              Code smarter <br />
              <span className="bg-linear-to-b from-blue-400 to-cyan-200 bg-clip-text text-transparent" >with AI</span>
            </h1>

            {/* Subtitle */}
            <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg mb-8 max-w-md mx-auto lg:mx-0  leading-relaxed animate-in slide-in-from-bottom duration-700 delay-200 ">
              BirdCode AI helps you write, debug, and ship faster — right in your editor.
            </p>

            {/* CTA buttons */}
            <div className="flex gap-3 justify-center mb-2 lg:justify-start animate-in slide-in-from-bottom duration-700 delay-300">
              <button className="px-6 py-3 bg-blue-600 hover:bg-blue-500 cursor-pointer text-white rounded-xl text-sm font-semibold transition-all">
                Get started free
              </button>
              <button className="px-6 py-3 bg-white/5 hover:bg-white/10 border cursor-pointer border-white/10 text-gray-300 rounded-xl text-sm font-semibold transition-all">
                See demo
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="relative order-2 w-full flex flex-col justify-center animate-in slide-in-from-bottom duration-700 ">
            {/* Code Editor Container */}
            <div className="relative shadow-2xl p-3 sm:p-4 rounded-2xl border border-white/10 bg-white/5 w-full overflow-hidden"> 
              <div className="bg-linear-to-br from-gray-900/20 to-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden border border-white/10 transition-all duration-300">
                
                {/* Window Header Area */}
                <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 bg-white/5 backdrop-blur-sm border-b border-white/10">
                  <div className="flex space-x-2 items-center justify-center">
                    <div className="w-2 h-2 sm:h-3 sm:w-3 rounded-full cursor-pointer bg-red-500"></div>
                    <div className="w-2 h-2 sm:h-3 sm:w-3 rounded-full cursor-pointer bg-yellow-500"></div>
                    <div className="w-2 h-2 sm:h-3 sm:w-3 rounded-full cursor-pointer bg-green-500"></div>
                    <span className="text-gray-300 text-sm md:text-base font-medium pl-1">BirdCode</span>
                  </div>

                  {/* Toggle Button */}
                  <ChevronDown
                    onClick={() => setShowCode((prev) => !prev)}
                    className={`w-4 h-4 text-gray-300 hover:text-white cursor-pointer transition-transform duration-300 ${
                      showCode ? "rotatee-0" : "rotate-180"
                    }`}
                  />
                </div>

                {/* Collapsible Content Section */}
                <div 
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    showCode 
                      ? "max-h-112.5 opacity-100 pt-3 pl-3 pb-3" 
                      : "max-h-0 opacity-0 pointer-events-none"
                  }`}
                >
                  {/* Tabs Row */}
                  <div className="flex space-x-2 mb-3 sm:mb-4 overflow-x-auto pr-3 no-scrollbar">
                    {["App.jsx", "Hero.jsx", "Navbar.jsx"].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setSelectedCode(tab)}
                        className={`text-gray-300 px-3 py-1.5 sm:py-2 border backdrop-blur-sm transition-all duration-200 cursor-pointer rounded-xl text-xs sm:text-sm whitespace-nowrap ${
                          selectedCode === tab ? "bg-blue-500/20 border-blue-500/50 text-white" : "bg-white/5 border-transparent"
                        }`}
                      >
                        {tab === "Navbar.jsx" ? "Navbar.jsx" : tab}
                      </button>
                    ))}
                  </div>

                  {/* Code View Window Wrapper */}
                  <div
                    className="relative overflow-auto grow no-scrollbar pr-3"
                    style={{ maxHeight: "260px", scrollbarWidth: "none", msOverflowStyle: "none" }}
                  >
                    {/* Added className and explicitly hidden overflow styles below */}
                    <SyntaxHighlighter 
                      language="javascript" 
                      style={nightOwl} 
                      className="no-scrollbar"
                      customStyle={{ 
                        background: 'transparent', 
                        padding: 0, 
                        margin: 0, 
                        fontSize: '0.85rem',
                        overflowX: 'auto',
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none'
                      }}
                    >
                      {codeExmples[selectedCode]}
                    </SyntaxHighlighter>
                  </div>
                </div>

              </div> 
            </div>

            {/* Explanatory Floating Card Section - Hidden completely on mobile (`hidden md:block`) */}
            {selectCard && (
              <div 
                className={`
                  hidden md:block
                  ${selectCard.bgColor} 
                  rounded-lg border border-white/20 shadow-2xl backdrop-blur-lg px-4 py-4 
                  md:absolute w-64 -bottom-6 -right-6 z-10
                  transition-all duration-300 ease-in-out
                  ${showCode && showCard 
                    ? "opacity-100 translate-y-0 scale-100 pointer-events-auto visible" 
                    : "opacity-0 translate-y-4 scale-95 pointer-events-none invisible"
                  }
                `}
              >
                <div className="flex items-center justify-between mb-1">
                  <div 
                    className="flex items-center space-x-1 cursor-pointer group"
                    onClick={() => setShowCard(false)}
                    title="Dismiss card"
                  >
                    <p className={`${selectCard.iconColor} text-left transition-transform group-hover:scale-110`}>
                      {selectCard.icon}
                    </p>
                    <h3 className={`font-bold ${selectCard.titleColor}`}>
                      {selectCard.title}
                    </h3>
                  </div>

                  {/* Explicit Exit Action Button */}
                  <button 
                    onClick={() => setShowCard(false)} 
                    className="text-white/40 hover:text-white/80 transition-colors p-0.5"
                  >
                    <X className="w-3.5 h-3.5 cursor-pointer" />
                  </button>
                </div>
                <p className={`${selectCard.contentColor} text-sm leading-relaxed`}>
                  {selectCard.content}
                </p>
              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}