import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";
import workflowSteps from "../static/featuresData";
import SyntaxHighlighter from "react-syntax-highlighter";

export default function Features() {
  return (
    <section id="features" className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
        <h2 className="bg-linear-to-b from-blue-400 to-cyan-200 bg-clip-text text-transparent font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
          Your Complete Development Workflow
        </h2>
      </div>

      {/* Workflow Steps Grid */}
      <div className="space-y-20 md:space-y-32">
        {workflowSteps.map((step) => (
          <div
            key={step.id}
            className={`flex flex-col md:flex-row gap-12 lg:gap-24 items-center ${
              step.align === "right" ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Description Column */}
            <div className="flex-1 space-y-4 text-left">
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {step.title}
              </h3>
              <p className="text-gray-400 text-base leading-relaxed max-w-xl">
                {step.description}
              </p>
            </div>

            {/* Code Block Column (Darkened & Glassmorphism blend) */}
            <div className="flex-1 w-full bg-[#0B0F19] p-2 sm:p-3 rounded-2xl border border-white/6 shadow-2xl overflow-hidden">
              <div className="bg-[#030712] rounded-xl overflow-hidden border border-white/5">
                
                {/* Window Header Area */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#090D16] border-b border-white/5">
                  <div className="flex space-x-2 items-center">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                    <span className="text-gray-500 text-xs font-mono pl-2 tracking-wide select-none">
                      BirdCode
                    </span>
                  </div>
                </div>

                {/* Code Window Container */}
                <div
                  className="relative overflow-auto no-scrollbar p-4"
                  style={{
                    maxHeight: "260px",
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                  }}
                >
                  <SyntaxHighlighter
                    language="javascript"
                    style={nightOwl}
                    className="no-scrollbar"
                    customStyle={{
                      background: "transparent",
                      padding: 0,
                      margin: 0,
                      fontSize: "0.85rem",
                      lineHeight: "1.5",
                      overflowX: "auto",
                    }}
                  >
                    {step.code}
                  </SyntaxHighlighter>
                </div>

              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}