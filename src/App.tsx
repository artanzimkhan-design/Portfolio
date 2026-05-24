export default function PortfolioWebsite() {
  const projects = [
    {
      title: "Poster Design",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
      desc: "Creative social media poster design for brands and campaigns.",
    },
    {
      title: "Thumbnail Design",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
      desc: "High CTR YouTube thumbnail and promotional graphics.",
    },
    {
      title: "Photo Editing",
      image:
        "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?q=80&w=1200&auto=format&fit=crop",
      desc: "Professional retouching and cinematic photo manipulation.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="px-6 md:px-16 py-20 border-b border-zinc-800">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-orange-400 uppercase tracking-[6px] mb-4 text-sm">
              Creative Portfolio
            </p>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Hi, I'm <span className="text-orange-400">Tanzim</span>
            </h1>
            <p className="text-zinc-400 mt-6 text-lg leading-relaxed">
              Graphic Designer & AI Content Creator. I create modern posters,
              thumbnails, social media creatives, and cinematic visual designs.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <a
                href="#portfolio"
                className="bg-orange-500 hover:bg-orange-600 transition px-6 py-3 rounded-2xl font-semibold"
              >
                View Portfolio
              </a>

              <a
                href="#contact"
                className="border border-zinc-700 hover:border-orange-400 transition px-6 py-3 rounded-2xl"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop"
              alt="profile"
              className="w-[350px] h-[450px] object-cover rounded-[40px] shadow-2xl border border-zinc-800"
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section className="px-6 md:px-16 py-20">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">About Me</h2>
          <p className="text-zinc-400 text-lg leading-relaxed">
            I am passionate about visual storytelling and creative design. I
            help brands and creators stand out with premium graphics, engaging
            thumbnails, and modern content visuals.
          </p>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="px-6 md:px-16 py-20 bg-zinc-950">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-12 flex-wrap gap-4">
            <h2 className="text-4xl font-bold">My Projects</h2>
            <p className="text-zinc-500">Selected creative works</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-black border border-zinc-800 rounded-3xl overflow-hidden hover:scale-[1.02] transition duration-300"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-64 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-3">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed">
                    {project.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-6 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">Services</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Social Media Design",
              "YouTube Thumbnail",
              "Photo Retouching",
            ].map((service, i) => (
              <div
                key={i}
                className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8"
              >
                <h3 className="text-2xl font-semibold mb-4 text-orange-400">
                  {service}
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  Professional and high-quality creative design service for
                  modern brands and creators.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="px-6 md:px-16 py-20 bg-zinc-950 border-t border-zinc-800"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Work Together</h2>

          <p className="text-zinc-400 text-lg mb-10">
            Interested in working with me? Contact me through social media or
            email.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://facebook.com"
              className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-2xl font-semibold transition"
            >
              Facebook
            </a>

            <a
              href="https://wa.me/8800000000000"
              className="border border-zinc-700 hover:border-orange-400 px-6 py-3 rounded-2xl transition"
            >
              WhatsApp
            </a>

            <a
              href="mailto:yourmail@gmail.com"
              className="border border-zinc-700 hover:border-orange-400 px-6 py-3 rounded-2xl transition"
            >
              Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-zinc-500 border-t border-zinc-900">
        © 2026 Tanzim Portfolio. All rights reserved.
      </footer>
    </div>
  );
}
