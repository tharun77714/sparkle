"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import supabase from '@/lib/supabaseClient';
import { User, Mail, Lock, LogIn, Loader2, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Zod schema for signin form validation
const signInSchema = z.object({
  email: z.string().email("Invalid email address."),
  password: z.string().min(1, "Password is required."),
});

// Type for signin form values
type SignInFormValues = z.infer<typeof signInSchema>;

// FloatingSparkles: Reusable animated background for royal theme pages
const FloatingSparkles = () => {
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);
  
  // useEffect for sparkle animation lifecycle
  useEffect(() => {
    const generateSparkles = () => {
      // Create random sparkles for animation
      const newSparkles = Array.from({ length: 12 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 3,
      }));
      // Update sparkle state
      setSparkles(newSparkles);
    };
    generateSparkles();
    // Periodically regenerate sparkles for animation
    const interval = setInterval(generateSparkles, 4000);
    return () => clearInterval(interval);
  }, []);
  
  // Animated sparkles effect
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          className="absolute animate-float"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
            animationDelay: `${sparkle.delay}s`,
          }}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: [0.5, 1, 0.5], scale: [0.7, 1.1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity, delay: sparkle.delay }}
        >
          {/* Visual sparkle dot */}
          <span className="block w-2 h-2 rounded-full bg-gradient-to-br from-amber-300 via-violet-200 to-white shadow-[0_0_8px_2px_rgba(255,215,0,0.4)]" />
        </motion.div>
      ))}
    </div>
  );
};

