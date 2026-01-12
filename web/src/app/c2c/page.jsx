"use client";

import {
  GraduationCap,
  Briefcase,
  TrendingUp,
  Users,
  Award,
  Target,
  BookOpen,
  Rocket,
} from "lucide-react";

export default function C2CPage() {
  const pillars = [
    {
      icon: BookOpen,
      title: "Learn",
      description: "Master in-demand skills through our comprehensive courses",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Users,
      title: "Apprentice",
      description: "Gain real-world experience with top African companies",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Briefcase,
      title: "Work",
      description: "Secure meaningful employment with our industry partners",
      color: "from-purple-500 to-pink-500",
    },
  ];

  const outcomes = [
    { label: "Skills Mastery", value: "100%", icon: GraduationCap },
    { label: "Employment Rate", value: "95%", icon: Briefcase },
    { label: "Career Growth", value: "3x", icon: TrendingUp },
    { label: "Network Reach", value: "100+", icon: Users },
  ];

  const journey = [
    {
      phase: "Phase 1: Foundation",
      duration: "0-3 months",
      activities: [
        "Choose your career path",
        "Complete foundational courses",
        "Build your first portfolio projects",
        "Join community of learners",
      ],
    },
    {
      phase: "Phase 2: Specialization",
      duration: "3-9 months",
      activities: [
        "Advanced skill development",
        "Industry certifications",
        "Capstone projects",
        "Mock interviews & career prep",
      ],
    },
    {
      phase: "Phase 3: Apprenticeship",
      duration: "9-15 months",
      activities: [
        "Apply for apprenticeships",
        "Work with real companies",
        "Earn stipend while learning",
        "Build professional network",
      ],
    },
    {
      phase: "Phase 4: Employment",
      duration: "15+ months",
      activities: [
        "Job placement support",
        "Full-time employment",
        "Continuous learning",
        "Career advancement",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <a href="/" className="flex items-center gap-3">
              <img
                src="https://thetribe.com.ng/wp-content/uploads/2020/05/cropped-tribe-logo-32x32.jpeg"
                alt="Tribe Africa Logo"
                className="w-10 h-10"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  C2C Program
                </h1>
                <p className="text-xs text-gray-600">Campus to Corporate</p>
              </div>
            </a>
            <a
              href="/courses"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all"
            >
              Join C2C
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-900 to-pink-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Campus to Corporate (C2C)
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Your Journey from Campus to Corporate Success
            </h1>
            <p className="text-2xl text-purple-100 mb-8">
              A structured pathway that transforms students into job-ready
              professionals through education, apprenticeship, and employment
            </p>
            <img
              src="https://ucarecdn.com/256960a7-ce8a-4109-8711-00a7782f039d/-/format/auto/"
              alt="C2C Program - Hamilton Gabriel"
              className="rounded-2xl shadow-2xl w-full mb-8"
            />
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              The Challenge
            </h2>
            <p className="text-xl text-gray-600 mb-4">
              Millions of African graduates leave university without:
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-red-500 text-2xl">•</span>
                <span>Practical skills employers actually need</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 text-2xl">•</span>
                <span>Real-world work experience</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 text-2xl">•</span>
                <span>Professional networks and connections</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 text-2xl">•</span>
                <span>Clear pathways to employment</span>
              </li>
            </ul>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8">
            <div className="text-6xl font-bold text-red-600 mb-4">33%</div>
            <p className="text-xl text-gray-700">
              Youth unemployment rate in Africa - one of the highest in the
              world
            </p>
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              The C2C Solution
            </h2>
            <p className="text-xl text-gray-600">
              A proven three-pillar approach to career success
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-lg">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${pillar.color} flex items-center justify-center mb-6`}
                >
                  <pillar.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {pillar.title}
                </h3>
                <p className="text-gray-600">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Proven Results
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {outcomes.map((outcome, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-4 rounded-2xl">
                    <outcome.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {outcome.value}
                </div>
                <div className="text-gray-600">{outcome.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Your C2C Journey
          </h2>
          <p className="text-xl text-gray-600">
            A clear, step-by-step path from where you are to where you want to
            be
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {journey.map((phase, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {phase.phase}
                  </h3>
                  <p className="text-sm text-gray-600">{phase.duration}</p>
                </div>
              </div>
              <ul className="space-y-3">
                {phase.activities.map((activity, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <span className="text-purple-500 mt-1">✓</span>
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Success Stories */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              C2C Success Stories
            </h2>
            <p className="text-xl text-gray-600">Real people, real results</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Chioma A.",
                role: "Software Engineer at Flutterwave",
                story:
                  "Went from campus graduate to senior developer in 18 months through C2C",
              },
              {
                name: "Emmanuel O.",
                role: "Product Manager at Paystack",
                story:
                  "C2C apprenticeship led to full-time role at one of Africa's top fintech companies",
              },
              {
                name: "Fatima I.",
                role: "Data Analyst at Microsoft Nigeria",
                story:
                  "Learned data science, completed apprenticeship, now working at Microsoft",
              },
            ].map((story, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {story.name[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{story.name}</h3>
                    <p className="text-sm text-purple-600">{story.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{story.story}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Rocket className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4">
            Ready to Start Your C2C Journey?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Join thousands of African youth transforming their careers through
            C2C
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/courses"
              className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all"
            >
              Explore Courses
            </a>
            <a
              href="/dashboard"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all"
            >
              Get Started
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
