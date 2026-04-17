import { useState } from "react";
import axios from "axios";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaArrowRight } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL || ""}/api/contact`,
        form
      );
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-transparent border-b border-white/15 text-white text-sm px-1 py-3 outline-none focus:border-white transition-colors placeholder-white/40";

  return (
    <section className="pt-32 pb-24 px-8 bg-ink text-white">
      <div className="max-w-7xl mx-auto">
        <p className="eyebrow mb-3 animate-fade-in">Contact</p>
        <h2
          className="text-4xl md:text-5xl font-semibold mb-12 animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          Let's Build Something
          <br />
          Great Together.
        </h2>

        <div className="grid md:grid-cols-5 gap-14 mt-16">
          <div
            className="md:col-span-2 space-y-8 animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            {[
              { Icon: FaEnvelope, label: "Email", value: "tejasshivajiugale@gmail.com" },
              { Icon: FaPhoneAlt, label: "Phone", value: "+91 72191 94542" },
              { Icon: FaMapMarkerAlt, label: "Location", value: "India" },
            ].map(({ Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4 group">
                <div className="w-10 h-10 border border-white/20 flex items-center justify-center flex-shrink-0 group-hover:border-white transition-colors">
                  <Icon size={14} className="text-white" />
                </div>
                <div>
                  <p className="eyebrow mb-1">{label}</p>
                  <p className="text-sm text-white">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="md:col-span-3 space-y-7 animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required className={inputClass} />
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Your Email" required className={inputClass} />
            </div>
            <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" required className={inputClass} />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your Message" required rows={5} className={`${inputClass} resize-none`} />

            <button type="submit" disabled={loading} className="btn-filled-light disabled:opacity-50">
              {loading ? "Sending..." : "Send Message"}
              <FaArrowRight size={12} />
            </button>

            {status === "success" && (
              <p className="text-sm text-white font-medium">
                — Message sent. I'll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-400 font-medium">
                — Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
