"use client";
import { motion } from "framer-motion";

import {
  ArrowRight,
  Code,
  Github,
  Layers,
  Lock,
  MessageSquare,
  Package,
  Radio,
  Rocket,
  Shield,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Alert, AlertDescription } from "./ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
export default function ShowcasePage() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const router = useRouter();
  const packages = [
    {
      name: "Next.js 16",
      version: "16.0.3",
      description: "Latest React framework with App Router",
      icon: Rocket,
      color:
        "from-slate-400 to-slate-600 dark:from-slate-600 dark:to-slate-800",
    },
    {
      name: "Socket.IO",
      version: "4.8.1",
      description: "Real-time bidirectional event-based communication",
      icon: Radio,
      color:
        "from-green-400 to-emerald-600 dark:from-green-600 dark:to-emerald-800",
    },
    {
      name: "NextAuth.js",
      version: "4.24.13",
      description: "Complete authentication solution",
      icon: Lock,
      color:
        "from-purple-400 to-indigo-600 dark:from-purple-600 dark:to-indigo-800",
    },
    {
      name: "Framer Motion",
      version: "12.23.24",
      description: "Production-ready animations",
      icon: Sparkles,
      color: "from-pink-400 to-rose-600 dark:from-pink-600 dark:to-rose-800",
    },
    {
      name: "Radix UI",
      version: "Latest",
      description: "Accessible component primitives",
      icon: Layers,
      color: "from-blue-400 to-cyan-600 dark:from-blue-600 dark:to-cyan-800",
    },
    {
      name: "Tailwind CSS",
      version: "4.0",
      description: "Utility-first CSS framework",
      icon: Code,
      color: "from-teal-400 to-green-600 dark:from-teal-600 dark:to-green-800",
    },
  ];
  const features = [
    {
      icon: Radio,
      title: "Real-Time Messaging",
      description: "Instant communication powered by Socket.IO",
      color: "bg-green-500",
    },
    {
      icon: Shield,
      title: "Secure Authentication",
      description: "Protected routes with NextAuth.js",
      color: "bg-purple-500",
    },
    {
      icon: Sparkles,
      title: "Smooth Animations",
      description: "Delightful UX with Framer Motion",
      color: "bg-pink-500",
    },
    {
      icon: Users,
      title: "Multi-User Support",
      description: "Scalable chat rooms and direct messages",
      color: "bg-blue-500",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  const floatVariants = {
    initial: { y: 0 },
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-gray-900 dark:text-white overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-blue-400/20 dark:from-blue-600/10 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-400/20 dark:from-purple-600/10 to-transparent rounded-full blur-3xl"
        />
      </div>
      <div className="relative z-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-6 pt-20 pb-16"
        >
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            >
              <Alert className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20 mb-8 w-auto">
                <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <AlertDescription className="text-sm text-blue-700 dark:text-blue-300">
                  Built with Next.js 16
                </AlertDescription>
              </Alert>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent"
            >
              Real-Time Chat Application
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl text-gray-600 dark:text-slate-300 mb-12 leading-relaxed"
            >
              A modern, blazing-fast chat platform built with cutting-edge
              technologies. Experience seamless real-time communication with
              enterprise-grade features.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex gap-4 justify-center flex-wrap"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  router.push("/chat");
                }}
                className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold overflow-hidden shadow-lg"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Start Chatting
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gray-100 dark:bg-white/5 backdrop-blur-sm border border-gray-200 dark:border-white/10 rounded-xl font-semibold transition-colors flex items-center gap-2 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-white/10"
              >
                <Github className="w-5 h-5" />
                View on GitHub
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="container mx-auto px-6 py-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl font-bold text-center mb-12"
          >
            Key Features
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
              >
                <Card className="group bg-white dark:bg-white/5 backdrop-blur-sm border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20 hover:shadow-lg transition-all cursor-pointer h-full">
                  <CardHeader>
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4`}
                    >
                      <feature.icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <CardTitle className="text-xl text-gray-900 dark:text-white">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 dark:text-slate-400">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
        {/* Tech Stack */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="container mx-auto px-6 py-16"
        >
          <div className="text-center mb-12">
            <motion.div variants={itemVariants}>
              <Alert className="inline-flex items-center gap-2 bg-purple-50 dark:bg-purple-500/10 border-purple-200 dark:border-purple-500/20 mb-4 w-auto">
                <Package className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <AlertDescription className="text-sm text-purple-700 dark:text-purple-300">
                  Powered By
                </AlertDescription>
              </Alert>
            </motion.div>
            <motion.h2 variants={itemVariants} className="text-4xl font-bold">
              Technology Stack
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
                whileHover={{ y: -8 }}
                className="relative group"
              >
                <motion.div
                  animate={{
                    opacity: hoveredCard === idx ? 0.2 : 0,
                  }}
                  className={`absolute inset-0 bg-gradient-to-br ${pkg.color} rounded-2xl blur-xl`}
                />
                <Card className="relative bg-white dark:bg-white/5 backdrop-blur-sm border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20 hover:shadow-lg transition-all h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <motion.div
                        variants={floatVariants}
                        initial="initial"
                        animate={hoveredCard === idx ? "animate" : "initial"}
                        className={`p-3 bg-gradient-to-br ${pkg.color} rounded-xl`}
                      >
                        <pkg.icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <span className="text-xs text-gray-600 dark:text-slate-400 bg-gray-100 dark:bg-white/10 px-2 py-1 rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3" />v{pkg.version}
                      </span>
                    </div>
                    <CardTitle className="text-xl text-gray-900 dark:text-white">
                      {pkg.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 dark:text-slate-400 text-sm">
                      {pkg.description}
                    </CardDescription>

                    <motion.div
                      className={`mt-4 h-1 bg-gradient-to-r ${pkg.color} rounded-full`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: hoveredCard === idx ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ transformOrigin: "left" }}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-6 py-16"
        >
          <Card className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 dark:from-blue-600/10 dark:via-purple-600/10 dark:to-pink-600/10 border-gray-200 dark:border-white/10">
            <CardContent className="p-12">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                    className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent mb-2 flex items-center justify-center gap-2"
                  >
                    <TrendingUp className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                    &lt;100ms
                  </motion.div>
                  <div className="text-gray-600 dark:text-slate-400">
                    Message Latency
                  </div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                    className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent mb-2 flex items-center justify-center gap-2"
                  >
                    <Shield className="w-10 h-10 text-purple-600 dark:text-purple-400" />
                    99.9%
                  </motion.div>
                  <div className="text-gray-600 dark:text-slate-400">
                    Uptime
                  </div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
                    className="text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400 bg-clip-text text-transparent mb-2 flex items-center justify-center gap-2"
                  >
                    <Rocket className="w-10 h-10 text-green-600 dark:text-green-400" />
                    ∞
                  </motion.div>
                  <div className="text-gray-600 dark:text-slate-400">
                    Scalability
                  </div>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-6 py-20 text-center"
        >
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-6"
          >
            Ready to Experience Real-Time?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-slate-400 mb-8"
          >
            Join thousands of users already chatting
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              router.push("/chat");
            }}
            className="px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg shadow-2xl shadow-purple-500/20 flex items-center gap-2 mx-auto"
          >
            Get Started Now
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
