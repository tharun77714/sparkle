'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles, Zap, Shield, Globe } from 'lucide-react';

interface CardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
  delay: number;
}

function AnimatedCard({ icon, title, description, gradient, delay }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-300, 300], [15, -15]);
  const rotateY = useTransform(mouseX, [-300, 300], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="group relative"
    >
      <motion.div
        className={`relative p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden ${gradient}`}
        style={{
          transform: 'translateZ(50px)',
        }}
        whileHover={{
          scale: 1.05,
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Glow Effect */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.1) 0%, transparent 50%)`,
          }}
        />

        {/* Icon */}
        <motion.div
          className="relative z-10 mb-6"
          style={{ transform: 'translateZ(75px)' }}
        >
          <div className="w-16 h-16 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
            <motion.div
              animate={isHovered ? { rotate: 360 } : { rotate: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl"
            >
              {icon}
            </motion.div>
          </div>
        </motion.div>

        {/* Content */}
        <div style={{ transform: 'translateZ(25px)' }}>
          <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
          <p className="text-white/70 leading-relaxed mb-6">{description}</p>
          
          {/* Arrow */}
          <motion.div
            className="inline-flex items-center text-cyan-400 font-medium"
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            Learn More
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-4 right-4 opacity-20"
          animate={{
            y: [0, -10, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Sparkles className="w-6 h-6 text-cyan-400" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function AnimatedCards() {
  const cards = [
    {
      icon: <Zap className="w-8 h-8 text-yellow-400" />,
      title: 'Lightning Fast',
      description: 'Experience blazing-fast performance with optimized animations and smooth interactions.',
      gradient: 'hover:bg-gradient-to-br hover:from-yellow-500/10 hover:to-orange-500/10',
      delay: 0.1,
    },
    {
      icon: <Shield className="w-8 h-8 text-green-400" />,
      title: 'Secure & Reliable',
      description: 'Built with security in mind, ensuring your data is protected at every step.',
      gradient: 'hover:bg-gradient-to-br hover:from-green-500/10 hover:to-emerald-500/10',
      delay: 0.2,
    },
    {
      icon: <Globe className="w-8 h-8 text-blue-400" />,
      title: 'Global Scale',
      description: 'Deploy anywhere with our cloud-native architecture and global CDN.',
      gradient: 'hover:bg-gradient-to-br hover:from-blue-500/10 hover:to-indigo-500/10',
      delay: 0.3,
    },
    {
      icon: <Sparkles className="w-8 h-8 text-purple-400" />,
      title: 'AI Powered',
      description: 'Leverage cutting-edge AI to enhance user experience and automate workflows.',
      gradient: 'hover:bg-gradient-to-br hover:from-purple-500/10 hover:to-pink-500/10',
      delay: 0.4,
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Why Choose{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              FuturaTech
            </span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Discover the features that make us the leading choice for modern web applications
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <AnimatedCard key={index} {...card} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
          >
            Explore All Features
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
} 