"use client";

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Loader2, KeyRound, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import supabase from '@/lib/supabaseClient';

// Zod schema for reset password form validation
const resetPasswordSchema = z.object({
  password: z.string().min(6, "Password must be at least 6 characters."),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

// Type for reset password form values
type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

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

// Main export for Reset Password page
export default function ResetPasswordPage() {
  // Toast and router for user feedback and navigation
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // isLoading for loading spinner control
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);

  // useForm for form state and validation
  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" }, // Initial form state
  });

  // On mount, exchange code for session if present
  useEffect(() => {
    const code = searchParams.get('code') || searchParams.get('access_token');
    console.log('[ResetPassword] URL search params:', Array.from(searchParams.entries())); // Debug: show all params
    console.log('[ResetPassword] Extracted code/access_token:', code); // Debug: show code value
    
    if (code) {
      setIsLoading(true);
      console.log('[ResetPassword] Attempting to exchange code for session...');
      
      supabase.auth.exchangeCodeForSession(code)
        .then(({ error, data }) => {
          if (error) {
            console.error('[ResetPassword] Exchange code error:', error); // Log error for debugging
            toast({
              title: "Invalid or Expired Link",
              description: error.message || "The reset link is invalid or has expired.",
              variant: "destructive",
            });
            router.push('/auth/forgot-password');
          } else {
            console.log('[ResetPassword] Session exchange successful:', data); // Debug: show session data
            setSessionReady(true);
          }
        })
        .catch((err) => {
          console.error('[ResetPassword] Unexpected error:', err);
          toast({
            title: "Unexpected Error",
            description: err.message || "Something went wrong.",
            variant: "destructive",
          });
          router.push('/auth/forgot-password');
        })
        .finally(() => {
          setIsLoading(false);
          console.log('[ResetPassword] Exchange process finished.');
        });
    } else {
      console.warn('[ResetPassword] No code or access_token found in URL.');
      toast({
        title: "Invalid Link",
        description: "No reset code found in the URL.",
        variant: "destructive",
      });
      router.push('/auth/forgot-password');
    }
  }, [searchParams, toast, router]);

  async function onSubmit(data: ResetPasswordFormValues) {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: data.password });
      if (error) throw error;
      
      // Show success message
      toast({
        title: "Password Reset Successful!",
        description: "You can now sign in with your new password.",
      });
      router.push("/auth/signin");
    } catch (error: any) {
      // Handle errors from Supabase or network
      toast({
        title: "Reset Failed",
        description: error.message || "Could not reset your password.",
        variant: "destructive",
      });
    } finally {
      // Always end loading state
      setIsLoading(false);
    }
  }

  // Main render for Reset Password page
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-violet-200 via-purple-100 to-amber-100 min-h-screen min-w-screen overflow-hidden">
      {/* Visually hidden h1 for accessibility */}
      <span className="sr-only"><h1>Reset Password</h1></span>
      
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
          {/* Main UI Card for Reset Password */}
          <Card className="backdrop-blur-2xl bg-white/60 border-2 border-amber-200/60 shadow-2xl shadow-amber-200/30 max-w-lg w-full p-12 rounded-3xl flex flex-col items-center glassmorphism-card relative overflow-hidden">
            {/* Glowing border for visual effect */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-amber-300/40 via-violet-300/30 to-amber-200/40 blur-lg opacity-70 pointer-events-none z-0" />
            
            {/* Card header for reset password */}
            <CardHeader className="text-center w-full z-10">
              <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-amber-100 via-violet-100 to-white rounded-full shadow-lg">
                <KeyRound className="h-12 w-12 text-amber-400" />
              </div>
              {/* CardTitle: Heading for reset password card */}
              <CardTitle className="font-royal text-3xl font-bold bg-gradient-to-r from-violet-800 via-purple-700 to-amber-700 bg-clip-text text-transparent mb-2 animate-fade-in-up">Reset Your Password</CardTitle>
              {/* CardDescription: Subheading for reset password card */}
              <CardDescription className="text-lg text-violet-700/80">Enter your new password below</CardDescription>
            </CardHeader>
            
            {/* Card content for reset password */}
            <CardContent className="w-full max-w-lg mx-auto z-10">
              {isLoading && (
                <div className="flex justify-center items-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-amber-400" />
                </div>
              )}
              
              {!isLoading && sessionReady && (
                /* Main reset password form */
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 w-full">
                    {/* Animated new password input field */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
                      <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center text-violet-700 font-semibold mb-1">
                              <KeyRound className="mr-2 h-4 w-4 text-amber-600" />New Password
                            </FormLabel>
                            <div className="relative">
                              <FormControl>
                                {/* Input: Main new password input field */}
                                <Input
                                  type={showPassword ? "text" : "password"}
                                  aria-label="New password"
                                  placeholder="New password"
                                  className="w-full h-12 px-4 py-2 bg-white/40 border border-violet-200/60 focus:border-amber-400/80 focus:ring-amber-400/30 rounded-xl text-violet-800 placeholder-violet-400/60 shadow-md transition-all duration-300 outline-none focus:outline-none focus:shadow-lg focus:shadow-amber-300/40 hover:shadow-amber-200/60 pr-12 backdrop-blur-xl"
                                  {...field}
                                />
                              </FormControl>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 flex items-center justify-center hover:bg-amber-200/30 rounded-lg transition-all duration-300"
                                onClick={() => setShowPassword((v) => !v)}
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
                    
                    {/* Animated confirm password input field */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}>
                      <FormField
                        control={form.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center text-violet-700 font-semibold mb-1">
                              <KeyRound className="mr-2 h-4 w-4 text-amber-600" />Confirm Password
                            </FormLabel>
                            <div className="relative">
                              <FormControl>
                                {/* Input: Main confirm password input field */}
                                <Input
                                  type={showConfirm ? "text" : "password"}
                                  aria-label="Confirm password"
                                  placeholder="Confirm password"
                                  className="w-full h-12 px-4 py-2 bg-white/40 border border-violet-200/60 focus:border-amber-400/80 focus:ring-amber-400/30 rounded-xl text-violet-800 placeholder-violet-400/60 shadow-md transition-all duration-300 outline-none focus:outline-none focus:shadow-lg focus:shadow-amber-300/40 hover:shadow-amber-200/60 pr-12 backdrop-blur-xl"
                                  {...field}
                                />
                              </FormControl>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 flex items-center justify-center hover:bg-amber-200/30 rounded-lg transition-all duration-300"
                                onClick={() => setShowConfirm((v) => !v)}
                                tabIndex={-1}
                              >
                                {showConfirm ? <EyeOff className="h-4 w-4 text-violet-600" /> : <Eye className="h-4 w-4 text-violet-600" />}
                                <span className="sr-only">{showConfirm ? "Hide password" : "Show password"}</span>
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
                          {isLoading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <KeyRound className="h-5 w-5 mr-2" />}
                          Reset Password
                        </span>
                        <span className="absolute inset-0 rounded-xl pointer-events-none group-hover:shadow-[0_0_16px_4px_rgba(255,215,0,0.25)] group-hover:ring-2 group-hover:ring-amber-300/60 transition-all duration-300" />
                      </Button>
                    </motion.div>
                  </form>
                </Form>
              )}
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

// End Reset Password page component 