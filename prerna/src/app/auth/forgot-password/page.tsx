// Forgot Password page for Supabase Auth. Sends a reset link to the user's email using Supabase only. No user enumeration. Uses env var for redirect. Royal theme. See /auth/reset-password for reset logic.
"use client";

// useState for state management
import { useState } from 'react';
// useEffect for lifecycle management
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
// zodResolver for Zod schema validation integration
import { zodResolver } from '@hookform/resolvers/zod';
// z for Zod schema definitions
import * as z from 'zod';
// useRouter for navigation
import { useRouter } from 'next/navigation';
// Button UI component
import { Button } from '@/components/ui/button';
// Input UI component
import { Input } from '@/components/ui/input';
// Card UI components
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
// Form UI components
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
// useToast for toast notifications
import { useToast } from '@/hooks/use-toast';
// Icon components
import { Mail, Loader2, KeyRound } from 'lucide-react';
// Animation components
import { motion, AnimatePresence } from 'framer-motion';
// Supabase client instance
import supabase from '@/lib/supabaseClient';

// Zod schema for forgot password form validation
const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address."),
});

// Type for forgot password form values
type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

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

// Main export for Forgot Password page
export default function ForgotPasswordPage() {
  // Toast and router for user feedback and navigation
  const { toast } = useToast();
  const router = useRouter();
  // isLoading for loading spinner control
  const [isLoading, setIsLoading] = useState(false);

  // useForm for form state and validation
  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" }, // Initial form state
  });

  // No user enumeration: always show generic success/failure messages
  async function onSubmit(data: ForgotPasswordFormValues) {
    setIsLoading(true);
    try {
      // Only call Supabase Auth reset, do not check profiles table
      // Uses process.env for environment variables
      // Use env var for production safety, fallback to localhost for dev
      const redirectTo = process.env.NEXT_PUBLIC_SITE_URL ? `${process.env.NEXT_PUBLIC_SITE_URL}/auth/reset-password` : "http://localhost:3000/auth/reset-password";
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(data.email, {
        redirectTo
      });
      if (resetError) throw resetError;
      toast({
        title: "Reset Email Sent!",
        description: "Check your inbox for password reset instructions.",
      });
      // Navigate to login after sending reset link
      router.push("/auth/signin");
    } catch (error: any) {
      // Handle errors from Supabase or network
      // Show generic error message
      toast({
        title: "Reset Failed",
        description: error.message || "Could not send reset instructions.",
        variant: "destructive",
      });
      // Optionally navigate to login after error (not used here)
    } finally {
      // Always end loading state
      setIsLoading(false);
    }
  }

  // Main render for Forgot Password page
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-violet-200 via-purple-100 to-amber-100 min-h-screen min-w-screen overflow-hidden">
      {/* Visually hidden h1 for accessibility */}
      <span className="sr-only"><h1>Forgot Password</h1></span>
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
          {/* Main UI Card for Forgot Password */}
          <Card className="backdrop-blur-2xl bg-white/60 border-2 border-amber-200/60 shadow-2xl shadow-amber-200/30 max-w-lg w-full p-12 rounded-3xl flex flex-col items-center glassmorphism-card relative overflow-hidden">
            {/* Glowing border for visual effect */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-amber-300/40 via-violet-300/30 to-amber-200/40 blur-lg opacity-70 pointer-events-none z-0" />
            {/* Card header for forgot password */}
            <CardHeader className="text-center w-full z-10">
              <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-amber-100 via-violet-100 to-white rounded-full shadow-lg">
                <KeyRound className="h-12 w-12 text-amber-400" />
              </div>
              {/* CardTitle: Heading for forgot password card */}
              <CardTitle className="font-royal text-3xl font-bold bg-gradient-to-r from-violet-800 via-purple-700 to-amber-700 bg-clip-text text-transparent mb-2 animate-fade-in-up">Forgot Password?</CardTitle>
              {/* CardDescription: Subheading for forgot password card */}
              <CardDescription className="text-lg text-violet-700/80">Enter your email to receive a password reset link</CardDescription>
            </CardHeader>
            {/* Card content for forgot password */}
            <CardContent className="w-full max-w-lg mx-auto z-10">
              {/* Main forgot password form */}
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
                  {/* Animated submit button */}
                  <motion.div whileHover={{ scale: 1.04, boxShadow: "0 0 24px 6px #FFD70055" }} whileTap={{ scale: 0.98 }}>
                    <Button
                      type="submit"
                      className="w-full h-12 flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 via-purple-600 to-amber-400 text-white font-semibold text-lg rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-amber-400/60 hover:from-amber-400 hover:via-violet-500 hover:to-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400/60 group relative overflow-hidden"
                      disabled={isLoading}
                    >
                      <span className="flex items-center justify-center">
                        {/* Loader spinner for loading state */}
                        {isLoading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <KeyRound className="h-5 w-5 mr-2" />}
                        Send Reset Link
                      </span>
                      <span className="absolute inset-0 rounded-xl pointer-events-none group-hover:shadow-[0_0_16px_4px_rgba(255,215,0,0.25)] group-hover:ring-2 group-hover:ring-amber-300/60 transition-all duration-300" />
                    </Button>
                  </motion.div>
                </form>
              </Form>
              {/* Back to Login navigation */}
              <div className="mt-6 text-center">
                {/* Accessibility: aria-label for Back to Login link */}
                <a href="/auth/signin" aria-label="Back to Login" className="text-violet-700 hover:text-amber-600 font-semibold transition-colors duration-300 underline">Back to Login</a>
              </div>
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