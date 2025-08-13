"use client"; // Required for using hooks like useChat

import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AnimatedSparkleIcon } from '@/components/common/animated-sparkle-icon';
import { Home, Network, Palette, MessageSquare, Star, Image } from 'lucide-react'; // Added Image icon
import { AuthNavMenu } from '@/components/common/AuthNavMenu';
import { ChatSidebar } from '@/components/chat/chat-sidebar';
import { useChat } from '@/contexts/ChatContext'; // Import useChat
import { useAuth } from '@/hooks/useAuth'; // Import useAuth to check if user is logged in
import { Badge } from '@/components/ui/badge'; // For potential unread count badge
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { motion, AnimatePresence } from 'framer-motion';

// export const metadata: Metadata = { // Metadata should be defined in a server component or not at all in client component
//   title: 'Sparkle Studio Dashboard',
//   description: 'Manage your jewelry network or find your next piece.',
// };

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, profile } = useAuth(); // Get user and profile to conditionally render chat button and reviews link
  const { toggleChat, conversations, isChatOpen } = useChat();

  // Calculate total unread messages
  const totalUnreadMessages = user ? conversations.reduce((acc, convo) => acc + (convo.unread_count || 0), 0) : 0;
  const isBusinessUser = profile?.role === 'business'; // Check if the user is a business user

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-[#1a1333] via-[#2d225a] to-[#bfa14a] bg-fixed">
      <header className="sticky top-0 z-50 w-full border-b bg-white/10 backdrop-blur-lg supports-[backdrop-filter]:bg-white/20 shadow-lg rounded-b-2xl">
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="container flex h-16 items-center justify-between"
        >
          <Link href="/dashboard" className="flex items-center gap-2">
            <AnimatedSparkleIcon className="h-7 w-7 text-[#bfa14a] drop-shadow-lg" />
            <span className="font-headline text-2xl font-bold text-[#bfa14a] tracking-wide drop-shadow">Sparkle Studio</span>
          </Link>
          <nav className="flex items-center gap-1 md:gap-2">
            <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.97 }}>
              <Button variant="ghost" asChild className="text-[#bfa14a] hover:bg-[#bfa14a]/10 font-medium">
                <Link href="/dashboard">
                  <Home className="mr-0 md:mr-2 h-4 w-4" /> <span className="hidden md:inline">Home</span>
                </Link>
              </Button>
            </motion.div>
            {!isBusinessUser && (
              <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.97 }}>
                <Button variant="ghost" asChild className="text-[#bfa14a] hover:bg-[#bfa14a]/10 font-medium">
                  <Link href="/dashboard/gallery">
                    <Image className="mr-0 md:mr-2 h-4 w-4" /> <span className="hidden md:inline">Gallery</span>
                  </Link>
                </Button>
              </motion.div>
            )}
            <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.97 }}>
              <Button variant="ghost" asChild className="text-[#bfa14a] hover:bg-[#bfa14a]/10 font-medium">
                <Link href="/dashboard/networks">
                  <Network className="mr-0 md:mr-2 h-4 w-4" /> <span className="hidden md:inline">Networks</span>
                </Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.97 }}>
              <Button variant="ghost" asChild className="text-[#bfa14a] hover:bg-[#bfa14a]/10 font-medium">
                <Link href="/dashboard/customizer">
                  <Palette className="mr-0 md:mr-2 h-4 w-4" /> <span className="hidden md:inline">AI Customizer</span>
                </Link>
              </Button>
            </motion.div>
            {isBusinessUser && (
              <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.97 }}>
                <Button variant="ghost" asChild className="text-[#bfa14a] hover:bg-[#bfa14a]/10 font-medium">
                  <Link href="/dashboard/reviews">
                    <Star className="mr-0 md:mr-2 h-4 w-4" /> <span className="hidden md:inline">Reviews</span>
                  </Link>
                </Button>
              </motion.div>
            )}
            {user && (
              <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.97 }}>
                <Button variant="ghost" onClick={toggleChat} className="text-[#bfa14a] hover:bg-[#bfa14a]/10 font-medium relative px-2 md:px-3">
                  <MessageSquare className="h-5 w-5 md:mr-0" /> 
                  <span className="hidden md:inline ml-2">Chat</span>
                  {totalUnreadMessages > 0 && !isChatOpen && (
                    <Badge variant="destructive" className="absolute -top-1 -right-1 md:top-1 md:right-1 h-4 min-w-[1rem] px-1 py-0.5 text-xs leading-tight flex items-center justify-center">
                      {totalUnreadMessages > 9 ? '9+' : totalUnreadMessages}
                    </Badge>
                  )}
                </Button>
              </motion.div>
            )}
            <AuthNavMenu />
          </nav>
        </motion.div>
      </header>
      <div className="flex flex-1">
        <AnimatePresence mode="wait">
          <motion.main
            key={isChatOpen && user ? 'with-chat' : 'no-chat'}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={`flex-1 container py-6 md:py-10 bg-white/20 backdrop-blur-xl rounded-3xl shadow-xl mt-6 mb-6 ${isChatOpen && user ? 'pr-0 md:pr-[21rem]' : 'pr-0'}`}
            style={{ boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.18)' }}
          >
            {children}
          </motion.main>
        </AnimatePresence>
        {user && <ChatSidebar />}
      </div>
      <footer className="py-6 md:px-8 md:py-0 border-t bg-white/10 backdrop-blur-lg rounded-t-2xl shadow-inner">
        <div className="container flex flex-col items-center justify-center gap-4 h-20 md:h-24 md:flex-row">
          <p className="text-balance text-center text-sm leading-loose text-[#bfa14a]/80 md:text-left font-headline">
            © {new Date().getFullYear()} Sparkle Studio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
