import { Stars } from "lucide-react";

const testimonialsData = [
  {
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Emily Johnson",
    feedback:
      "Working with Beckley was an absolute pleasure! Her attention to detail and creative vision transformed my raw footage into a cinematic masterpiece. I couldn't be happier with the final result.",
    category: "Short-Film",
  },
  {
    image: "https://randomuser.me/api/portraits/men/33.jpg",
    name: "Michael Brown",
    feedback:
      "Beckley's expertise in video editing is unmatched. She brought my vision to life with her creative approach and technical skills. The final product exceeded my expectations.",
    category: "Shorts & Reels",
  },
  {
    image: "https://randomuser.me/api/portraits/women/55.jpg",
    name: "Sophia Davis",
    feedback:
      "I had a fantastic experience working with Beckley. Her professionalism and dedication to delivering high-quality work were evident throughout the entire process.",
    category: "Short-Film",
  },
  {
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    name: "James Wilson",
    feedback:
      "Beckley is a true artist when it comes to video editing. Her creativity and attention to detail are exceptional. The final product was visually stunning and emotionally impactful.",
    category: "Commercial Video",
  },
  {
    image: "https://randomuser.me/api/portraits/women/66.jpg",
    name: "Olivia Martinez",
    feedback:
      "Working with Beckley was an absolute delight! Her passion for video editing shines through in every project. The final video she created was nothing short of amazing.",
    category: "Corporate Video",
  },
];

const Testimonials = () => {
  const duplicatedTestimonials = [
    ...testimonialsData,
    ...testimonialsData,
    ...testimonialsData,
  ];

  return (
    <section className="mt-30">
      <div className="container mx-auto space-y-4">
        <div className="text-center mb-16 px-4">
          <p className="text-base font-semibold text-[#fa3f1e] mb-2">
            Voice About Me
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Testimonials</h1>
          <p className="text-text-muted text-base sm:text-lg">
            Hear from our satisfied clients who have experienced the impact of
            our video editing services.
          </p>
        </div>

        <div className="relative overflow-hidden">
          {/* Left fade */}
          <div className="absolute top-0 left-0 w-12 sm:w-24 h-full bg-gradient-to-r from-[#110e0f] to-transparent z-10 pointer-events-none" />
          {/* Right fade */}
          <div className="absolute top-0 right-0 w-12 sm:w-24 h-full bg-gradient-to-l from-[#110e0f] to-transparent z-10 pointer-events-none" />

          <div
            className="flex gap-5 sm:gap-8 testimonial-scroll py-2 sm:py-4"
            onMouseEnter={(e) =>
              (e.currentTarget.style.animationPlayState = "paused")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.animationPlayState = "running")
            }
            onTouchStart={(e) =>
              (e.currentTarget.style.animationPlayState = "paused")
            }
            onTouchEnd={(e) =>
              (e.currentTarget.style.animationPlayState = "running")
            }
          >
            {duplicatedTestimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="shrink-0 w-72 sm:w-96 bg-bg-card rounded-xl p-5 sm:p-8 border border-[#fa3f1e]/40"
              >
                <div className="flex items-start justify-between mb-4 sm:mb-6">
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold mb-1">
                      {testimonial.name}
                    </h2>
                    <p className="text-xs sm:text-sm font-semibold text-[#fa3f1e]">
                      {testimonial.category}
                    </p>
                  </div>
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 sm:w-14 h-12 sm:h-14 rounded-full object-cover shrink-0 border-2 border-[#fa3f1e]"
                  />
                </div>
                <div className="flex gap-1 mb-4 sm:mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Stars
                      key={i}
                      size={16}
                      className="fill-[#fa3f1e] text-[#fa3f1e]"
                    />
                  ))}
                </div>
                <p className="text-text-muted text-sm sm:text-base leading-relaxed font-medium">
                  "{testimonial.feedback}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
