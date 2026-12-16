"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F3F4F1]" style={{ fontFamily: "'Golos Text', system-ui, sans-serif" }}>
      <Navbar />

      {/* ===== 1. Photo hero ===== */}
      <section className="relative overflow-hidden min-h-[70vh] flex items-end">
        <Image
          src="/about-hero.jpg"
          alt="South African youth"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/55" />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="relative z-10 max-w-5xl mx-auto px-6 py-16 w-full"
        >
          <motion.p
            variants={itemVariants}
            className="text-xs font-semibold uppercase tracking-widest text-white/70 mb-4"
          >
            About FuturePath
          </motion.p>
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl font-semibold text-white leading-tight max-w-3xl"
            style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}
          >
            Built for South African youth, by South Africans
          </motion.h1>
        </motion.div>
      </section>

      {/* ===== 2. Story section ===== */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
          >
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl font-medium text-[#101412] leading-relaxed max-w-3xl mb-10"
            >
              FuturePath was born from one question: why should your postcode determine your potential? We built a free platform that gives every young South African — from Limpopo to the Cape — access to the same quality skills and opportunities.
            </motion.p>
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <p className="text-[#3A423E] leading-relaxed">
                We plan every course for real outcomes before we publish it. If a module isn&apos;t aligned with what employers actually need, it doesn&apos;t make the platform. Quality without compromise is not a tagline — it is a constraint we work within every day.
              </p>
              <p className="text-[#3A423E] leading-relaxed">
                A platform for South African youth has to reflect South African realities. That is why our content covers financial literacy, GBV awareness, digital safety, and agriculture alongside tech and entrepreneurship — because opportunity looks different depending on where you are.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== 3. Figures section ===== */}
      <section className="py-24 px-4 bg-[#F3F4F1]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Left photo */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={itemVariants}
            className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl"
          >
            <Image
              src="/about-split.jpg"
              alt="FuturePath learner"
              fill
              className="object-cover"
              loading="lazy"
            />
          </motion.div>

          {/* Right stats grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="pt-6"
          >
            <motion.p variants={itemVariants} className="text-xs font-semibold uppercase tracking-widest text-[#66706B] mb-6">
              FuturePath in numbers
            </motion.p>
            <motion.dl variants={itemVariants} className="grid grid-cols-2 gap-6">
              {[
                { label: "Founded", value: "2025" },
                { label: "Learners served", value: "10k+" },
                { label: "Free courses", value: "8" },
                { label: "Provinces reached", value: "9" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-2xl p-6">
                  <dt className="text-xs font-semibold uppercase tracking-widest text-[#66706B] mb-2">
                    {stat.label}
                  </dt>
                  <dd
                    className="text-4xl font-semibold text-[#00A651]"
                    style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}
                  >
                    {stat.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>
        </div>
      </section>

      {/* ===== 4. Values section ===== */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
          >
            <motion.p variants={itemVariants} className="text-xs font-semibold uppercase tracking-widest text-[#66706B] mb-4">
              How we work
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-semibold text-[#101412] mb-16"
              style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}
            >
              Three things we never compromise on
            </motion.h2>

            <motion.ol variants={itemVariants} className="space-y-10">
              {[
                {
                  num: "01",
                  title: "Free, always",
                  desc: "The platform will never charge learners. Free education is a right, not a privilege.",
                },
                {
                  num: "02",
                  title: "SA-first content",
                  desc: "Every course, job and bursary is relevant to South Africa and its people.",
                },
                {
                  num: "03",
                  title: "Real outcomes",
                  desc: "Certificates are verifiable, jobs are real, skills are employable.",
                },
              ].map((item) => (
                <li key={item.num} className="grid grid-cols-[auto_1fr] gap-8 items-start border-b border-gray-100 pb-10">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#66706B] mt-1">
                    {item.num}
                  </span>
                  <div>
                    <h3
                      className="text-2xl font-semibold text-[#101412] mb-3"
                      style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-[#3A423E] leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </motion.ol>
          </motion.div>
        </div>
      </section>

      {/* ===== 5. Team section ===== */}
      <section className="py-24 px-4 bg-[#F3F4F1]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
          >
            <motion.p variants={itemVariants} className="text-xs font-semibold uppercase tracking-widest text-[#66706B] mb-4">
              The people
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-semibold text-[#101412] mb-12"
              style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}
            >
              The people behind FuturePath
            </motion.h2>

            <motion.div variants={itemVariants} className="bg-white rounded-2xl p-8 max-w-lg">
              <div className="flex items-start gap-6">
                <div className="relative w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src="/about-team.jpg"
                    alt="Uwami Mgxekwa"
                    fill
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h3
                    className="text-xl font-semibold text-[#101412] mb-1"
                    style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}
                  >
                    Uwami Mgxekwa
                  </h3>
                  <p className="text-sm text-[#3A423E] mb-1">Founder &amp; CEO</p>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#66706B]">
                    FuturePath · Cape Town
                  </span>
                </div>
              </div>
              <p className="text-[#3A423E] leading-relaxed mt-6">
                Uwami built FuturePath to solve a problem she saw firsthand — talented South African youth locked out of opportunity by lack of access, not ability.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
