import aboutImg from "../assets/About-img.png";

const About = () => {
  return (
    <section id="about" className="mt-30 px-4 sm:px-6">
      <div className="container mx-auto space-y-4">
        {/* About Content */}
        <div className="flex items-center gap-10 sm:gap-20 flex-col-reverse sm:flex-row">
          {/* About Image */}
          <div className="w-full sm:w-1/4 rounded-3xl sm:ml-20">
            <img
              src={aboutImg}
              alt="About Image"
              className="w-full rounded-3xl"
            />
          </div>

          {/* About Writeup */}
          <div className="w-full sm:max-w-4xl flex flex-col gap-5">
            <h1 className="text-3xl sm:text-4xl font-bold leading-snug">
              We turn raw moments into compelling visual stories that captivate
              and connect.
            </h1>
            <p className="text-text-muted w-full sm:w-[45vw]">
              With years of hands-on experience in video editing and digital
              storytelling, we've worked with creators, brands, and businesses
              to bring ideas to life through powerful visuals. Every frame we
              craft is intentional, blending technical precision with creative
              vision to deliver results that don't just look good, but feel
              right. From short-form content to full-scale productions, our
              process is built on understanding your story and translating it
              into something unforgettable. We don't just edit videos, we shape
              experiences that resonate, engage, and leave a lasting impression.
              No matter the project, the goal remains the same: clarity,
              emotion, and impact in every second.
            </p>
          </div>
        </div>

        {/* Achievements */}
        <div className="flex flex-col sm:flex-row items-center justify-evenly mt-20 gap-10 text-center">
          <div>
            <h1 className="text-3xl font-bold">500+</h1>
            <p className="text-text-muted">Projects Delivered</p>
          </div>
          <div>
            <h1 className="text-3xl font-bold">50+</h1>
            <p className="text-text-muted">Global Clients</p>
          </div>
          <div>
            <h1 className="text-3xl font-bold">15</h1>
            <p className="text-text-muted">Industry Awards</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
