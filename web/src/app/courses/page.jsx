"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Clock,
  Users,
  Star,
  Award,
  BookOpen,
  Code,
  BarChart,
  Palette,
  Briefcase,
} from "lucide-react";

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSchool, setSelectedSchool] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch courses from API
  useEffect(() => {
    fetchCourses();
  }, [selectedSchool, selectedLevel]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedSchool !== "all") params.append("category", selectedSchool);
      if (selectedLevel !== "all") params.append("level", selectedLevel);
      if (searchTerm) params.append("search", searchTerm);

      const response = await fetch(`/api/courses/list?${params}`);
      const data = await response.json();

      if (data.success) {
        setCourses(data.courses);
      }
    } catch (error) {
      console.error("Error fetching courses:", error);
    } finally {
      setLoading(false);
    }
  };

  const schools = [
    {
      id: "engineering",
      name: "Engineering",
      icon: Code,
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "data",
      name: "Data Science",
      icon: BarChart,
      color: "from-green-500 to-emerald-500",
    },
    {
      id: "product",
      name: "Product Management",
      icon: Briefcase,
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "creative",
      name: "Creative Economy",
      icon: Palette,
      color: "from-orange-500 to-red-500",
    },
    {
      id: "business",
      name: "Business",
      icon: Award,
      color: "from-yellow-500 to-orange-500",
    },
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSchool =
      selectedSchool === "all" || course.school === selectedSchool;
    const matchesLevel =
      selectedLevel === "all" || course.level === selectedLevel;
    return matchesSearch && matchesSchool && matchesLevel;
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
                <p className="text-xs text-gray-600">Course Catalog</p>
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
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Explore Our Courses
          </h1>
          <p className="text-xl text-purple-100 mb-8">
            Choose from 50+ courses across 5 schools of excellence
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-2xl p-2 flex items-center gap-3 max-w-2xl shadow-xl">
            <Search className="w-6 h-6 text-gray-400 ml-3" />
            <input
              type="text"
              placeholder="Search for courses, skills, or instructors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-2 py-3 text-gray-900 outline-none"
            />
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Schools Filter */}
      <section className="bg-white border-b border-gray-200 sticky top-[72px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4 overflow-x-auto">
            <Filter className="w-5 h-5 text-gray-500 flex-shrink-0" />
            <button
              onClick={() => setSelectedSchool("all")}
              className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all ${
                selectedSchool === "all"
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All Schools
            </button>
            {schools.map((school) => (
              <button
                key={school.id}
                onClick={() => setSelectedSchool(school.id)}
                className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap flex items-center gap-2 transition-all ${
                  selectedSchool === school.id
                    ? `bg-gradient-to-r ${school.color} text-white`
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <school.icon className="w-4 h-4" />
                {school.name}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-4">
            <span className="text-sm text-gray-600 font-medium">Level:</span>
            <button
              onClick={() => setSelectedLevel("all")}
              className={`px-4 py-1 rounded-full text-sm font-medium ${
                selectedLevel === "all"
                  ? "bg-purple-100 text-purple-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              All Levels
            </button>
            <button
              onClick={() => setSelectedLevel("nano")}
              className={`px-4 py-1 rounded-full text-sm font-medium ${
                selectedLevel === "nano"
                  ? "bg-purple-100 text-purple-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              Nano-Diploma
            </button>
            <button
              onClick={() => setSelectedLevel("diploma")}
              className={`px-4 py-1 rounded-full text-sm font-medium ${
                selectedLevel === "diploma"
                  ? "bg-purple-100 text-purple-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              Professional Diploma
            </button>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <p className="text-gray-600">
            Showing{" "}
            <span className="font-semibold text-gray-900">
              {courses.length}
            </span>{" "}
            courses
          </p>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-sm animate-pulse"
              >
                <div className="h-48 bg-gray-200 rounded-t-2xl"></div>
                <div className="p-6 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <a key={course.id} href={`/courses/${course.id}`}>
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden group cursor-pointer">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div
                      className={`absolute top-4 right-4 bg-gradient-to-r ${course.school.color} text-white px-3 py-1 rounded-full text-xs font-semibold`}
                    >
                      {course.level === "nano"
                        ? "Nano-Diploma"
                        : "Professional Diploma"}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <course.school.icon className="w-4 h-4 text-gray-600" />
                      <span className="text-sm text-gray-600">
                        {course.school.name}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {course.description}
                    </p>

                    <div className="flex items-center gap-2 mb-4 flex-wrap">
                      {course.skills.slice(0, 3).map((skill, idx) => (
                        <span
                          key={idx}
                          className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{course.students.toLocaleString()} students</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-bold text-gray-900">
                          {course.rating}
                        </span>
                        <span className="text-gray-500 text-sm">
                          ({course.reviews})
                        </span>
                      </div>
                      <div className="text-xl font-bold text-gray-900">
                        {course.price}
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
