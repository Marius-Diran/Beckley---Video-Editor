import Button from "../components/Buttons";

const Approach = () => {
  return (
    <section className="mt-30">
      <div className="container mx-auto space-y-4">
        {/* Approach Content */}
        <div className="flex items-center justify-between px-40 max-sm:flex-col max-sm:gap-6 max-sm:px-2">
          <h1 className="text-2xl font-bold text-center">Our Approach</h1>
          <Button size="sm">Get In Touch</Button>
        </div>

        {/* Approach Cards */}
        <div className="flex items-center justify-between px-40 gap-10 mt-20 max-sm:flex-col max-sm:gap-0.5 max-sm:px-2">
          {/* Card 1 */}
          <div className="bg-bg-card rounded-lg p-6 mb-6">
            <div className="flex items-center gap-2">
              <span className="bg-[#fa3f1e] w-3 h-3 rounded-full" />
              <span className="bg-gray-400 w-3 h-3 rounded-full" />
              <span className="bg-gray-400 w-3 h-3 rounded-full" />
            </div>
            <h1 className="text-lg font-semibold mt-10">
              <span className="bg-[#fa3f1e] w-3 h-3 rounded-full mr-2 inline-block" />
              Understanding the Story
            </h1>
            <p className="text-text-muted mt-4">
              We begin by immersing ourselves in the narrative, understanding
              the characters, setting, and underlying themes that will drive the
              visual storytelling.
            </p>
          </div>
          {/* Card 2 */}
          <div className="bg-bg-card rounded-lg p-6 mb-6">
            <div className="flex items-center gap-2">
              <span className="bg-[#fa3f1e] w-3 h-3 rounded-full" />
              <span className="bg-[#fa3f1e] w-3 h-3 rounded-full" />
              <span className="bg-gray-400 w-3 h-3 rounded-full" />
            </div>
            <h1 className="text-lg font-semibold mt-10">
              <span className="bg-[#fa3f1e] w-3 h-3 rounded-full mr-2 inline-block" />
              Understanding the Story
            </h1>
            <p className="text-text-muted mt-4">
              We begin by immersing ourselves in the narrative, understanding
              the characters, setting, and underlying themes that will drive the
              visual storytelling.
            </p>
          </div>
          {/* Card 3 */}
          <div className="bg-bg-card rounded-lg p-6 mb-6">
            <div className="flex items-center gap-2">
              <span className="bg-[#fa3f1e] w-3 h-3 rounded-full" />
              <span className="bg-[#fa3f1e] w-3 h-3 rounded-full" />
              <span className="bg-[#fa3f1e] w-3 h-3 rounded-full" />
            </div>
            <h1 className="text-lg font-semibold mt-10">
              <span className="bg-[#fa3f1e] w-3 h-3 rounded-full mr-2 inline-block" />
              Understanding the Story
            </h1>
            <p className="text-text-muted mt-4">
              We begin by immersing ourselves in the narrative, understanding
              the characters, setting, and underlying themes that will drive the
              visual storytelling.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Approach;
