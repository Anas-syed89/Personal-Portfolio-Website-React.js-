import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Btn from "../components/features/Btn";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

const contactInfo = [
  {
    id: 1,
    icon: <Mail size={20} />,
    label: "Email",
    value: "syedanas4507@gmail.com",
    href: "mailto:syedanas4507@gmail.com",
  },
  {
    id: 2,
    icon: <Phone size={20} />,
    label: "Phone",
    value: "+92 336 2551150",
    href: "tel:+923362551150",
  },
  {
    id: 3,
    icon: <MapPin size={20} />,
    label: "Location",
    value: "Shah Faisal Colony, Karachi, Pakistan",
  },
  {
    id: 4,
    icon: <Clock size={20} />,
    label: "Availability",
    value: "Open to internships",
  },
];

const card =
  "rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-200/50 min-[400px]:p-5 sm:p-6";

const inputClass =
  "w-full min-w-0 rounded-xl border border-slate-200 bg-slate-100 px-3 py-2.5 text-base text-slate-800 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 min-[400px]:px-4 sm:py-3 [.dark_&]:placeholder:text-slate-400";

const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

const Contact = () => {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  const sendEmail = async (e) => {
    e.preventDefault();
    if (sending) return;

    setSending(true);
    setStatus({ type: "", text: "" });

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      );
      setStatus({ type: "success", text: "Message sent successfully!" });
      formRef.current.reset();
    } catch (error) {
      console.error(error);
      setStatus({
        type: "error",
        text: `Error ${error?.status}: ${error?.text || error?.message}`,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="w-full min-h-[80vh] px-3 py-3 min-[400px]:px-4 sm:px-6 sm:py-5 lg:px-8 lg:py-4">
      <div className="mx-auto w-full max-w-5xl xl:max-w-6xl 2xl:max-w-7xl">
        {/* Heading */}
        <div className="mb-5 text-center sm:mb-8">
          <p
            style={{ animationDelay: "0s" }}
            className="education-animate text-sm font-bold uppercase tracking-widest text-blue-600"
          >
            Get In Touch
          </p>
          <h1
            style={{ animationDelay: "0.5s" }}
            className="education-animate py-2 text-2xl font-bold sm:text-3xl lg:text-4xl"
          >
            Contact Me
          </h1>
          <p
            style={{ animationDelay: "1s" }}
            className="education-animate mx-auto max-w-xl text-sm text-slate-600 sm:text-base"
          >
            Have a project in mind or looking for a developer to join your team?
            Send me a message and I'll reply soon.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-5 lg:gap-6">
          {/* Info cards */}
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-2 lg:grid-cols-1 lg:content-start lg:gap-4">
            {contactInfo.map((item, index) => (
              <div
                key={item.id}
                style={{ animationDelay: `${1.5 + index * 0.3}s` }}
                className="education-animate min-w-0"
              >
                <div
                  className={`${card} flex h-full items-center gap-3 sm:gap-4`}
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-blue-600 sm:size-12">
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 sm:text-sm">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="[overflow-wrap:anywhere] text-sm font-semibold text-slate-800 transition hover:text-blue-600 sm:text-base"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="[overflow-wrap:anywhere] text-sm font-semibold text-slate-800 sm:text-base">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div
            style={{ animationDelay: "2.7s" }}
            className="education-animate min-w-0 lg:col-span-3"
          >
            <form
              ref={formRef}
              onSubmit={sendEmail}
              className={`${card} flex flex-col gap-4 sm:gap-5`}
            >
              <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                Send a Message
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <div className="min-w-0">
                  <label htmlFor="name" className={labelClass}>
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Syed Anas Ali"
                    className={inputClass}
                  />
                </div>
                <div className="min-w-0">
                  <label htmlFor="email" className={labelClass}>
                    Your Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className={labelClass}>
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Internship opportunity"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Write your message here..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              <Btn
                type="submit"
                disabled={sending}
                icon={<Send size={18} />}
                className="w-full sm:w-auto sm:self-start"
              >
                {sending ? "Sending..." : "Send Message"}
              </Btn>

              {status.text && (
                <p
                  role="status"
                  className={`text-sm font-semibold ${
                    status.type === "success"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {status.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
