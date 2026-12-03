
import { useState } from "react";
import { MapPin, MessageSquare, Send } from "lucide-react";
import toast from "react-hot-toast";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    try {
      const enquiries = JSON.parse(
        localStorage.getItem("veltrivo-enquiries") || "[]"
      );

      enquiries.push({
        ...form,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString()
      });

      localStorage.setItem(
        "veltrivo-enquiries",
        JSON.stringify(enquiries)
      );

      toast.success("Demo enquiry saved on this device!");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    } catch {
      toast.error("Unable to save your enquiry.");
    }
  }

  const inputClass =
    "w-full bg-obsidian border border-white/10 p-4 outline-none focus:border-gold";

  return (
    <main className="max-w-7xl mx-auto px-6 py-20">

      <div className="grid lg:grid-cols-2 gap-12">

        <div>
          <p className="text-gold tracking-[0.3em] text-xs">
            GET IN TOUCH
          </p>

          <h1 className="font-display text-5xl md:text-6xl mt-5">
            Let's Plan Your Journey.
          </h1>

          <p className="text-gray-400 mt-6 leading-relaxed">
            Whether you are planning a business trip,
            a special celebration or a weekend escape,
            explore how Veltrivo can enhance your experience.
          </p>

          <div className="mt-10 space-y-6">

            <div className="flex items-center gap-4">
              <MapPin className="text-gold" />
              <span>Hyderabad, India</span>
            </div>

            <div className="flex items-center gap-4">
              <MessageSquare className="text-gold" />
              <span>Rental and corporate enquiries</span>
            </div>

          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-graphite p-8 border border-white/10 space-y-5"
        >
          <h2 className="text-2xl font-bold">Send an Enquiry</h2>

          <input
            name="name"
            placeholder="Full Name"
            aria-label="Full name"
            value={form.name}
            onChange={handleChange}
            className={inputClass}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            aria-label="Email address"
            value={form.email}
            onChange={handleChange}
            className={inputClass}
            required
          />

          <input
            name="subject"
            placeholder="Subject"
            aria-label="Subject"
            value={form.subject}
            onChange={handleChange}
            className={inputClass}
            required
          />

          <textarea
            name="message"
            placeholder="Tell us about your requirements"
            aria-label="Your requirements"
            value={form.message}
            onChange={handleChange}
            rows={5}
            className={inputClass}
            required
          />

          <button
            type="submit"
            className="bg-gold text-black w-full py-4 font-bold flex items-center justify-center gap-3"
          >
            Save Enquiry
            <Send size={18} />
          </button>

          <p className="text-xs text-gray-400">
            Demo form: enquiries are stored locally, not sent to a company.
            Please use sample contact information.
          </p>

        </form>
      </div>
    </main>
  );
}
