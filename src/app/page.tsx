"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PublicThemeReset from "@/components/PublicThemeReset";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const courses = [
  { id: 1, name: "Web Development",    category: "Technology",  img: "/course-tile-webdev.jpg",   span: "col-span-2" },
  { id: 2, name: "Financial Literacy",  category: "Finance",     img: "/course-tile-finance.jpg",  span: "" },
  { id: 3, name: "Digital Safety",      category: "Life Skills", img: "/course-tile-digital.jpg",  span: "" },
  { id: 4, name: "Entrepreneurship",    category: "Business",    img: "/course-tile-business.jpg", span: "" },
  { id: 5, name: "Agricultural Skills", category: "Agriculture", img: "/course-tile-agri.jpg",     span: "" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F3F4F1]" style={{ fontFamily: "'Golos Text', system-ui, sans-serif" }}>
      <PublicThemeReset />
      <Navbar />

      {/* ===== 1. Hero ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <Image
          src="/home-hero.jpg"
          alt="South African youth learning"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 py-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left copy */}
          <motion.div initial="hidden" animate="visible" variants={containerVariants}>
            <motion.p
              variants={itemVariants}
              className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-4"
            >
              Free education for all
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl font-semibold text-white leading-tight mb-6"
              style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}
            >
              Empowering South African Youth
            </motion.h1>
            <motion.p variants={itemVariants} className="text-lg text-white/75 mb-10 leading-relaxed max-w-lg">
              Free courses, real certificates, and job opportunities — built for South Africa.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              <Link
                href="/auth"
                className="bg-[#101412] text-white rounded-full px-6 py-3 text-sm font-semibold hover:bg-black transition-colors"
              >
                Get Started Free
              </Link>
              <Link
                href="/courses"
                className="border border-white/40 text-white rounded-full px-6 py-3 text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                Browse Courses
              </Link>
            </motion.div>
          </motion.div>

          {/* Right stats card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
            className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 text-white"
          >
            <p className="text-xs uppercase tracking-widest text-white/60 mb-6 font-semibold">Platform Stats</p>
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-white/70 text-sm">Learners enrolled</span>
                <span className="text-2xl font-semibold" style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}>10,000+</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-white/70 text-sm">Free courses</span>
                <span className="text-2xl font-semibold" style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}>8</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70 text-sm">Free always</span>
                <span className="text-2xl font-semibold text-[#00A651]" style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}>100%</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== 2. Statement ===== */}
      <section className="py-24 px-4 bg-[#F3F4F1]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
          >
            <motion.h2
              variants={itemVariants}
              className="font-semibold text-[#101412] leading-tight mb-8"
              style={{
                fontFamily: "'SUSE', system-ui, sans-serif",
                fontSize: "clamp(2.6rem, 1.6rem + 3.6vw, 5rem)",
              }}
            >
              Take the step and build{" "}
              <span className="inline-block w-16 h-10 md:w-24 md:h-14 object-cover rounded-full mx-2 align-middle overflow-hidden relative" style={{ display: "inline-block" }}>
                <Image
                  src="/home-pill-1.jpg"
                  alt=""
                  fill
                  className="object-cover"
                  loading="lazy"
                />
              </span>
              {" "}the future{" "}
              <span className="inline-block w-16 h-10 md:w-24 md:h-14 object-cover rounded-full mx-2 align-middle overflow-hidden relative" style={{ display: "inline-block" }}>
                <Image
                  src="/home-pill-2.jpg"
                  alt=""
                  fill
                  className="object-cover"
                  loading="lazy"
                />
              </span>
              {" "}waiting for you.
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-[#3A423E] text-lg md:text-xl leading-relaxed max-w-2xl"
            >
              Every young South African deserves access to skills, opportunities and the tools to build a sustainable career.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ===== 3. Split ===== */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Left photo */}
          <motion.figure
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={itemVariants}
            className="relative"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/home-split.jpg"
                alt="South African learner"
                fill
                className="object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="absolute bottom-4 left-4 bg-black/50 backdrop-blur text-white text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full">
              South Africa · ZeroDay
            </figcaption>
          </motion.figure>

          {/* Right content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="pt-6"
          >
            <motion.p variants={itemVariants} className="text-xs font-semibold uppercase tracking-widest text-[#66706B] mb-4">
              Why we exist
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-semibold text-[#101412] mb-6 leading-tight"
              style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}
            >
              Why FuturePath exists
            </motion.h2>
            <motion.p variants={itemVariants} className="text-[#3A423E] leading-relaxed mb-4">
              South Africa has one of the highest youth unemployment rates in the world. Millions of young people are capable, driven, and ready — but lack access to the right skills and opportunities.
            </motion.p>
            <motion.p variants={itemVariants} className="text-[#3A423E] leading-relaxed mb-10">
              FuturePath bridges that gap: fast, practical, industry-relevant courses paired with real job connections, all completely free of charge.
            </motion.p>

            <motion.dl variants={itemVariants} className="space-y-4 border-t border-gray-100 pt-8">
              {[
                { label: "Learner satisfaction", value: "97%" },
                { label: "Free courses", value: "8" },
                { label: "Provinces reached", value: "9" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center justify-between py-3 border-b border-gray-100">
                  <dt className="text-sm text-[#66706B]">{stat.label}</dt>
                  <dd className="text-2xl font-semibold text-[#101412]" style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}>{stat.value}</dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>
        </div>
      </section>

      {/* ===== 4. Bento / Courses grid ===== */}
      <section className="py-24 px-4 bg-[#F3F4F1]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="mb-10"
          >
            <motion.p variants={itemVariants} className="text-xs font-semibold uppercase tracking-widest text-[#66706B] mb-3">
              Courses
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-semibold text-[#101412]"
              style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}
            >
              Explore our courses
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
          >
            {courses.map((course) => (
              <motion.div key={course.id} variants={itemVariants} className={course.span}>
                <Link href="/courses" className="block group">
                  <div className="relative overflow-hidden rounded-2xl min-h-[200px] p-6 flex flex-col justify-end text-white cursor-pointer hover:scale-[1.02] transition-transform duration-300">
                    {/* Photo background */}
                    <Image
                      src={course.img}
                      alt={course.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                    {/* Content */}
                    <div className="relative z-10">
                      <span className="inline-block text-xs font-semibold uppercase tracking-widest bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 mb-3 w-fit">
                        {course.category}
                      </span>
                      <h3 className="text-xl font-semibold leading-tight" style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}>
                        {course.name}
                      </h3>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== 5. Three promises ===== */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
          >
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-[#00A651]">
                    <path d="M12 3l1.9 5.6H20l-5 3.6 1.9 5.8L12 15l-4.9 3L9 12.2 4 8.6h6.1z" />
                  </svg>
                ),
                title: "Learn for free",
                desc: "Every course, certificate and resource on FuturePath is 100% free, forever.",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-[#00A651]">
                    <path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                ),
                title: "Earn certificates",
                desc: "Complete a course and receive a verifiable digital certificate to share with employers.",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-[#00A651]">
                    <circle cx="12" cy="7" r="3.5" />
                    <path d="M5 21a7 7 0 0 1 14 0" />
                  </svg>
                ),
                title: "Find real jobs",
                desc: "Browse curated job listings, learnerships and bursaries relevant to South Africa.",
              },
            ].map((promise) => (
              <motion.div key={promise.title} variants={itemVariants}>
                <div className="mb-5">
                  {promise.icon}
                </div>
                <h3 className="text-xl font-semibold text-[#101412] mb-3" style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}>
                  {promise.title}
                </h3>
                <p className="text-[#3A423E] leading-relaxed">{promise.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== 6. Quote band ===== */}
      <section className="relative overflow-hidden min-h-[400px] flex items-center">
        <Image
          src="/home-quote.jpg"
          alt="Inspiration"
          fill
          className="object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/65" />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="relative z-10 max-w-3xl mx-auto px-6 py-20 text-center"
        >
          <motion.figure variants={itemVariants}>
            <blockquote className="text-2xl md:text-3xl font-semibold text-white leading-relaxed mb-6" style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}>
              &ldquo;Education is the most powerful weapon which you can use to change the world.&rdquo;
            </blockquote>
            <figcaption className="text-white/60 text-sm font-medium uppercase tracking-widest">
              Nelson Mandela
            </figcaption>
          </motion.figure>
        </motion.div>
      </section>

      {/* ===== 7. Closing CTA ===== */}
      <section className="py-24 px-4 bg-[#F3F4F1]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
          >
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#66706B] mb-3">
                  Ready when you are
                </p>
                <h2 className="text-4xl font-semibold text-[#101412]" style={{ fontFamily: "'SUSE', system-ui, sans-serif" }}>
                  Ready to start your future?
                </h2>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                <Link
                  href="/auth"
                  className="bg-[#101412] text-white rounded-full px-7 py-3 text-sm font-semibold hover:bg-black transition-colors text-center"
                >
                  Create Free Account
                </Link>
                <Link
                  href="/about"
                  className="border border-[#101412]/20 text-[#101412] rounded-full px-7 py-3 text-sm font-semibold hover:bg-[#101412]/5 transition-colors text-center"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
