'use client';

import { motion } from 'framer-motion';
import {
  Recycle,
  Leaf,
  MapPin,
  Smartphone,
  Award,
  Users,
  ArrowRight,
  Sparkles,
  Sun,
  Moon,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { useAuth } from '@/components/providers/AuthProvider';
import Link from 'next/link';

const featureColorMap: Record<string, { wrapper: string; icon: string; pillBg: string; pillText: string }> = {
  emerald: {
    wrapper: 'bg-emerald-100 dark:bg-emerald-900/30',
    icon: 'text-emerald-600',
    pillBg: 'bg-emerald-50 dark:bg-emerald-900/20',
    pillText: 'text-emerald-800 dark:text-emerald-300'
  },
  blue: {
    wrapper: 'bg-blue-100 dark:bg-blue-900/30',
    icon: 'text-blue-600',
    pillBg: 'bg-blue-50 dark:bg-blue-900/20',
    pillText: 'text-blue-800 dark:text-blue-300'
  },
  yellow: {
    wrapper: 'bg-yellow-100 dark:bg-yellow-900/30',
    icon: 'text-yellow-600',
    pillBg: 'bg-yellow-50 dark:bg-yellow-900/20',
    pillText: 'text-yellow-800 dark:text-yellow-300'
  },
  green: {
    wrapper: 'bg-green-100 dark:bg-green-900/30',
    icon: 'text-green-600',
    pillBg: 'bg-green-50 dark:bg-green-900/20',
    pillText: 'text-green-800 dark:text-green-300'
  },
  purple: {
    wrapper: 'bg-purple-100 dark:bg-purple-900/30',
    icon: 'text-purple-600',
    pillBg: 'bg-purple-50 dark:bg-purple-900/20',
    pillText: 'text-purple-800 dark:text-purple-300'
  },
  teal: {
    wrapper: 'bg-teal-100 dark:bg-teal-900/30',
    icon: 'text-teal-600',
    pillBg: 'bg-teal-50 dark:bg-teal-900/20',
    pillText: 'text-teal-800 dark:text-teal-300'
  },
};

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();
  const { user } = useAuth();
  
  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-emerald-900">
      {/* Navigation */}
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-b border-emerald-200/20 dark:border-emerald-700/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                <Recycle className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Recyco
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                Features
              </Link>
              <Link href="#about" className="text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                About
              </Link>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {resolvedTheme === 'dark' ? (
                  <Sun className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                )}
              </button>
              
              {user ? (
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    Hi, {user.name}!
                  </span>
                  <Link
                    href="/dashboard"
                    className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                  >
                    Dashboard
                  </Link>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link
                    href="/login"
                    className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              ) : (
                <Menu className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700"
            >
              <div className="flex flex-col space-y-4">
                <Link href="#features" className="text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Features
                </Link>
                <Link href="#about" className="text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  About
                </Link>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Theme</span>
                  <button
                    onClick={toggleTheme}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    {resolvedTheme === 'dark' ? (
                      <Sun className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    ) : (
                      <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    )}
                  </button>
                </div>
                
                {user ? (
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                      Hi, {user.name}!
                    </p>
                    <Link
                      href="/dashboard"
                      className="block w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-2 rounded-lg text-center hover:shadow-lg transition-all duration-200"
                    >
                      Dashboard
                    </Link>
                  </div>
                ) : (
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
                    <Link
                      href="/login"
                      className="block w-full text-center text-emerald-600 dark:text-emerald-400 border border-emerald-600 dark:border-emerald-400 px-4 py-2 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                    >
                      Login
                    </Link>
                    <Link
                      href="/register"
                      className="block w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-2 rounded-lg text-center hover:shadow-lg transition-all duration-200"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center"
            initial="initial"
            animate="animate"
            variants={staggerChildren}
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center space-x-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 px-4 py-2 rounded-full text-sm font-medium mb-8"
            >
              <Sparkles className="w-4 h-4" />
              <span>Smart Waste Management for Smart Cities</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6"
            >
              <span className="block">Reduce,</span>
              <span className="block">Recycle,</span>
              <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                Renew
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8"
            >
              Transform waste management with AI-powered recycling solutions. 
              Track your impact, earn rewards, and build a sustainable future together.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6"
            >
              {!user ? (
                <>
                  <Link
                    href="/register"
                    className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    href="/login"
                    className="w-full sm:w-auto border-2 border-emerald-600 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400 px-8 py-4 rounded-xl font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all duration-200"
                  >
                    Sign In
                  </Link>
                </>
              ) : (
                <Link
                  href="/dashboard"
                  className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <span>Go to Dashboard</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              )}
            </motion.div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16 relative"
          >
            <div className="relative mx-auto max-w-4xl">
              {/* Central Green Circle with Animation */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ 
                    duration: 8, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }}
                  className="w-48 h-48 sm:w-64 sm:h-64 bg-gradient-to-br from-emerald-400 via-green-500 to-teal-600 rounded-full opacity-20 blur-xl"
                />
              </div>
              
              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-20, 20, -20] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-8 left-8 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl"
              >
                <Recycle className="w-8 h-8 text-emerald-600" />
              </motion.div>
              
              <motion.div
                animate={{ y: [20, -20, 20] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="absolute top-16 right-8 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl"
              >
                <Leaf className="w-8 h-8 text-green-600" />
              </motion.div>
              
              <motion.div
                animate={{ y: [-15, 15, -15] }}
                transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                className="absolute bottom-16 left-16 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl"
              >
                <Award className="w-8 h-8 text-yellow-600" />
              </motion.div>
              
              <motion.div
                animate={{ y: [15, -15, 15] }}
                transition={{ duration: 4, repeat: Infinity, delay: 3 }}
                className="absolute bottom-8 right-16 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl"
              >
                <Smartphone className="w-8 h-8 text-blue-600" />
              </motion.div>

              {/* Central Content */}
              <div className="relative z-10 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/20 dark:border-gray-700/20 shadow-2xl">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  What We Do
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-8">
                  We make e-waste recycling easy for a cleaner, greener future.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <Recycle className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full">
                      <span className="text-sm font-medium text-emerald-800 dark:text-emerald-300">
                        Eco-Friendly Collection
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <Award className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 px-3 py-1 rounded-full">
                      <span className="text-sm font-medium text-yellow-800 dark:text-yellow-300">
                        Fair Pricing
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-full">
                      <span className="text-sm font-medium text-blue-800 dark:text-blue-300">
                        Hassle-Free Service
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6"
            >
              Why Choose Recyco?
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
            >
              Experience the future of waste management with our comprehensive platform
            </motion.p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {/* Feature Cards */}
            {[
              {
                icon: MapPin,
                title: "Smart Location Tracking",
                description: "Find nearby recycling centers and track your pickup requests in real-time with our intelligent mapping system.",
                color: "emerald"
              },
              {
                icon: Smartphone,
                title: "Mobile-First Experience",
                description: "Seamlessly manage your recycling activities on-the-go with our intuitive mobile-optimized interface.",
                color: "blue"
              },
              {
                icon: Award,
                title: "Rewards & Gamification", 
                description: "Earn points, unlock achievements, and compete with friends while making a positive environmental impact.",
                color: "yellow"
              },
              {
                icon: Recycle,
                title: "AI-Powered Sorting",
                description: "Advanced AI technology helps identify and categorize your waste for maximum recycling efficiency.",
                color: "green"
              },
              {
                icon: Users,
                title: "Community Impact",
                description: "Join a growing community of eco-warriors and see the collective impact we're making together.",
                color: "purple"
              },
              {
                icon: Leaf,
                title: "Carbon Footprint Tracking",
                description: "Monitor your environmental impact and see how your recycling efforts contribute to a greener planet.",
                color: "teal"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 dark:border-gray-700/20 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-12 h-12 ${featureColorMap[feature.color].wrapper} rounded-xl flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-6 h-6 ${featureColorMap[feature.color].icon}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { number: "50K+", label: "Recycled Items" },
              { number: "25K+", label: "Happy Users" },
              { number: "100+", label: "Pickup Locations" },
              { number: "2M+", label: "CO2 Saved (kg)" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center"
              >
                <motion.div
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-emerald-100 text-lg">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6"
            >
              Ready to Make a Difference?
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-600 dark:text-gray-300 mb-8"
            >
              Join thousands of users who are already contributing to a cleaner, more sustainable future.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6"
            >
              {!user ? (
                <>
                  <Link
                    href="/register"
                    className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <span>Start Recycling Today</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    href="/login"
                    className="w-full sm:w-auto border-2 border-emerald-600 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400 px-8 py-4 rounded-xl font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all duration-200"
                  >
                    Sign In
                  </Link>
                </>
              ) : (
                <Link
                  href="/dashboard"
                  className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <span>Continue Your Journey</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                <Recycle className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Recyco</span>
            </div>
            <div className="text-gray-400 text-center md:text-right">
              <p>&copy; 2024 Recyco. Building a sustainable future together.</p>
              <p className="text-sm mt-1">Made with 💚 for our planet</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
