"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PublicThemeReset from "@/components/PublicThemeReset";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const topics = [
  "General Enquiry",
  "Technical Support",
  "Course Question",
  "Job Board",
  "Partnership or Sponsorship",
  "Report an Issue",
  "Other",
];

const faqs = [
  {
    q: "Is FuturePath really free?",
    a: "Yes — always. Every course, certificate and resource on FuturePath is free. We will never charge learners.",
  },
  {
    q: "Are the certificates recognised by employers?",
    a: "Our certificates are verifiable digital credentials. We work with employers and organisations across South Africa to ensure our qualifications are respected.",
  },
  {
    q: "How do I apply for a job or learnership?",
    a: "Once you have completed a course and earned your certificate, head to our Job Board to browse curated listings, learnerships, and bursaries relevant to your skills and location.",
  },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!name || !email || !topic || !message) {
      setError("Please fill in all fields.");
      return;
    }
    if (message.length < 10) {
      setError("Please write a bit more detail in your message.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message }),
      });
      if (!res.ok) throw new Error("Failed");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or email us directly at brelinxtech@gmail.com");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F4F1]" style={{ fontFamily: "'Golos Text', system-ui, sans-serif" }}>
      <PublicThemeReset />
      <Navbar />

      <main className="flex-1">

        {/* ===== Page header ===== */}
        <section className="pt-32 pb-12 px-4 bg-white">
          <div className="max-w-5xl mx-auto">
            <motion.div initial="hidden" animate="visible" variants={containerVariants}>
              <motion.div variants={itemVariants} className="mb-6">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-sm text-[#66706B] hover:text-[#00A651] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Home
                </Link>
              </motion.div>
              <motion.p
                variants={itemVariants}
                className="text-xs font-semibold uppercase tracking-widest text-[#66706B] mb-4"
              >
                Contact
              </motion.p>
              <motion.h1
                variants={itemVariants}
                className="font-semibold text-[#101412] mb-5"
                style={{
                  fontFamily: "'SUSE', system-ui, sans-serif",
                  fontSize: "clamp(2.2rem, 1.4rem + 3vw, 4rem)",
                }}
              >
                Let&apos;s build your future together
              </motion.h1>
              <motion.p variants={itemVariants} className="text-[#3A423E] text-lg leading-relaxed max-w-2xl">
                We&apos;re here to help. Whether you have a question about a course, need technical support, or want to partner with us — reach out and we&apos;ll get back to you within 1–2 business days.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* ===== Two-column layout ===== */}
        <section className="py-16 px-4 bg-white border-t border-gray-100">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">

            {/* Left — form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-2xl border border-gray-100 p-10 flex flex-col items-center justify-center text-center min-h-[400px]"
                >
                  <CheckCircle2 className="w-12 h-12 text-[#00A651] mb-4" />
                  <h2 className="text-2xl font-semibold text-[#101412] mb-2" style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}>
                    Message Sent
                  </h2>
                  <p className="text-[#3A423E] leading-relaxed max-w-sm">
                    Thank you for reaching out, {name}. We&apos;ve received your message and will get back to you at {email} within 1–2 business days.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setName(""); setEmail(""); setTopic(""); setMessage(""); }}
                    className="mt-6 border border-[#101412]/20 text-[#101412] rounded-full px-6 py-2.5 text-sm font-semibold hover:bg-[#101412]/5 transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="bg-white rounded-2xl border border-gray-100 p-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-medium text-[#101412] mb-2">Full Name</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full border border-gray-200 bg-[#F3F4F1] rounded-full px-4 py-3 text-sm text-[#101412] placeholder:text-[#66706B] focus:outline-none focus:ring-2 focus:ring-[#00A651]/30 focus:border-[#00A651] transition"
                        autoComplete="name"
                      />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-medium text-[#101412] mb-2">Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full border border-gray-200 bg-[#F3F4F1] rounded-full px-4 py-3 text-sm text-[#101412] placeholder:text-[#66706B] focus:outline-none focus:ring-2 focus:ring-[#00A651]/30 focus:border-[#00A651] transition"
                        autoComplete="email"
                      />
                    </motion.div>
                  </div>

                  <motion.div variants={itemVariants}>
                    <label className="block text-sm font-medium text-[#101412] mb-2">Topic</label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full border border-gray-200 bg-[#F3F4F1] rounded-full px-4 py-3 text-sm text-[#101412] appearance-none focus:outline-none focus:ring-2 focus:ring-[#00A651]/30 focus:border-[#00A651] transition"
                    >
                      <option value="">Select a topic</option>
                      {topics.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <label className="block text-sm font-medium text-[#101412] mb-2">Message</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us how we can help..."
                      rows={6}
                      className="w-full border border-gray-200 bg-[#F3F4F1] rounded-2xl px-4 py-3 text-sm text-[#101412] placeholder:text-[#66706B] resize-none focus:outline-none focus:ring-2 focus:ring-[#00A651]/30 focus:border-[#00A651] transition"
                    />
                    <p className="text-xs text-[#66706B] mt-1 text-right">{message.length} characters</p>
                  </motion.div>

                  {error && <p className="text-red-500 text-sm" role="alert">{error}</p>}

                  <motion.button
                    variants={itemVariants}
                    type="submit"
                    disabled={loading}
                    className="bg-[#101412] text-white rounded-full px-8 py-3 w-full text-sm font-semibold flex items-center justify-center gap-2 hover:bg-black transition-colors disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                          <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </motion.button>

                  <p className="text-xs text-[#66706B] text-center">
                    By submitting you agree to our{" "}
                    <Link href="/privacy" className="text-[#00A651] hover:underline">Privacy Policy</Link>.
                  </p>
                </form>
              )}
            </motion.div>

            {/* Right aside */}
            <motion.aside
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={itemVariants}
            >
              <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden">
                <Image
                  src="/contact-aside.jpg"
                  alt="FuturePath contact"
                  fill
                  className="object-cover"
                  loading="lazy"
                />
              </div>

              <div className="bg-[#F3F4F1] rounded-2xl p-6 mt-4 space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#00A651] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#66706B] mb-0.5">Email</p>
                    <p className="text-sm text-[#101412]">brelinxtech@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#00A651] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#66706B] mb-0.5">Phone</p>
                    <p className="text-sm text-[#101412]">+27 63 572 2080</p>
                    <p className="text-xs text-[#66706B] mt-0.5">Mon–Fri, 08:00–17:00</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#00A651] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#66706B] mb-0.5">Response time</p>
                    <p className="text-sm text-[#101412]">1–2 business days</p>
                  </div>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#66706B] mb-1">GBV Helpline</p>
                  <p className="text-sm font-semibold text-[#00A651]">0800 428 428</p>
                  <p className="text-xs text-[#66706B]">24/7, free of charge</p>
                </div>
              </div>
            </motion.aside>
          </div>
        </section>

        {/* ===== FAQ accordion ===== */}
        <section className="py-20 px-4 bg-[#F3F4F1]">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
            >
              <motion.p variants={itemVariants} className="text-xs font-semibold uppercase tracking-widest text-[#66706B] mb-4">
                Before you ask
              </motion.p>
              <motion.h2
                variants={itemVariants}
                className="text-4xl font-semibold text-[#101412] mb-12"
                style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}
              >
                Common questions
              </motion.h2>

              <motion.div variants={itemVariants} className="space-y-0">
                {faqs.map((faq, i) => (
                  <div key={i} className="border-b border-gray-200">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between py-5 text-left gap-4"
                      aria-expanded={openFaq === i}
                    >
                      <span className="text-base font-semibold text-[#101412]" style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}>
                        {faq.q}
                      </span>
                      <span className="text-2xl text-[#66706B] flex-shrink-0 font-light leading-none" aria-hidden="true">
                        {openFaq === i ? "−" : "+"}
                      </span>
                    </button>
                    {openFaq === i && (
                      <div className="pb-5 pr-8">
                        <p className="text-[#3A423E] leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
