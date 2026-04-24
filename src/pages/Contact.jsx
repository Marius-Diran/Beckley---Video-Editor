import { Plus } from "lucide-react";
import Button from "../components/Buttons";

const Contact = () => {
  return (
    <section id="contact" className="mt-30 px-4 sm:px-6">
      <div className="container mx-auto space-y-4">
        <div className="text-center mb-16">
          <h1 className="text-3xl font-bold">Contact Us</h1>
        </div>

        <div className="flex flex-col sm:flex-row gap-8 w-full sm:w-[85vw] sm:mx-auto">
          <div className="sm:p-6 w-full sm:w-1/2">
            <h1>Let's collaborate on your next video project!</h1>
            <p>
              Enter your details below and we'll get back to you as soon as
              possible.
            </p>

            <div className="flex flex-row items-center gap-3 mt-5">
              <Plus size={15} className="text-[#fa3f1e]" />
              <p className="text-text-muted">24/7 Full Time Support</p>
            </div>

            <div className="flex flex-row items-center gap-3 mt-2">
              <Plus size={15} className="text-[#fa3f1e]" />
              <p className="text-text-muted">Available Worldwide</p>
            </div>
          </div>

          <div className="sm:p-6 w-full sm:w-1/2">
            <form className="flex flex-col gap-4 space-y-4">
              <div>
                <input
                  id="name"
                  type="text"
                  placeholder="Name"
                  className="bg-[#171717] p-2.5 w-full rounded-md focus:outline-none"
                />
              </div>
              <div>
                <input
                  id="email"
                  type="email"
                  placeholder="Email"
                  className="bg-[#171717] p-2.5 w-full rounded-md focus:outline-none"
                />
              </div>
              <div>
                <textarea
                  id="message"
                  placeholder="Message"
                  rows={6}
                  className="bg-[#171717] p-2.5 w-full rounded-md focus:outline-none resize-none"
                />
              </div>

              <Button className="-mt-4">Contact Me</Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
