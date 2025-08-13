"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Briefcase, Mail, Lock, Building, FileText, MapPin, User, Phone, ArrowRight, Loader2 } from 'lucide-react';
import { Eye, EyeOff } from 'lucide-react';
import { signUpBusiness } from '@/lib/actions/supabase-actions';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import dynamic from 'next/dynamic';

const businessSignUpSchema = z.object({
  businessName: z.string().min(2, "Business name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  confirmPassword: z.string(),
  gstNumber: z.string().length(15, "GST number must be exactly 15 characters."),
  businessType: z.string().min(3, "Please select a business type."),
  businessAddressText: z.string().min(10, "Business address is required."),
  businessAddressLat: z.number().optional(),
  businessAddressLng: z.number().optional(),
  contactPersonName: z.string().min(2, "Contact person name is required."),
  contactPhoneNumber: z.string().min(10, "Phone number must be at least 10 digits.").regex(/^\+?[1-9]\d{1,14}$/, "Invalid phone number format."),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type BusinessSignUpFormValues = z.infer<typeof businessSignUpSchema>;

const businessTypes = ["Retailer", "Wholesaler", "Artisan/Designer", "Manufacturer", "Online Store", "Other"];

const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

// Dynamically import AddressAutocompleteInput to ensure it's client-side only
const AddressAutocompleteInput = dynamic(() => import('@/components/common/address-autocomplete-input').then(mod => mod.AddressAutocompleteInput), {
  ssr: false,
  loading: () => <Input placeholder="Loading address input..." disabled />,
});

export default function BusinessSignUpPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<BusinessSignUpFormValues>({
    resolver: zodResolver(businessSignUpSchema),
    defaultValues: {
      businessName: '',
      email: '',
      password: '',
      confirmPassword: '',
      businessType: '',
      businessAddressText: '',
      contactPersonName: '',
      contactPhoneNumber: '',
    },
  });

  const handlePlaceSelected = (placeDetails: { address: string; latitude: number; longitude: number } | null) => {
    if (placeDetails) {
      form.setValue('businessAddressText', placeDetails.address, { shouldValidate: true });
      form.setValue('businessAddressLat', placeDetails.latitude, { shouldValidate: true });
      form.setValue('businessAddressLng', placeDetails.longitude, { shouldValidate: true });
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(prevState => !prevState);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(prevState => !prevState);
  };

  async function onSubmit(data: BusinessSignUpFormValues) {
    setIsLoading(true);
    try {
      // Ignore gstNumber on submission by sending empty string
      const dataToSubmit = { ...data, gstNumber: '' };
      const result = await signUpBusiness(dataToSubmit);
      if (result.error) {
        throw new Error(result.error.message);
      }
      if (result.data?.user) {
        toast({
          title: "Sign Up Successful!",
          description: "Please check your email to confirm your registration. Then, you can sign in.",
        });
        router.push('/auth/business/signin');
      }
    } catch (error: any) {
      toast({
        title: "Sign Up Failed",
        description: error.message || "An unexpected error occurred.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-blue-700 to-blue-400 p-4">
      <Card className="w-full max-w-xl p-8 rounded-2xl shadow-2xl bg-blue-600/90">
        <CardHeader className="text-center">
          <Briefcase className="mx-auto h-12 w-12 text-blue-200 mb-2" />
          <CardTitle className="font-headline text-3xl text-white">Business Registration</CardTitle>
          <CardDescription className="text-blue-200">Create your Sparkle Studio business account.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="businessName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center text-white"><FileText className="mr-2 h-4 w-4" />Business Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your Company Inc" className="bg-blue-800 text-white placeholder-blue-300 border-0 focus:ring-2 focus:ring-yellow-400" {...field} autoComplete="organization" />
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
                    <FormLabel className="flex items-center text-white"><Mail className="mr-2 h-4 w-4" />Business Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="contact@yourcompany.com" className="bg-blue-800 text-white placeholder-blue-300 border-0 focus:ring-2 focus:ring-yellow-400" {...field} autoComplete="email" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center text-white"><Lock className="mr-2 h-4 w-4" />Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input type={showPassword ? "text" : "password"} placeholder="••••••••" className="bg-blue-800 text-white placeholder-blue-300 border-0 focus:ring-2 focus:ring-yellow-400" {...field} autoComplete="new-password" />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3 py-1 hover:bg-transparent"
                            onClick={togglePasswordVisibility}
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4 text-blue-300" />
                            ) : (
                              <Eye className="h-4 w-4 text-blue-300" />
                            )}
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center text-white"><Lock className="mr-2 h-4 w-4" />Confirm Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input type={showConfirmPassword ? "text" : "password"} placeholder="••••••••" className="bg-blue-800 text-white placeholder-blue-300 border-0 focus:ring-2 focus:ring-yellow-400" {...field} autoComplete="new-password" />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3 py-1 hover:bg-transparent"
                            onClick={toggleConfirmPasswordVisibility}
                          >
                            {showConfirmPassword ? (
                              <EyeOff className="h-4 w-4 text-blue-300" />
                            ) : (
                              <Eye className="h-4 w-4 text-blue-300" />
                            )}
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="gstNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center text-white"><FileText className="mr-2 h-4 w-4" />GST Number</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. 29ABCDE1234F125"
                        className="bg-blue-800 text-white placeholder-blue-300 border-0 focus:ring-2 focus:ring-yellow-400"
                        {...field}
                        maxLength={15}
                        minLength={15}
                        autoComplete="off"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="businessType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center text-white"><Briefcase className="mr-2 h-4 w-4" />Business Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-blue-800 text-white border-0 focus:ring-2 focus:ring-yellow-400">
                          <SelectValue placeholder="Select business type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {businessTypes.map(type => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormItem>
                <FormLabel className="flex items-center text-white"><MapPin className="mr-2 h-4 w-4" />Business Address</FormLabel>
                <AddressAutocompleteInput
                  apiKey={googleMapsApiKey}
                  onPlaceSelectedAction={handlePlaceSelected}
                  initialValue={form.getValues().businessAddressText}
                  className="bg-blue-800 text-white placeholder-blue-300 border-0 focus:ring-2 focus:ring-yellow-400"
                />
                <FormField control={form.control} name="businessAddressText" render={({ field }) => <Input type="hidden" {...field} />} />
                <FormMessage>{form.formState.errors.businessAddressText?.message}</FormMessage>
              </FormItem>

              <FormField
                control={form.control}
                name="contactPersonName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center text-white"><User className="mr-2 h-4 w-4" />Contact Person Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Jane Doe" className="bg-blue-800 text-white placeholder-blue-300 border-0 focus:ring-2 focus:ring-yellow-400" {...field} autoComplete="name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="contactPhoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center text-white"><Phone className="mr-2 h-4 w-4" />Contact Phone Number</FormLabel>
                    <FormControl>
                      <Input type="tel" placeholder="+1234567890" className="bg-blue-800 text-white placeholder-blue-300 border-0 focus:ring-2 focus:ring-yellow-400" {...field} autoComplete="tel" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full text-lg py-3 mt-2 font-semibold bg-yellow-400 hover:bg-yellow-300 text-blue-900 transition-colors" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <ArrowRight className="mr-2 h-5 w-5" />}
                Create Business Account
              </Button>
            </form>
          </Form>
          <div className="mt-6 text-center text-sm text-blue-200">
            Already have an account?{' '}
            <Link href="/auth/business/signin" className="text-yellow-200 font-semibold hover:underline">Sign In</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
