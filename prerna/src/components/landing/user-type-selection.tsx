
"use client";

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Users, Briefcase } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimatedSparkleIcon } from '@/components/common/animated-sparkle-icon';
import { motion } from 'framer-motion';
import Link from 'next/link';

export function UserTypeSelection() {
  const router = useRouter();

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        duration: 0.6
      }
    },
    hover: {
      y: -10,
      scale: 1.02,
      transition: {
        duration: 0.3
      }
    }
  };

  const iconVariants = {
    hidden: { rotate: -180, scale: 0 },
    visible: { 
      rotate: 0, 
      scale: 1,
      transition: {
        duration: 0.6,
        delay: 0.2
      }
    },
    hover: {
      rotate: 360,
      scale: 1.1,
      transition: {
        duration: 0.6
      }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        duration: 0.4,
        delay: 0.4
      }
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2
      }
    },
    tap: {
      scale: 0.95,
      transition: {
        duration: 0.1
      }
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
      {/* Individual Card */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover="hover"
        className="group"
      >
        <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 bg-card/80 backdrop-blur-sm border border-white/20 overflow-hidden relative">
          {/* Animated Background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.6 }}
          />
          
          <CardHeader className="items-center text-center relative z-10">
            <motion.div 
              className="p-3 bg-accent/10 rounded-full mb-3"
              variants={iconVariants}
              whileHover="hover"
            >
              <Users className="h-10 w-10 text-accent" />
            </motion.div>
            <CardTitle className="font-headline text-2xl">For Individuals</CardTitle>
            <CardDescription>
              Discover unique pieces, connect with designers, and find inspiration for your next treasured item.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center relative z-10">
            <motion.div
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <Button
                size="lg"
                className="w-full md:w-auto btn-accent-sparkle font-semibold text-lg py-6 px-8 relative overflow-hidden"
                variant="default"
                style={{ '--accent-foreground': 'hsl(var(--accent-foreground))', backgroundColor: 'hsl(var(--accent))' } as React.CSSProperties}
                asChild
              >
                <Link href="/auth/individual/signin"> 
                  <AnimatedSparkleIcon className="mr-2 h-5 w-5" /> Explore as Individual
                </Link>
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Business Card */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover="hover"
        transition={{ delay: 0.1 }}
        className="group"
      >
        <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 bg-card/80 backdrop-blur-sm border border-white/20 overflow-hidden relative">
          {/* Animated Background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.6 }}
          />
          
          <CardHeader className="items-center text-center relative z-10">
            <motion.div 
              className="p-3 bg-primary/10 rounded-full mb-3"
              variants={iconVariants}
              whileHover="hover"
            >
              <Briefcase className="h-10 w-10 text-primary" />
            </motion.div>
            <CardTitle className="font-headline text-2xl">For Businesses</CardTitle>
            <CardDescription>
              Showcase your collections, manage your network, and reach a passionate audience of jewelry lovers.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center relative z-10">
            <motion.div
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <Button
                size="lg"
                className="w-full md:w-auto btn-primary-sparkle font-semibold text-lg py-6 px-8 relative overflow-hidden"
                variant="default"
                asChild
              >
                 <Link href="/auth/business/signin"> 
                   <AnimatedSparkleIcon className="mr-2 h-5 w-5" /> Join as Business
                 </Link>
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
