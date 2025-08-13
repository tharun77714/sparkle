"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lottie from "lottie-react";
import { FaInstagram, FaTwitter, FaFacebook, FaEnvelope, FaStar, FaGem, FaBriefcase } from "react-icons/fa";
import Link from "next/link";
import { Loader2 } from 'lucide-react';
import dynamic from "next/dynamic";
import Jewelry3DShowcase from "@/components/ui/jewelry-3d-showcase";
import ClientOnly from "@/components/ui/client-only";

// Dynamic import for the 3D jewelry showcase
const DynamicJewelryShowcase = dynamic(() => Promise.resolve(Jewelry3DShowcase), { 
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <Loader2 className="h-12 w-12 animate-spin text-amber-400" />
    </div>
  )
});

const navLinks = [
  { name: "Home", href: "#" },
  { name: "3D Experience", href: "#3d-showcase" },
  { name: "Collections", href: "#collections" },
  { name: "Designers", href: "#designers" },
  { name: "Try AR", href: "#ar" },
  { name: "Contact", href: "#contact" },
];

const whyChoose = [
  { icon: "🎨", title: "Personalized Collections", desc: "Curated just for you with AI and artisan touch." },
  { icon: "🪞", title: "AR Try-On", desc: "See jewelry on you in real time with AR magic." },
  { icon: "🔗", title: "Direct-to-Designer", desc: "Chat and collaborate with creators directly." },
  { icon: "🚀", title: "Fast Delivery", desc: "Insured, tracked, and always on time." },
];

const carouselItems = [
  { img: "/public/jewelry1.jpg", alt: "Diamond Ring" },
  { img: "/public/jewelry2.jpg", alt: "Gold Necklace" },
  { img: "/public/jewelry3.jpg", alt: "Gemstone Earrings" },
  { img: "/public/jewelry4.jpg", alt: "Ruby Bracelet" },
];

const testimonials = [
  { name: "Ava R.", text: "The AR try-on is pure magic. I found my dream ring!", rating: 5 },
  { name: "Priya S.", text: "Designers actually listened to my ideas. Love my custom piece!", rating: 5 },
  { name: "Liam T.", text: "Fast delivery and the packaging is so premium.", rating: 4 },
];

