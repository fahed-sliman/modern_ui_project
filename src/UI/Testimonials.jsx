const testimonials = [
  {
    name: "John Doe",
    role: "Software Engineer",
    content:
      "BirdCode has revolutionized our development process. The intuitive interface and powerful features have significantly improved our productivity.",
    image: "/logo.png",
    placeHolder: "Jhon Doe",
  },
  {
    name: "Fahed Sliman",
    role: "Product Manager",
    content:
      "As a product manager, I appreciate the seamless integration and the comprehensive reporting tools that BirdCode provides.",
    image: "/logo.png",
    placeHolder: "Jane Smith",
  },
  {
    name: "Jane Smith",
    role: "AI Engineer",
    content: "BirdCode make me life easier and make me coding 10 times faster",
    image: "/logo.png",
    placeHolder: "Jane Smith",
  },
];

export default function Testimonials() {
  return (
    <section
      className=" bg-slate-950 py-12 px-6 sm:px-8 lg:px-12  overflow-hidden text-slate-100"
      id="pricing"
    >
      <div className="flex flex-col   max-w-7xl lg:mx-auto w-full lg:flex-row items-center  space-x-12 ">
        <div className=" mb-8 md:mb-12 lg:w-1/2">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            What Devloper are Saying about us
          </h2>
          <p className="text-slate-400 mt-4 text-base sm:text-lg leading-relaxed">
            read what our users have to say about their experience with BirdCode
            and how it has transformed their development workflow.
          </p>
        </div>
        <div className="lg:w-1/2 md:w-1/2 w-full">
          <div>
            {testimonials.map((testimonial) => {
              return (
                <div className="flex items-center mb-4 hover:-translate-y-1 hover:shadow-lg border-slate-900 border-2  transition-all duration-300 hover:border-gray-100/20  sm:rounded-lg md:rounded-xl">
                  <div
                    key={testimonial.id}
                    className="bg-slate-900/50 rounded-xl  gap-4  flex flex-col backdrop-blur-2xl w-2/5   py-4 md:p-6"
                  >
                    {/* image and name section  */}

                    <img
                      className="w-12 h-12 md:w-16 md:h-16"
                      src={testimonial.image}
                      aria-placeholder={testimonial.placeHolder}
                    />
                    <h2 className="md:text-3xl  text-nowrap sm:text-2xl font-bold bg-linear-to-b from-blue-400 to-sky-400 bg-clip-text text-transparent">
                      {testimonial.name}
                    </h2>
                  </div>

                  <div className="w-3/5 text- wrap ml-2 md:ml-4 ">
                    {/* opinan */}
                    <p className="sm:text-sm md-text-base text-gray-400">
                      {testimonial.content}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
