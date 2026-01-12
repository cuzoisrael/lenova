"use client";

import {
  Calendar,
  MapPin,
  Users,
  Award,
  TrendingUp,
  Heart,
  Video,
  BookOpen,
} from "lucide-react";

export default function NextGenSummitPage() {
  const summitStats = [
    { label: "Participants Expected", value: "5,000+", icon: Users },
    { label: "Scholarships", value: "200+", icon: Award },
    { label: "Jobs to Award", value: "500+", icon: TrendingUp },
    { label: "Volunteer Hours", value: "10,000+", icon: Heart },
  ];

  const speakers = [
    {
      name: "Hamilton Gabriel",
      title: "Founder & Executive Director, The Tribe Africa",
      image:
        "https://ucarecdn.com/50db99ed-568f-45c2-bf76-914db8cbc4b5/-/format/auto/",
      topic: "Purpose-Driven Leadership in the African Marketplace",
    },
    {
      name: "Dr. Dayo Benjamins-Laniyi",
      title: "Board Chairperson, Tribe Africa",
      image:
        "https://ucarecdn.com/6f3ff39e-7ff4-4d11-8ca1-c7be6a8aaf0c/-/format/auto/",
      topic: "Empowering Women in Business & Ministry",
    },
  ];

  const agenda = [
    {
      time: "9:00 AM",
      title: "Registration & Networking",
      description: "Meet fellow participants and collect your summit materials",
    },
    {
      time: "10:00 AM",
      title: "Opening Keynote",
      description:
        'Hamilton Gabriel on "Opening Doors for the Next Generation"',
    },
    {
      time: "11:30 AM",
      title: "Leadership Masterclass",
      description: "Practical strategies for stepping into a new season",
    },
    {
      time: "1:00 PM",
      title: "Lunch & Networking",
      description: "Connect with business leaders and potential employers",
    },
    {
      time: "2:30 PM",
      title: "Career Acceleration Workshop",
      description: "How to become a 10X career professional",
    },
    {
      time: "4:00 PM",
      title: "Job Fair & Recruitment",
      description: "Meet with top companies hiring African talent",
    },
    {
      time: "6:00 PM",
      title: "Closing Session & Awards",
      description: "Scholarship announcements and job awards",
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
                  Next Generation Summit
                </h1>
                <p className="text-xs text-gray-600">2026</p>
              </div>
            </a>
            <a
              href="/nextgensummit/register"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all"
            >
              Register Now
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-900 via-purple-800 to-pink-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Next Generation Summit 2026
            </h1>
            <p className="text-2xl text-purple-100 mb-8">
              Opening Doors for the Next Generation of Business and Career
              Leaders in Africa
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="flex items-center justify-center gap-3">
                  <Calendar className="w-8 h-8" />
                  <div className="text-left">
                    <div className="text-sm text-purple-200">Date</div>
                    <div className="text-xl font-bold">June 20, 2026</div>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <MapPin className="w-8 h-8" />
                  <div className="text-left">
                    <div className="text-sm text-purple-200">Location</div>
                    <div className="text-xl font-bold">Abuja, Nigeria</div>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <Users className="w-8 h-8" />
                  <div className="text-left">
                    <div className="text-sm text-purple-200">Capacity</div>
                    <div className="text-xl font-bold">5,000 Seats</div>
                  </div>
                </div>
              </div>
            </div>

            <img
              src="https://ucarecdn.com/8a92126f-27cd-4a6e-abf7-b41c07a4fe63/-/format/auto/"
              alt="Next Generation Summit - Opening Doors"
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why This Summit Matters Now
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The current generation of young professionals and entrepreneurs is
            navigating an increasingly complex environment. This summit provides
            timely solutions, equipping participants to navigate career growth,
            build scalable businesses, and lead with conviction in increasingly
            competitive spaces.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {summitStats.map((stat, index) => (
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

      {/* Speakers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Speakers
          </h2>
          <p className="text-xl text-gray-600">
            Learn from proven marketplace leaders
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {speakers.map((speaker, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src={speaker.image}
                alt={speaker.name}
                className="w-full h-64 object-cover rounded-xl mb-6"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {speaker.name}
              </h3>
              <p className="text-purple-600 font-semibold mb-4">
                {speaker.title}
              </p>
              <p className="text-gray-600">{speaker.topic}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Agenda */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Summit Agenda
            </h2>
            <p className="text-xl text-gray-600">
              A full day of learning, networking, and opportunities
            </p>
          </div>
          <div className="max-w-4xl mx-auto space-y-4">
            {agenda.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-6">
                  <div className="bg-purple-100 text-purple-700 px-4 py-2 rounded-xl font-bold min-w-[120px] text-center">
                    {item.time}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Goals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Long-Term Impact Goals
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
              <Users className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Develop Marketplace Leaders
            </h3>
            <p className="text-gray-600">
              Build a pipeline of Christian leaders who occupy decision-making
              positions across key sectors
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="bg-purple-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
              <BookOpen className="w-7 h-7 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Close Capability Gaps
            </h3>
            <p className="text-gray-600">
              Systematically address skill, mindset, and execution gaps that
              limit growth
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
              <Award className="w-7 h-7 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Faith-Work Integration
            </h3>
            <p className="text-gray-600">
              Normalize the integration of faith, ethics, and professional
              excellence
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Get Involved</h2>
          <p className="text-xl text-purple-100 mb-8">
            Be part of the movement shaping Africa's next generation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/nextgensummit/register"
              className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all"
            >
              Register as Participant
            </a>
            <a
              href="/nextgensummit/volunteer"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all"
            >
              Become a Volunteer
            </a>
            <a
              href="/nextgensummit/sponsor"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all"
            >
              Become a Door Opener
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
