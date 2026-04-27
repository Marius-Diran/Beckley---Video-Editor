import { useState } from "react";
import Button from "../components/Buttons";
import emailjs from "@emailjs/browser";
import { Plus, CheckCircle, AlertCircle, SendIcon } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    type: null,
    message: "",
  });

  const submitHandle = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setSubmitStatus({ type: null, message: "" });
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error(
          "EmailJS configuration is missing. Please check your environment variables.",
        );
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        publicKey,
      );

      setSubmitStatus({
        type: "success",
        message: "Message sent successfully! I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS Error: ", err);
      setSubmitStatus({
        type: "error",
        message:
          "Failed to send message. Please try again later or contact me directly via email.",
      });
    } finally {
      setIsLoading(false);
    }
  };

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
            <form
              className="flex flex-col gap-4 space-y-4"
              onSubmit={submitHandle}
            >
              <div>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  placeholder="Name"
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="bg-[#171717] p-2.5 w-full rounded-md focus:outline-none"
                />
              </div>
              <div>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  placeholder="Email"
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="bg-[#171717] p-2.5 w-full rounded-md focus:outline-none"
                />
              </div>
              <div>
                <textarea
                  id="message"
                  placeholder="Message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  rows={6}
                  className="bg-[#171717] p-2.5 w-full rounded-md focus:outline-none resize-none"
                />
              </div>

              <Button className="-mt-4" type="submit">
                {isLoading ? (
                  <>Sending...</>
                ) : (
                  <>
                    Send Message
                    <SendIcon className="w-5 h-5" />
                  </>
                )}
              </Button>

              {submitStatus.type && (
                <div
                  className={`flex items-center gap-3
                    p-4 rounded-xl mt-4 ${
                      submitStatus.type === "success"
                        ? "bg-green-500/10 border border-green-500/20 text-green-400"
                        : "bg-red-500/10 border border-red-500/20 text-red-400"
                    }`}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle className="w-5 h-5 shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 shrink-0" />
                  )}
                  <p className="text-sm">{submitStatus.message}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
