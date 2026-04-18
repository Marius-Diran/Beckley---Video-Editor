import { CalendarClock } from "lucide-react";
import Button from "../components/Buttons";
import heroImg from "../assets/Hero-img.jpg";

const Hero = () => {
  return (
    <section className="hero relative min-h-screen flex items-center justify-center overflow-hidden z-10">
      {/* Background Pattern */}
      <div className="hero-grid absolute inset-0" />
      <div className="hero-leak absolute inset-0" />

      {/* Hero Content */}
      <div className="relative container mx-auto mt-56 max-sm:mt-40">
        {/* Top Content */}
        <div className="flex flex-col gap-3 text-center w-3xl mx-auto max-sm:w-full max-sm:px-2">
          <h1 className="text-6xl text-text-primary bold leading-tight max-sm:text-4xl">
            Your Story Deserves to Be Seen
          </h1>
          <p className="text-lg text-text-muted leading-relaxed max-sm:text-base">
            Professional editing that elevates your brand and keeps your
            audience engaged. From concept to delivery, I create videos that get
            results.
          </p>

          <Button className="w-80 mx-auto">
            Get a Free Strategy Meeting <CalendarClock size={18} />
          </Button>
        </div>
        {/* Bottom Content */}
        <div className="relative mt-24 mb-20 max-sm:px-2 max-sm:mt-16">
          <div className="w-[70%] mx-auto p-4 image-border max-sm:w-full">
            <img
              src={heroImg}
              alt="Hero Image"
              className="w-full h-auto rounded-lg shadow-lg image-border"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
