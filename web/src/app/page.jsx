"use client";

import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Users,
  Award,
  TrendingUp,
  Globe,
} from "lucide-react";

export default function HomePage() {
  const stats = [
    { label: "Active Learners", value: "10,000+", icon: Users },
    { label: "Courses Available", value: "50+", icon: BookOpen },
    { label: "Jobs Awarded", value: "2,500+", icon: Briefcase },
    { label: "Industry Partners", value: "100+", icon: Award },
  ];

  const programs = [
    {
      title: "Nano-Diploma",
      duration: "4-8 weeks",
      format: "Self-paced",
      description:
        "Master a focused skill with flexible learning. Perfect for quick upskilling.",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Professional Diploma",
      duration: "12 months",
      format: "Live + Recorded",
      description:
        "Comprehensive training with mentorship. Transform your career path.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Apprenticeship",
      duration: "6-12 months",
      format: "On-site + Remote",
      description:
        "Hands-on industry experience. Build real-world skills with top companies.",
      color: "from-green-500 to-emerald-500",
    },
  ];

  const features = [
    {
      icon: BookOpen,
      title: "World-Class Learning",
      description:
        "Access courses designed by industry experts across Engineering, Data, Product, Creative Economy, and Business.",
    },
    {
      icon: Users,
      title: "Student Feedback System",
      description:
        "Your voice matters. Rate courses, share experiences, and help shape the learning journey.",
    },
    {
      icon: Briefcase,
      title: "Apprenticeship Programs",
      description:
        "Bridge the gap between learning and earning with structured apprenticeships.",
    },
    {
      icon: TrendingUp,
      title: "Job-Ready Squad",
      description:
        "Get career coaching, resume reviews, and interview prep to land your dream job.",
    },
    {
      icon: Award,
      title: "Industry Portal",
      description:
        "Connect directly with companies looking to hire skilled African talent.",
    },
    {
      icon: Globe,
      title: "Global Recognition",
      description:
        "Earn certificates recognized by employers across Africa and beyond.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF6EA] via-[#F3F2F1] to-[#DCEBFF]">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img
                src="https://thetribe.com.ng/wp-content/uploads/2020/05/cropped-tribe-logo-32x32.jpeg"
                alt="Tribe Africa Logo"
                className="w-10 h-10"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">LearnOva</h1>
                <p className="text-xs text-gray-600">by The Tribe Africa</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a
                href="/courses"
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                Courses
              </a>
              <a
                href="/apprenticeships"
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                Apprenticeships
              </a>
              <a
                href="/nextgensummit"
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                NextGenSummit
              </a>
              <a
                href="/c2c"
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                C2C
              </a>
              <a
                href="/thetribe"
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                TheTribe
              </a>
              <a
                href="/she"
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                SHE
              </a>
              <a
                href="/industry"
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                For Employers
              </a>
              <a
                href="/dashboard"
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all"
              >
                Dashboard
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Campus to Corporate (C2C) Program
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Empowering Africa's{" "}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Next Generation
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Transform your future with world-class education, real
              apprenticeships, and direct connections to top employers across
              Africa. Led by Hamilton Gabriel and The Tribe Africa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/courses"
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                Explore Courses
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="/c2c"
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold hover:border-gray-400 transition-all text-center"
              >
                Learn About C2C
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-2 shadow-2xl">
              <img
                src="https://ucarecdn.com/9ca7a6d3-27a1-4b25-acb2-1a25a25877ab/-/format/auto/"
                alt="Hamilton Gabriel mentoring students at The Tribe Africa"
                className="rounded-2xl w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl max-w-xs">
              <p className="text-sm text-gray-600 mb-2">Founded by</p>
              <p className="text-xl font-bold text-gray-900">
                Hamilton Gabriel
              </p>
              <p className="text-sm text-purple-600">
                Founder & Executive Director
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white/60 backdrop-blur-sm py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-4 rounded-2xl">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your Path
          </h2>
          <p className="text-xl text-gray-600">
            Flexible programs designed for every stage of your journey
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all"
            >
              <div
                className={`h-2 w-20 rounded-full bg-gradient-to-r ${program.color} mb-6`}
              ></div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {program.title}
              </h3>
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <span className="bg-gray-100 px-3 py-1 rounded-full">
                  {program.duration}
                </span>
                <span className="bg-gray-100 px-3 py-1 rounded-full">
                  {program.format}
                </span>
              </div>
              <p className="text-gray-600 mb-6">{program.description}</p>
              <a
                href="/courses"
                className={`inline-flex items-center gap-2 font-semibold bg-gradient-to-r ${program.color} bg-clip-text text-transparent hover:gap-3 transition-all`}
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gradient-to-br from-purple-900 to-pink-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why LearnOva?</h2>
            <p className="text-xl text-purple-200">
              Everything you need to succeed in one platform
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all"
              >
                <div className="bg-white/20 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-purple-200">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Transform Your Future?
          </h2>
          <p className="text-xl mb-8 text-purple-100">
            Join thousands of African youth building successful careers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/courses"
              className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all"
            >
              Start Learning Today
            </a>
            <a
              href="/industry"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all"
            >
              Hire Our Graduates
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img
                  src="https://thetribe.com.ng/wp-content/uploads/2020/05/cropped-tribe-logo-32x32.jpeg"
                  alt="Tribe Africa"
                  className="w-8 h-8"
                />
                <span className="text-xl font-bold">LearnOva</span>
              </div>
              <p className="text-gray-400">
                Empowering Africa's Next Generation
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Programs</h4>
              <div className="space-y-2 text-gray-400">
                <div>
                  <a href="/courses">Courses</a>
                </div>
                <div>
                  <a href="/apprenticeships">Apprenticeships</a>
                </div>
                <div>
                  <a href="/certifications">Certifications</a>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Community</h4>
              <div className="space-y-2 text-gray-400">
                <div>
                  <a href="/jobs">Job Board</a>
                </div>
                <div>
                  <a href="/feedback">Student Feedback</a>
                </div>
                <div>
                  <a href="/mentorship">Mentorship</a>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <div className="space-y-2 text-gray-400">
                <div>
                  <a href="/about">About Us</a>
                </div>
                <div>
                  <a href="/industry">For Employers</a>
                </div>
                <div>
                  <a href="/contact">Contact</a>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>
              © 2025 The Tribe Africa. All rights reserved. | Launching after
              Next Generation Summit 2026
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
