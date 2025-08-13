
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { User, ArrowRight, Loader2 } from 'lucide-react';
import supabase from '@/lib/supabaseClient';
import { AddressAutocompleteInput } from '@/components/common/address-autocomplete-input';

const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

const individualSignUpSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  confirmPassword: z.string(),
  location: z.string().min(5, "Location is required."),
  phoneNumber: z.string().min(10, "Phone number must be at least 10 digits.").regex(/^\+?[1-9]\d{1,14}$/, "Invalid phone number format."),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type IndividualSignUpFormValues = z.infer<typeof individualSignUpSchema>;

export default function IndividualSignUpPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<IndividualSignUpFormValues>({
    resolver: zodResolver(individualSignUpSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      location: '',
      phoneNumber: '',
    },
  });

  const handlePlaceSelected = (placeDetails: { address: string; latitude: number; longitude: number } | null) => {
    if (placeDetails) {
      form.setValue('location', placeDetails.address, { shouldValidate: true });
    }
  };

  async function onSubmit(data: IndividualSignUpFormValues) {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/signin`,
          data: {
            full_name: data.fullName,
            location: data.location,
            phone_number: data.phoneNumber,
            role: 'individual',
          },
        },
      });
      if (error) {
        throw new Error(error.message);
      }
      toast({
        title: 'Sign Up Successful!',
        description: 'Check your email to confirm your account before signing in.',
      });
      router.push('/auth/signin');
    } catch (error: any) {
      toast({
        title: 'Sign Up Failed',
        description: error.message || 'An unexpected error occurred.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const isButtonDisabled = isLoading || !form.watch('email') || !form.watch('password') || !form.watch('confirmPassword') || !form.watch('fullName') || !form.watch('location') || !form.watch('phoneNumber');

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-pink-100 to-pink-300 p-4">
      <Card className="w-full max-w-md p-8 rounded-2xl shadow-2xl bg-white/90">
        <CardHeader className="flex flex-col items-center mb-4">
          <User className="h-12 w-12 text-pink-400 mb-2" />
          <CardTitle className="text-3xl font-bold text-gray-900 text-center mb-1">Create Your Account</CardTitle>
          <div className="text-gray-500 text-center text-base font-medium">Join Sparkle Studio to discover unique jewelry.</div>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-900">Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Alex Smith" className="bg-white text-gray-900 placeholder-gray-400 border focus:ring-2 focus:ring-pink-300" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-900">Email Address</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="you@example.com" className="bg-white text-gray-900 placeholder-gray-400 border focus:ring-2 focus:ring-pink-300" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex gap-4">
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem className="w-1/2">
                      <FormLabel className="text-gray-900">Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="" className="bg-white text-gray-900 placeholder-gray-400 border focus:ring-2 focus:ring-pink-300" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem className="w-1/2">
                      <FormLabel className="text-gray-900">Confirm Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="" className="bg-white text-gray-900 placeholder-gray-400 border focus:ring-2 focus:ring-pink-300" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div>
                <FormLabel className="text-gray-900">Please enter the location</FormLabel>
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <AddressAutocompleteInput
                          apiKey={googleMapsApiKey}
                          onPlaceSelectedAction={handlePlaceSelected}
                          initialValue={field.value}
                          onInputChange={field.onChange}
                          className="bg-white text-gray-900 placeholder-gray-400 border focus:ring-2 focus:ring-pink-300"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-900">Phone Number</FormLabel>
                    <FormControl>
                      <Input placeholder="+1234567890 (with country code)" className="bg-white text-gray-900 placeholder-gray-400 border focus:ring-2 focus:ring-pink-300" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full text-lg py-3 mt-2 font-semibold bg-pink-500 hover:bg-pink-400 text-white transition-colors" disabled={isButtonDisabled}>
                {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <ArrowRight className="mr-2 h-5 w-5" />} Create Account
              </Button>
            </form>
          </Form>
          <div className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link href="/auth/signin" className="text-pink-500 font-semibold hover:underline">Sign In</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