export default function Home() {
  // Parallax mouse effect for hero 3D
  const heroRef = useRef(null);
  const [sparkleLottie, setSparkleLottie] = useState(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    fetch("/lottie/sparkle.json")
      .then((res) => res.json())
      .then((data) => setSparkleLottie(data))
      .catch((error) => console.error("Failed to load sparkle animation:", error));
  }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-violet-300 via-purple-200 to-amber-100 relative overflow-x-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6 bg-transparent z-20 relative">
        <div className="flex items-center gap-3">
          <motion.div initial={{ rotate: 0 }} animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 6, ease: "linear" }}>
            {isClient && sparkleLottie && (
              <div className="w-14 h-14 rounded-full shadow-[0_0_24px_6px_rgba(255,215,0,0.25)] bg-gradient-to-br from-amber-200/40 to-violet-100/30 flex items-center justify-center">
                <Lottie animationData={sparkleLottie} style={{ width: 48, height: 48 }} loop />
              </div>
            )}
            {!isClient && (
              <div className="w-14 h-14 rounded-full shadow-[0_0_24px_6px_rgba(255,215,0,0.25)] bg-gradient-to-br from-amber-200/40 to-violet-100/30 flex items-center justify-center">
                <div className="w-12 h-12 bg-amber-400 rounded-full animate-pulse"></div>
              </div>
            )}
          </motion.div>
          <span className="font-royal text-3xl font-bold bg-gradient-to-r from-violet-800 via-purple-700 to-amber-500 bg-clip-text text-transparent select-none">Sparkle Studio</span>
        </div>
        <nav className="hidden md:flex gap-8 text-lg font-medium">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="text-violet-800 hover:text-amber-500 transition-colors duration-200">
              {link.name}
            </a>
          ))}
        </nav>
        <Link href="/auth/signin" className="px-6 py-2 rounded-xl bg-gradient-to-r from-amber-400 via-violet-500 to-amber-500 text-white font-semibold shadow-lg hover:shadow-amber-400/60 hover:from-amber-400 hover:via-violet-500 hover:to-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/60 transition-all duration-300">
          Login / Join
        </Link>
      </header>

      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-center gap-12 px-8 pt-12 pb-24 min-h-[80vh]">
        {/* Subtle floating sparkles background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {isClient && sparkleLottie && <Lottie animationData={sparkleLottie} style={{ width: "100%", height: "100%", opacity: 0.12 }} loop />}
        </div>
        {/* Hero Text */}
        <div className="flex-1 z-10 max-w-xl">
          <motion.h1
            className="font-royal text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-violet-800 via-purple-700 to-amber-500 bg-clip-text text-transparent"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
          >
            {"Welcome to Sparkle Studio".split(" ").map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-2"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12, duration: 0.7, type: "spring" }}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-violet-800/80 mb-8 font-medium"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            Jewelry discovery meets digital brilliance
          </motion.p>
          <div className="flex gap-6 mb-8">
            <motion.a
              href="/auth/signin"
              className="flex items-center gap-2 px-8 py-3 rounded-xl glassmorphism shadow-lg border border-amber-200/40 bg-white/30 backdrop-blur-xl text-violet-900 font-semibold text-lg hover:scale-105 hover:shadow-amber-400/60 hover:border-amber-400 transition-all duration-300"
              whileHover={{ scale: 1.07, boxShadow: "0 0 24px 6px #FFD70055" }}
              whileTap={{ scale: 0.98 }}
            >
              <FaGem className="text-amber-400 text-xl" />
              Explore as Individual
            </motion.a>
            <motion.a
              href="/auth/signin"
              className="flex items-center gap-2 px-8 py-3 rounded-xl glassmorphism shadow-lg border border-violet-200/40 bg-white/30 backdrop-blur-xl text-violet-900 font-semibold text-lg hover:scale-105 hover:shadow-violet-400/60 hover:border-violet-400 transition-all duration-300"
              whileHover={{ scale: 1.07, boxShadow: "0 0 24px 6px #A78BFA55" }}
              whileTap={{ scale: 0.98 }}
            >
              <FaBriefcase className="text-violet-500 text-xl" />
              Join as Business
            </motion.a>
          </div>
        </div>
                 {/* Hero 3D Jewelry Showcase */}
         <div className="flex-1 min-w-[340px] max-w-lg h-[400px] md:h-[500px] relative z-10 flex items-center justify-center">
           <div className="rounded-3xl shadow-2xl border-2 border-amber-200/40 bg-white/10 backdrop-blur-xl p-2 w-full h-full flex items-center justify-center">
             <ClientOnly fallback={<div className="flex items-center justify-center h-full"><Loader2 className="h-12 w-12 animate-spin text-amber-400" /></div>}>
               <Suspense fallback={<div className="flex items-center justify-center h-full"><Loader2 className="h-12 w-12 animate-spin text-amber-400" /></div>}>
                 <DynamicJewelryShowcase />
               </Suspense>
             </ClientOnly>
             {/* Lottie Sparkle Overlay */}
             <div className="absolute inset-0 pointer-events-none z-20">
               {isClient && sparkleLottie && <Lottie animationData={sparkleLottie} style={{ width: "100%", height: "100%", opacity: 0.18 }} loop />}
             </div>
           </div>
         </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why" className="max-w-5xl mx-auto py-20 px-4">
        <motion.h2 className="font-royal text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-violet-800 via-purple-700 to-amber-500 bg-clip-text text-transparent" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          Why Choose Sparkle Studio?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {whyChoose.map((item, i) => (
            <motion.div
              key={item.title}
              className="glassmorphism-card p-8 rounded-2xl shadow-lg flex flex-col items-center text-center border-2 border-amber-200/60 hover:shadow-amber-300/40 transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              viewport={{ once: true }}
            >
              <span className="text-4xl mb-4">{item.icon}</span>
              <span className="font-royal text-xl font-bold mb-2 text-violet-800">{item.title}</span>
              <span className="text-violet-700/80 text-base">{item.desc}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive 3D Jewelry Showcase Section */}
      <section id="3d-showcase" className="py-20 bg-gradient-to-br from-violet-100 via-purple-50 to-amber-50">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <h2 className="font-royal text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-violet-800 via-purple-700 to-amber-500 bg-clip-text text-transparent">
              Interactive 3D Jewelry Experience
            </h2>
            <p className="text-xl text-violet-700/80 max-w-2xl mx-auto">
              Click on each piece to see it come to life. Experience the magic of interactive jewelry design.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                         {/* 3D Showcase */}
             <motion.div 
               className="h-[500px] rounded-3xl shadow-2xl border-2 border-amber-200/40 bg-white/10 backdrop-blur-xl overflow-hidden"
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8 }}
               viewport={{ once: true }}
             >
               <ClientOnly fallback={<div className="flex items-center justify-center h-full"><Loader2 className="h-12 w-12 animate-spin text-amber-400" /></div>}>
                 <DynamicJewelryShowcase />
               </ClientOnly>
             </motion.div>
            
            {/* Interactive Features Description */}
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="glassmorphism-card p-6 rounded-2xl border-2 border-amber-200/60">
                <h3 className="font-royal text-2xl font-bold mb-3 text-violet-800 flex items-center gap-3">
                  <span className="text-3xl">💍</span>
                  Interactive Ring
                </h3>
                <p className="text-violet-700/80">
                  Click the ring to watch it spin and showcase its beautiful gemstone. Perfect for admiring every angle of your dream piece.
                </p>
              </div>
              
              <div className="glassmorphism-card p-6 rounded-2xl border-2 border-amber-200/60">
                <h3 className="font-royal text-2xl font-bold mb-3 text-violet-800 flex items-center gap-3">
                  <span className="text-3xl">📿</span>
                  Dynamic Necklace
                </h3>
                <p className="text-violet-700/80">
                  Watch the necklace lift and rotate to reveal its elegant pendant. See how it moves and catches the light.
                </p>
              </div>
              
              <div className="glassmorphism-card p-6 rounded-2xl border-2 border-amber-200/60">
                <h3 className="font-royal text-2xl font-bold mb-3 text-violet-800 flex items-center gap-3">
                  <span className="text-3xl">💫</span>
                  Animated Bracelet
                </h3>
                <p className="text-violet-700/80">
                  Click to see the bracelet open and close its clasp. Experience the practical functionality of fine jewelry.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Carousel Section */}
      <section id="collections" className="py-20 bg-gradient-to-br from-violet-100 via-purple-50 to-amber-50">
        <motion.h2 className="font-royal text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-violet-800 via-purple-700 to-amber-500 bg-clip-text text-transparent" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          Featured Designs
        </motion.h2>
        <div className="flex gap-8 overflow-x-auto px-8 pb-4 scrollbar-thin scrollbar-thumb-violet-300 scrollbar-track-transparent">
          {carouselItems.map((item, i) => (
            <motion.div
              key={item.alt}
              className="min-w-[260px] max-w-xs bg-white/60 rounded-2xl shadow-lg border-2 border-amber-200/60 glassmorphism-card flex flex-col items-center p-6 hover:scale-105 hover:shadow-amber-400/40 hover:border-amber-400 transition-all duration-300 cursor-pointer"
              whileHover={{ scale: 1.07, boxShadow: "0 0 24px 6px #FFD70055", rotate: 2 }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              viewport={{ once: true }}
            >
              <img src={item.img} alt={item.alt} className="rounded-xl w-full h-40 object-cover mb-4" />
              <span className="font-royal text-lg font-bold text-violet-800 mb-2">{item.alt}</span>
              <span className="text-violet-700/80 text-base">Exquisite craftsmanship</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="max-w-5xl mx-auto py-20 px-4">
        <motion.h2 className="font-royal text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-violet-800 via-purple-700 to-amber-500 bg-clip-text text-transparent" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          What Our Customers Say
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="glassmorphism-card p-8 rounded-2xl shadow-lg flex flex-col items-center text-center border-2 border-amber-200/60 hover:shadow-amber-300/40 transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.18, duration: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="flex gap-1 mb-2">
                {[...Array(t.rating)].map((_, idx) => (
                  <FaStar key={idx} className="text-amber-400 animate-bounce" style={{ animationDelay: `${idx * 0.1}s` }} />
                ))}
              </div>
              <span className="text-violet-800 font-semibold mb-2">{t.text}</span>
              <span className="text-violet-600/80 text-sm">— {t.name}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-violet-800 via-purple-700 to-amber-500 py-10 px-8 mt-12 rounded-t-3xl shadow-2xl">
        <div className="flex flex-col md:flex-row items-center justify-between max-w-5xl mx-auto gap-6">
          <div className="flex gap-4 mb-4 md:mb-0">
            <a href="#" className="text-white hover:text-amber-400 transition-colors text-2xl"><FaInstagram /></a>
            <a href="#" className="text-white hover:text-amber-400 transition-colors text-2xl"><FaTwitter /></a>
            <a href="#" className="text-white hover:text-amber-400 transition-colors text-2xl"><FaFacebook /></a>
          </div>
          <form className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2 shadow-inner">
            <FaEnvelope className="text-amber-400 text-xl" />
            <input type="email" placeholder="Your email" className="bg-transparent outline-none border-none text-white placeholder-white/70 px-2 py-1 w-40 md:w-56" />
            <button type="submit" className="ml-2 px-4 py-1 rounded-lg bg-amber-400 text-violet-900 font-semibold hover:bg-amber-500 transition-all">Subscribe</button>
          </form>
        </div>
        <motion.div className="text-center text-white/90 mt-8 font-royal text-lg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}>
          Curating brilliance, one piece at a time.
        </motion.div>
      </footer>
    </div>
  );
}
