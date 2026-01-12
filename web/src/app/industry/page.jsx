"use client";

import { useState } from "react";
import {
  Building2,
  Users,
  TrendingUp,
  Award,
  Search,
  Filter,
  MapPin,
  Briefcase,
  Star,
  GraduationCap,
} from "lucide-react";

export default function IndustryPortalPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSkill, setSelectedSkill] = useState("all");

  const stats = [
    { label: "Graduates Ready", value: "2,500+", icon: GraduationCap },
    { label: "Companies Hiring", value: "100+", icon: Building2 },
    { label: "Successful Placements", value: "1,850+", icon: TrendingUp },
    { label: "Average Rating", value: "4.7/5", icon: Star },
  ];

  const skills = [
    "All Skills",
    "Software Development",
    "Data Analysis",
    "Product Management",
    "Digital Marketing",
    "Business Analysis",
  ];

  const graduates = [
    {
      id: 1,
      name: "Adaeze Nwosu",
      photo:
        "https://res.cloudinary.com/talentql-inc/image/upload/v1756969553/eworld_cy0ul0.png",
      skill: "Full Stack Developer",
      location: "Lagos, Nigeria",
      rating: 4.9,
      courses: ["Full Stack Web Development", "Mobile App Development"],
      apprenticeships: "Completed 6-month apprenticeship at TechHub Nigeria",
      portfolio: "Built 5 production-ready web applications",
      availability: "Available Immediately",
    },
    {
      id: 2,
      name: "Chukwudi Okafor",
      photo:
        "https://res.cloudinary.com/talentql-inc/image/upload/v1756969553/david_nij719.png",
      skill: "Data Analyst",
      location: "Abuja, Nigeria",
      rating: 4.8,
      courses: ["Data Analysis with Python", "Business Intelligence"],
      apprenticeships: "Completed 8-month apprenticeship at DataCorp Africa",
      portfolio: "Delivered insights for 10+ business projects",
      availability: "Available in 2 weeks",
    },
    {
      id: 3,
      name: "Fatima Ibrahim",
      photo:
        "https://res.cloudinary.com/talentql-inc/image/upload/v1756969552/praise_j7nidx.png",
      skill: "Product Manager",
      location: "Kano, Nigeria",
      rating: 4.7,
      courses: ["Product Management Essentials", "Agile & Scrum"],
      apprenticeships: "Completed 4-month apprenticeship at InnovateLabs",
      portfolio: "Launched 3 successful product features",
      availability: "Available Immediately",
    },
    {
      id: 4,
      name: "Emeka Obi",
      photo:
        "https://res.cloudinary.com/talentql-inc/image/upload/v1756969553/thony_qkec6o.png",
      skill: "Digital Marketer",
      location: "Port Harcourt, Nigeria",
      rating: 4.9,
      courses: ["Digital Marketing Mastery", "Content Creation"],
      apprenticeships: "Completed 5-month apprenticeship at BrandBoost",
      portfolio: "Grew social media presence by 300% for 4 brands",
      availability: "Available in 1 month",
    },
  ];

  const filteredGraduates = graduates.filter((grad) => {
    const matchesSearch =
      grad.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      grad.skill.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSkill =
      selectedSkill === "all" ||
      selectedSkill === "All Skills" ||
      grad.skill.includes(selectedSkill);
    return matchesSearch && matchesSkill;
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
                <p className="text-xs text-gray-600">Industry Portal</p>
              </div>
            </a>
            <div className="flex items-center gap-4">
              <a
                href="/industry/post-job"
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all"
              >
                Post a Job
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Hire Africa's Top Talent
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Connect with job-ready graduates who have completed world-class
              training and real-world apprenticeships
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#graduates"
                className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all text-center"
              >
                Browse Graduates
              </a>
              <a
                href="/industry/partner"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all text-center"
              >
                Become a Partner
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-4 rounded-2xl">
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

      {/* Why Hire Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why Hire from LearnOva?
          </h2>
          <p className="text-xl text-gray-600">
            Our graduates are trained, tested, and ready to excel
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="bg-purple-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
              <Award className="w-7 h-7 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Industry-Ready Skills
            </h3>
            <p className="text-gray-600">
              Graduates complete comprehensive courses covering the latest
              technologies and best practices
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
              <Briefcase className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Real Experience
            </h3>
            <p className="text-gray-600">
              All graduates complete apprenticeships with real companies,
              building practical skills
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
              <Users className="w-7 h-7 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Verified Talent
            </h3>
            <p className="text-gray-600">
              Every graduate is rated by instructors, peers, and apprenticeship
              supervisors
            </p>
          </div>
        </div>
      </section>

      {/* Graduates Section */}
      <section
        id="graduates"
        className="bg-gradient-to-br from-gray-50 to-gray-100 py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Available Graduates
            </h2>

            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 bg-white rounded-xl p-2 flex items-center gap-3 shadow-sm">
                <Search className="w-5 h-5 text-gray-400 ml-2" />
                <input
                  type="text"
                  placeholder="Search by name or skill..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 px-2 py-2 outline-none"
                />
              </div>
              <div className="flex items-center gap-4">
                <Filter className="w-5 h-5 text-gray-500" />
                <select
                  value={selectedSkill}
                  onChange={(e) => setSelectedSkill(e.target.value)}
                  className="bg-white rounded-xl px-4 py-3 shadow-sm outline-none cursor-pointer"
                >
                  {skills.map((skill) => (
                    <option
                      key={skill}
                      value={skill === "All Skills" ? "all" : skill}
                    >
                      {skill}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <p className="text-gray-600">
              Showing{" "}
              <span className="font-semibold text-gray-900">
                {filteredGraduates.length}
              </span>{" "}
              available graduates
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredGraduates.map((graduate) => (
              <div
                key={graduate.id}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {graduate.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {graduate.name}
                    </h3>
                    <p className="text-purple-600 font-semibold mb-2">
                      {graduate.skill}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{graduate.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-gray-900">
                          {graduate.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                    {graduate.availability}
                  </span>
                </div>

                <div className="space-y-3 mb-4">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">
                      Completed Courses:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {graduate.courses.map((course, idx) => (
                        <span
                          key={idx}
                          className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-xs"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-1">
                      Experience:
                    </h4>
                    <p className="text-sm text-gray-600">
                      {graduate.apprenticeships}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-1">
                      Portfolio:
                    </h4>
                    <p className="text-sm text-gray-600">
                      {graduate.portfolio}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <a
                    href={`/industry/graduates/${graduate.id}`}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all text-center"
                  >
                    View Full Profile
                  </a>
                  <button className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-full font-semibold hover:border-gray-400 transition-all">
                    Save
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Build Your Team?</h2>
          <p className="text-xl mb-8 text-purple-100">
            Post your job openings and connect with top talent today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/industry/post-job"
              className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all"
            >
              Post a Job Opening
            </a>
            <a
              href="/industry/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
