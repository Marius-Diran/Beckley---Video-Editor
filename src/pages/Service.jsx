import { Clapperboard, Sparkle, LaptopIcon, ShoppingBag } from "lucide-react";

const servicesHighlight = [
  {
    icon: Sparkle,
    title: "VFX",
    price: "$500",
    description:
      "Transform your videos with stunning visual effects that captivate and engage your audience.",
  },
  {
    icon: Clapperboard,
    title: "Shorts & Reels",
    price: "$500",
    description:
      "Transform your videos with stunning visual effects that captivate and engage your audience.",
  },
  {
    icon: LaptopIcon,
    title: "Corporate Video",
    price: "$500",
    description:
      "Transform your videos with stunning visual effects that captivate and engage your audience.",
  },
  {
    icon: ShoppingBag,
    title: "Commercial",
    price: "$500",
    description:
      "Transform your videos with stunning visual effects that captivate and engage your audience.",
  },
];

const Service = () => {
  return (
    <section id="services" className="mt-30 px-4 sm:px-6">
      <div className="container mx-auto space-y-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Our Best Services</h1>
          <p className="text-text-muted mt-4">
            We offer a range of video editing services designed to bring your
            vision to life and captivate your audience.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-14 w-full sm:mx-auto sm:w-fit sm:px-0 px-2">
          {servicesHighlight.map((service, idx) => (
            <div
              key={idx}
              className={`rounded-lg overflow-hidden bg-bg-card p-6 sm:w-72 w-full ${
                idx === 0
                  ? "sm:-rotate-6 sm:origin-bottom-left -rotate-6 mb-3"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-xl">{service.title}</h1>
                <service.icon className="w-6 h-6 text-[#fa3f1e]" />
              </div>
              <h2 className="text-lg font-bold mb-2">{service.price}</h2>
              <p className="text-text-muted">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;
