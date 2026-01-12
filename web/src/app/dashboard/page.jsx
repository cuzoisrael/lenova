"use client";

import { useState } from "react";
import {
  BookOpen,
  Clock,
  Award,
  TrendingUp,
  MessageSquare,
  Briefcase,
  User,
  Settings,
  Bell,
  Play,
  CheckCircle,
} from "lucide-react";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = [
    {
      label: "Courses Enrolled",
      value: "3",
      icon: BookOpen,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Hours Learned",
      value: "127",
      icon: Clock,
      color: "from-green-500 to-emerald-500",
    },
    {
      label: "Certificates",
      value: "2",
      icon: Award,
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Progress",
      value: "67%",
      icon: TrendingUp,
      color: "from-orange-500 to-red-500",
    },
  ];

  const enrolledCourses = [
    {
      id: 1,
      title: "Full Stack Web Development",
      instructor: "Dr. Adewale Yusuf",
      progress: 45,
      nextLesson: "Advanced React Patterns",
      thumbnail:
        "https://res.cloudinary.com/talentql-inc/image/upload/v1693385554/mobile_content_Card_ct4ur4.png",
      timeSpent: "32 hours",
      completedLessons: 18,
      totalLessons: 40,
    },
    {
      id: 2,
      title: "Data Analysis with Python",
      instructor: "Prof. Chinwe Okoro",
      progress: 78,
      nextLesson: "Statistical Analysis",
      thumbnail:
        "https://blog.altschoolafrica.com/wp-content/uploads/2025/07/Product-Management-copy.jpg",
      timeSpent: "56 hours",
      completedLessons: 28,
      totalLessons: 36,
    },
    {
      id: 3,
      title: "Product Management Essentials",
      instructor: "Tunde Adeleke",
      progress: 92,
      nextLesson: "Final Project Submission",
      thumbnail:
        "https://blog.altschoolafrica.com/wp-content/uploads/2025/06/Remote-Work-copy-1.jpg",
      timeSpent: "39 hours",
      completedLessons: 22,
      totalLessons: 24,
    },
  ];

  const recentActivity = [
    {
      type: "completed",
      text: 'Completed "Introduction to APIs"',
      time: "2 hours ago",
      course: "Full Stack Web Development",
    },
    {
      type: "feedback",
      text: 'Left feedback on "Data Visualization Module"',
      time: "1 day ago",
      course: "Data Analysis with Python",
    },
    {
      type: "certificate",
      text: 'Earned certificate for "Product Management Essentials"',
      time: "3 days ago",
      course: "Product Management",
    },
    {
      type: "apprenticeship",
      text: "Applied for apprenticeship at TechCorp Nigeria",
      time: "5 days ago",
      course: null,
    },
  ];

  const recommendations = [
    {
      id: 4,
      title: "Mobile App Development",
      school: "Engineering",
      rating: 4.7,
    },
    {
      id: 5,
      title: "Digital Marketing Mastery",
      school: "Creative Economy",
      rating: 4.6,
    },
    { id: 6, title: "Financial Analysis", school: "Business", rating: 4.8 },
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
                <h1 className="text-2xl font-bold text-gray-900">LearnOva</h1>
                <p className="text-xs text-gray-600">Student Dashboard</p>
              </div>
            </a>
            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-gray-100 rounded-full">
                <Bell className="w-6 h-6 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <a
                href="/profile"
                className="flex items-center gap-3 bg-gray-100 rounded-full px-4 py-2 hover:bg-gray-200 transition-all"
              >
                <User className="w-5 h-5 text-gray-700" />
                <span className="font-medium text-gray-900">
                  Chioma Adeleke
                </span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, Chioma! 👋</h1>
          <p className="text-purple-100">
            You're making great progress. Keep learning!
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center mb-4`}
              >
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {stat.value}
              </div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-200">
          {["overview", "courses", "apprenticeships", "feedback"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 font-semibold capitalize border-b-2 transition-all ${
                activeTab === tab
                  ? "border-purple-600 text-purple-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {activeTab === "overview" && (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Continue Learning
                </h2>
                <div className="space-y-6">
                  {enrolledCourses.map((course) => (
                    <div
                      key={course.id}
                      className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all"
                    >
                      <div className="flex flex-col md:flex-row">
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-full md:w-48 h-32 object-cover"
                        />
                        <div className="p-6 flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 mb-1">
                                {course.title}
                              </h3>
                              <p className="text-sm text-gray-600">
                                by {course.instructor}
                              </p>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-purple-600">
                                {course.progress}%
                              </div>
                              <div className="text-xs text-gray-500">
                                Complete
                              </div>
                            </div>
                          </div>

                          <div className="bg-gray-200 h-2 rounded-full mb-4">
                            <div
                              className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full"
                              style={{ width: `${course.progress}%` }}
                            ></div>
                          </div>

                          <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                            <span>
                              {course.completedLessons} of {course.totalLessons}{" "}
                              lessons
                            </span>
                            <span>{course.timeSpent} spent</span>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="text-sm text-gray-600">
                              Next:{" "}
                              <span className="font-semibold text-gray-900">
                                {course.nextLesson}
                              </span>
                            </div>
                            <a
                              href={`/courses/${course.id}/learn`}
                              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all flex items-center gap-2"
                            >
                              <Play className="w-4 h-4" />
                              Continue
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Recommended for You
                  </h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    {recommendations.map((course) => (
                      <a key={course.id} href={`/courses/${course.id}`}>
                        <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer">
                          <div className="text-sm text-purple-600 font-semibold mb-2">
                            {course.school}
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 mb-2">
                            {course.title}
                          </h3>
                          <div className="flex items-center gap-1 text-sm text-gray-600">
                            <Award className="w-4 h-4 text-yellow-400" />
                            <span>{course.rating} rating</span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === "courses" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    My Courses
                  </h2>
                  <a
                    href="/courses"
                    className="text-purple-600 font-semibold hover:text-purple-700"
                  >
                    Browse More Courses
                  </a>
                </div>
                <div className="space-y-4">
                  {enrolledCourses.map((course) => (
                    <div
                      key={course.id}
                      className="bg-white rounded-xl p-6 shadow-sm"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-900">
                          {course.title}
                        </h3>
                        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">
                          {course.progress}% Complete
                        </span>
                      </div>
                      <div className="flex items-center gap-6 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4" />
                          <span>
                            {course.completedLessons}/{course.totalLessons}{" "}
                            lessons
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{course.timeSpent}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "apprenticeships" && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Apprenticeship Opportunities
                </h2>
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-8 text-center mb-6">
                  <Briefcase className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Ready for Real-World Experience?
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Apply for apprenticeships with top companies across Africa
                  </p>
                  <a
                    href="/apprenticeships"
                    className="inline-block bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
                  >
                    Browse Apprenticeships
                  </a>
                </div>
              </div>
            )}

            {activeTab === "feedback" && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Course Feedback
                </h2>
                <div className="bg-white rounded-xl p-8 text-center">
                  <MessageSquare className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Share Your Experience
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Help us improve by sharing feedback on your courses
                  </p>
                  <a
                    href="/feedback"
                    className="inline-block bg-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
                  >
                    Give Feedback
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Recent Activity
              </h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex gap-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                        activity.type === "completed"
                          ? "bg-green-500"
                          : activity.type === "feedback"
                            ? "bg-blue-500"
                            : activity.type === "certificate"
                              ? "bg-purple-500"
                              : "bg-orange-500"
                      }`}
                    ></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.text}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <a
                  href="/jobs"
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all"
                >
                  <Briefcase className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-medium text-gray-900">
                    Browse Job Board
                  </span>
                </a>
                <a
                  href="/certificates"
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all"
                >
                  <Award className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-medium text-gray-900">
                    View Certificates
                  </span>
                </a>
                <a
                  href="/settings"
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all"
                >
                  <Settings className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-medium text-gray-900">
                    Account Settings
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
