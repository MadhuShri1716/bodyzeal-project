import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TrainerInvite() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="relative bg-black py-32 px-6 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[#e9b21a]/10 blur-[140px]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-[#e9b21a]/10 blur-[140px]" />

        <div className="relative max-w-6xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold"
          >
            Become a{" "}
            <span className="text-[#e9b21a]">Bodyzeal Trainer</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 text-gray-400 max-w-3xl mx-auto leading-relaxed"
          >
            We are looking for elite fitness professionals who don’t just train —
            but lead, inspire and transform lives through discipline,
            professionalism and results.
          </motion.p>

          <motion.div className="mt-12 grid sm:grid-cols-3 gap-6 text-left">
            {[
              {
                title: "Premium Clientele",
                desc: "Work with serious, result-driven members who respect your expertise.",
              },
              {
                title: "Brand-Backed Growth",
                desc: "Build long-term credibility with a trusted and expanding fitness brand.",
              },
              {
                title: "Respect & Stability",
                desc: "Enjoy professional respect, structured systems and performance rewards.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#171717] border border-white/10 rounded-2xl p-6 shadow-lg"
              >
                <h4 className="text-lg font-semibold text-[#e9b21a]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm text-gray-400">{item.desc}</p>
              </div>
            ))}
          </motion.div>

          <div className="mt-14">
            <button
              onClick={() => setOpen(true)}
              className="px-10 py-4 rounded-full bg-[#e9b21a] text-black font-semibold text-lg hover:bg-[#d4a318] transition"
            >
              Apply as Trainer
            </button>

            <p className="mt-4 text-xs text-gray-500">
              Applications are reviewed personally by our leadership team.
            </p>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {open && <ApplyModal onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

/* ================= MODAL ================= */

function ApplyModal({ onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    specialization: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  /* ✅ Prevent background scroll */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    else if (/\d/.test(form.name))
      newErrors.name = "Name should not contain numbers";

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email) newErrors.email = "Email is required";
    else if (!emailPattern.test(form.email))
      newErrors.email = "Enter a valid email address";

    const phonePattern = /^\d{10}$/;
    if (!form.phone) newErrors.phone = "Phone number is required";
    else if (!phonePattern.test(form.phone))
      newErrors.phone = "Phone number must be exactly 10 digits";

    if (!form.experience) newErrors.experience = "Experience is required";
    else if (!/^\d+$/.test(form.experience))
      newErrors.experience = "Experience must be a number";

    if (!form.specialization.trim())
      newErrors.specialization = "Specialization is required";

    if (!form.message.trim()) newErrors.message = "Message is required";
    else if (form.message.length < 20)
      newErrors.message = "Message must be at least 20 characters";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setStatus(Object.values(newErrors)[0]);
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("Submitting...");

    try {
      const res = await fetch("http://localhost:5001/api/trainers/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("Application submitted successfully!");
        setTimeout(() => onClose(), 1500);
      } else {
        setStatus("Something went wrong.");
      }
    } catch {
      setStatus("Server error.");
    }
  };

  return (
    <motion.div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-center px-4">
      
      {/* ✅ SCROLL ONLY INSIDE CONTAINER */}
      <div className="w-full max-w-xl mt-10 mb-10 max-h-[90vh] overflow-y-auto scroll-smooth">
        
        <motion.form
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onSubmit={handleSubmit}
          className="relative bg-[#171717] border border-white/10 rounded-3xl p-6 shadow-xl"
        >
          {/* ✅ ALWAYS VISIBLE CLOSE */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white"
          >
            ✕
          </button>

          <h3 className="text-xl font-semibold mb-4">
            Trainer Application
          </h3>

          <div className="space-y-3">
            {[
              ["name", "Full Name"],
              ["email", "Email Address"],
              ["phone", "Phone Number"],
              ["experience", "Experience"],
              ["specialization", "Specialization"],
            ].map(([name, placeholder]) => (
              <div key={name}>
                <input
                  name={name}
                  placeholder={placeholder}
                  value={form[name]}
                  onChange={handleChange}
                  className="w-full bg-[#0f0f0f] border border-white/15 rounded-lg px-3 py-2 focus:border-[#e9b21a] outline-none text-sm"
                />
                {errors[name] && (
                  <p className="text-red-400 text-[11px] mt-1">
                    {errors[name]}
                  </p>
                )}
              </div>
            ))}

            <textarea
              name="message"
              rows="3"
              placeholder="Tell us about your certifications & mindset"
              value={form.message}
              onChange={handleChange}
              className="w-full bg-[#0f0f0f] border border-white/15 rounded-lg px-3 py-2 focus:border-[#e9b21a] outline-none text-sm resize-none"
            />
            {errors.message && (
              <p className="text-red-400 text-[11px]">
                {errors.message}
              </p>
            )}
          </div>

          <button className="mt-5 w-full py-3 rounded-full bg-[#e9b21a] text-black font-semibold">
            Submit Application
          </button>

          {/* ✅ CLEAN TEXT STATUS (NO BOX) */}
          {status && (
            <p className="mt-3 text-center text-sm text-gray-300">
              {status}
            </p>
          )}
        </motion.form>
      </div>
    </motion.div>
  );
}