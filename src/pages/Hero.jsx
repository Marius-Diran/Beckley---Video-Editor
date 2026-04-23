import { CalendarClock } from "lucide-react";
import Button from "../components/Buttons";
import heroImg from "../assets/Hero-img.jpg";

const Hero = () => {
  return (
    <section className="hero relative min-h-screen flex items-center justify-center overflow-hidden z-10 px-4 sm:px-6">
      {/* Background Pattern */}
      <div className="hero-grid absolute inset-0" />
      <div className="hero-leak absolute inset-0" />

      {/* Hero Content */}
      <div className="relative container space-y-4 mx-auto mt-40 sm:mt-56">
        {/* Top Content */}
        <div className="flex flex-col gap-3 text-center w-full max-w-3xl mx-auto px-2 sm:px-0">
          <h1 className="text-4xl sm:text-6xl text-text-primary font-bold leading-tight">
            Your Story Deserves to Be Seen
          </h1>
          <p className="text-base sm:text-lg text-text-muted leading-relaxed">
            Professional editing that elevates your brand and keeps your
            audience engaged. From concept to delivery, I create videos that get
            results.
          </p>

          <Button className="w-full sm:w-80 mx-auto">
            Get a Free Strategy Meeting <CalendarClock size={18} />
          </Button>
        </div>

        {/* Bottom Content */}
        <div className="relative mt-16 sm:mt-24 mb-20 px-2 sm:px-0">
          <div className="w-full sm:w-[70%] mx-auto p-4 image-border">
            <img
              src={heroImg}
              alt="Hero Image"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
