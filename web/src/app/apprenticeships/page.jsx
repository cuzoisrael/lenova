"use client";

import { useState } from "react";
import {
  Briefcase,
  MapPin,
  Clock,
  Building2,
  TrendingUp,
  Users,
  Filter,
  Search,
  Award,
} from "lucide-react";

export default function ApprenticeshipsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");

  const categories = [
    "All Categories",
    "Software Development",
    "Data Science",
    "Product Management",
    "Digital Marketing",
    "Business",
  ];
  const locations = [
    "All Locations",
    "Lagos",
    "Abuja",
    "Port Harcourt",
    "Kano",
    "Remote",
  ];

  const apprenticeships = [
    {
      id: 1,
      title: "Frontend Development Apprenticeship",
      company: "TechHub Nigeria",
      logo: "https://thetribe.com.ng/wp-content/uploads/elementor/thumbs/65-qyampyvjigvccqe6kqfxof4j1h1uahq3neamcuwsfc.png",
      category: "Software Development",
      location: "Lagos",
      duration: "6 months",
      stipend: "NGN 80,000/month",
      description:
        "Build real-world web applications using React, TypeScript, and modern tools",
      requirements: [
        "Completed Full Stack Web Development course",
        "Portfolio of 2+ projects",
        "Strong communication skills",
      ],
      benefits: [
        "Mentorship from senior developers",
        "Potential full-time hire",
        "Certificate of completion",
      ],
      spots: 5,
      deadline: "March 15, 2025",
    },
    {
      id: 2,
      title: "Data Analysis Apprenticeship",
      company: "DataCorp Africa",
      logo: "https://thetribe.com.ng/wp-content/uploads/elementor/thumbs/fg-qyampztdpawmocctf8uk8wvzmux7i6ttziy3u4ve94.jpg",
      category: "Data Science",
      location: "Abuja",
      duration: "8 months",
      stipend: "NGN 100,000/month",
      description:
        "Work on real business problems using Python, SQL, and data visualization tools",
      requirements: [
        "Completed Data Analysis course",
        "Strong analytical skills",
        "Excel proficiency",
      ],
      benefits: [
        "Work with Fortune 500 clients",
        "Mentorship program",
        "Job guarantee after completion",
      ],
      spots: 3,
      deadline: "March 20, 2025",
    },
    {
      id: 3,
      title: "Product Management Apprenticeship",
      company: "InnovateLabs",
      logo: "https://thetribe.com.ng/wp-content/uploads/elementor/thumbs/vb-qyamq0r7w4xwzybg9r96teng88skpvxkbnllbeu02w.jpg",
      category: "Product Management",
      location: "Remote",
      duration: "4 months",
      stipend: "NGN 90,000/month",
      description:
        "Launch real products from ideation to market with cross-functional teams",
      requirements: [
        "Product Management certification",
        "Strong communication",
        "Agile knowledge",
      ],
      benefits: [
        "Remote flexibility",
        "Portfolio building",
        "Networking opportunities",
      ],
      spots: 4,
      deadline: "March 25, 2025",
    },
    {
      id: 4,
      title: "Digital Marketing Apprenticeship",
      company: "BrandBoost Agency",
      logo: "https://thetribe.com.ng/wp-content/uploads/elementor/thumbs/kjf-qyamq1p22yz7bka349ntdwewtmnxxl1ans92soslwo.png",
      category: "Digital Marketing",
      location: "Port Harcourt",
      duration: "5 months",
      stipend: "NGN 75,000/month",
      description:
        "Manage real client campaigns across social media, SEO, and content marketing",
      requirements: [
        "Digital Marketing certification",
        "Social media experience",
        "Creative mindset",
      ],
      benefits: [
        "Client exposure",
        "Portfolio development",
        "Performance bonuses",
      ],
      spots: 6,
      deadline: "March 30, 2025",
    },
  ];

  const filteredApprenticeships = apprenticeships.filter((app) => {
    const matchesSearch =
      app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" ||
      selectedCategory === "All Categories" ||
      app.category === selectedCategory;
    const matchesLocation =
      selectedLocation === "all" ||
      selectedLocation === "All Locations" ||
      app.location === selectedLocation;
    return matchesSearch && matchesCategory && matchesLocation;
  });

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
                <h1 className="text-2xl font-bold text-gray-900">LearnOva</h1>
                <p className="text-xs text-gray-600">Apprenticeships</p>
              </div>
            </a>
            <a
              href="/dashboard"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all"
            >
              My Dashboard
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Real Experience, Real Companies
            </h1>
            <p className="text-xl text-green-100 mb-8">
              Bridge the gap between learning and earning with paid
              apprenticeships at top African companies
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <TrendingUp className="w-8 h-8 mb-3" />
                <div className="text-2xl font-bold mb-1">95%</div>
                <div className="text-green-100 text-sm">
                  Hired after completion
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <Users className="w-8 h-8 mb-3" />
                <div className="text-2xl font-bold mb-1">50+</div>
                <div className="text-green-100 text-sm">Partner companies</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <Award className="w-8 h-8 mb-3" />
                <div className="text-2xl font-bold mb-1">NGN 90k</div>
                <div className="text-green-100 text-sm">
                  Average monthly stipend
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How Apprenticeships Work
            </h2>
            <p className="text-xl text-gray-600">
              From application to full-time employment
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Complete Courses",
                desc: "Finish relevant LearnOva courses and build your portfolio",
              },
              {
                step: "2",
                title: "Apply",
                desc: "Browse opportunities and submit applications with your profile",
              },
              {
                step: "3",
                title: "Apprentice",
                desc: "Work on real projects with mentorship and earn a stipend",
              },
              {
                step: "4",
                title: "Get Hired",
                desc: "95% of apprentices receive full-time job offers",
              },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunities Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Available Opportunities
          </h2>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 bg-white rounded-xl p-2 flex items-center gap-3 shadow-sm">
              <Search className="w-5 h-5 text-gray-400 ml-2" />
              <input
                type="text"
                placeholder="Search apprenticeships..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-2 py-2 outline-none"
              />
            </div>
            <div className="flex items-center gap-4">
              <Filter className="w-5 h-5 text-gray-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-white rounded-xl px-4 py-3 shadow-sm outline-none cursor-pointer"
              >
                {categories.map((cat) => (
                  <option
                    key={cat}
                    value={cat === "All Categories" ? "all" : cat}
                  >
                    {cat}
                  </option>
                ))}
              </select>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="bg-white rounded-xl px-4 py-3 shadow-sm outline-none cursor-pointer"
              >
                {locations.map((loc) => (
                  <option
                    key={loc}
                    value={loc === "All Locations" ? "all" : loc}
                  >
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-gray-600">
            Showing{" "}
            <span className="font-semibold text-gray-900">
              {filteredApprenticeships.length}
            </span>{" "}
            opportunities
          </p>
        </div>

        <div className="space-y-6">
          {filteredApprenticeships.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-10 h-10 text-gray-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">
                        {app.title}
                      </h3>
                      <p className="text-lg text-gray-600">{app.company}</p>
                    </div>
                    <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                      {app.spots} spots left
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{app.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{app.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      <span className="font-semibold text-green-600">
                        {app.stipend}
                      </span>
                    </div>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
                      {app.category}
                    </span>
                  </div>

                  <p className="text-gray-700 mb-4">{app.description}</p>

                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">
                        Requirements:
                      </h4>
                      <ul className="space-y-1">
                        {app.requirements.slice(0, 2).map((req, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-gray-600 flex items-start gap-2"
                          >
                            <span className="text-green-500 mt-1">•</span>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">
                        Benefits:
                      </h4>
                      <ul className="space-y-1">
                        {app.benefits.slice(0, 2).map((benefit, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-gray-600 flex items-start gap-2"
                          >
                            <span className="text-purple-500 mt-1">•</span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">
                        Deadline:
                      </h4>
                      <p className="text-sm text-gray-600">{app.deadline}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <a
                      href={`/apprenticeships/${app.id}`}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
                    >
                      View Details & Apply
                    </a>
                    <button className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-full font-semibold hover:border-gray-400 transition-all">
                      Save for Later
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