// Main export for Sign In page
export default function SignInPage() {
  // Toast and router for user feedback and navigation
  const { toast } = useToast();
  const router = useRouter();
  
  // isLoading for loading spinner control
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // useForm for form state and validation
  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" }, // Initial form state
  });

  async function onSubmit(data: SignInFormValues) {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });
      if (error) throw error;
      
      // Show success message
      toast({ 
        title: "Sign In Successful!", 
        description: "Welcome to Sparkle Studio." 
      });
      router.push('/dashboard');
    } catch (error: any) {
      // Handle errors from Supabase or network
      toast({ 
        title: "Sign In Failed", 
        description: error.message || "Invalid credentials or unexpected error.", 
        variant: "destructive" 
      });
    } finally {
      // Always end loading state
      setIsLoading(false);
    }
  }

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  // Main render for Sign In page
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-violet-200 via-purple-100 to-amber-100 min-h-screen min-w-screen overflow-hidden">
      {/* Visually hidden h1 for accessibility */}
      <span className="sr-only"><h1>Sign In</h1></span>
      
      {/* Animated Sparkles Background */}
      <FloatingSparkles />
      
      {/* Animated card for entrance effect */}
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.98 }}
          transition={{ duration: 0.8, ease: [0.39, 0.575, 0.565, 1] }}
          className="z-10"
        >
          {/* Main UI Card for Sign In */}
          <Card className="backdrop-blur-2xl bg-white/60 border-2 border-amber-200/60 shadow-2xl shadow-amber-200/30 max-w-lg w-full p-12 rounded-3xl flex flex-col items-center glassmorphism-card relative overflow-hidden">
            {/* Glowing border for visual effect */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-amber-300/40 via-violet-300/30 to-amber-200/40 blur-lg opacity-70 pointer-events-none z-0" />
            
            {/* Card header for sign in */}
            <CardHeader className="text-center w-full z-10">
              <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-amber-100 via-violet-100 to-white rounded-full shadow-lg">
                <User className="h-12 w-12 text-amber-400" />
              </div>
              {/* CardTitle: Heading for sign in card */}
              <CardTitle className="font-royal text-4xl font-bold bg-gradient-to-r from-violet-800 via-purple-700 to-amber-700 bg-clip-text text-transparent mb-2 animate-fade-in-up">Welcome Back</CardTitle>
              {/* CardDescription: Subheading for sign in card */}
              <CardDescription className="text-lg text-violet-700/80">Sign in to explore Sparkle Studio</CardDescription>
            </CardHeader>
            
            {/* Card content for sign in */}
            <CardContent className="w-full max-w-lg mx-auto z-10">
              {/* Main sign in form */}
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 w-full">
                  {/* Animated email input field */}
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center text-violet-700 font-semibold mb-1">
                            <Mail className="mr-2 h-4 w-4 text-amber-600" />Email
                          </FormLabel>
                          <FormControl>
                            {/* Input: Main email input field */}
                            <Input
                              type="email"
                              aria-label="Email address"
                              placeholder="you@example.com"
                              className="w-full h-12 px-4 py-2 bg-white/40 border border-violet-200/60 focus:border-amber-400/80 focus:ring-amber-400/30 rounded-xl text-violet-800 placeholder-violet-400/60 shadow-md transition-all duration-300 outline-none focus:outline-none focus:shadow-lg focus:shadow-amber-300/40 hover:shadow-amber-200/60 backdrop-blur-xl"
                              {...field}
                            />
                          </FormControl>
                          {/* FormMessage for validation errors */}
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>
                  
                  {/* Animated password input field */}
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}>
                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center text-violet-700 font-semibold mb-1">
                            <Lock className="mr-2 h-4 w-4 text-amber-600" />Password
                          </FormLabel>
                          <div className="relative">
                            <FormControl>
                              <Input
                                type={showPassword ? "text" : "password"}
                                aria-label="Password"
                                placeholder="••••••••"
                                className="w-full h-12 px-4 py-2 bg-white/40 border border-violet-200/60 focus:border-amber-400/80 focus:ring-amber-400/30 rounded-xl text-violet-800 placeholder-violet-400/60 shadow-md transition-all duration-300 outline-none focus:outline-none focus:shadow-lg focus:shadow-amber-300/40 hover:shadow-amber-200/60 pr-12 backdrop-blur-xl"
                                {...field}
                              />
                            </FormControl>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 flex items-center justify-center hover:bg-amber-200/30 rounded-lg transition-all duration-300"
                              onClick={togglePasswordVisibility}
                              disabled={isLoading}
                              tabIndex={-1}
                            >
                              {showPassword ? <EyeOff className="h-4 w-4 text-violet-600" /> : <Eye className="h-4 w-4 text-violet-600" />}
                              <span className="sr-only">{showPassword ? "Hide password" : "Show password"}</span>
                            </Button>
                          </div>
                          {/* FormMessage for validation errors */}
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>
                  
                  {/* Animated submit button */}
                  <motion.div whileHover={{ scale: 1.04, boxShadow: "0 0 24px 6px #FFD70055" }} whileTap={{ scale: 0.98 }}>
                    <Button
                      type="submit"
                      className="w-full h-12 flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 via-purple-600 to-amber-400 text-white font-semibold text-lg rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-amber-400/60 hover:from-amber-400 hover:via-violet-500 hover:to-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/60 group relative overflow-hidden"
                      disabled={isLoading}
                    >
                      <span className="flex items-center justify-center">
                        {/* Loader spinner for loading state */}
                        {isLoading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <LogIn className="h-5 w-5 mr-2" />}
                        Sign In
                      </span>
                      <span className="absolute inset-0 rounded-xl pointer-events-none group-hover:shadow-[0_0_16px_4px_rgba(255,215,0,0.25)] group-hover:ring-2 group-hover:ring-amber-300/60 transition-all duration-300" />
                    </Button>
                  </motion.div>
                </form>
                
                {/* Forgot Password link */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6 }} className="space-y-2 mt-6">
                  <p className="text-center text-xs text-violet-500/70 hover:text-violet-600 transition-colors duration-300">
                    <Button variant="link" asChild className="p-0 text-xs">
                      <Link href="/auth/forgot-password">Forgot Password?</Link>
                    </Button>
                  </p>
                  <p className="text-center text-xs mt-2 text-violet-500/70">
                    Don't have an account?{' '}
                    <Link href="/auth/individual/signup" className="text-amber-500 font-semibold hover:underline transition-colors duration-300">Sign Up</Link>
                  </p>
                </motion.div>
              </Form>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
      
      {/* Custom animation styles for royal theme */}
      <style jsx>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
          50% { transform: translateY(-20px) rotate(180deg); opacity: 1; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-gradient-shift {
          background-size: 400% 400%;
          animation: gradient-shift 15s ease infinite;
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s cubic-bezier(0.39, 0.575, 0.565, 1) forwards;
        }
      `}</style>
    </div>
  );
}

// End Sign In page component 