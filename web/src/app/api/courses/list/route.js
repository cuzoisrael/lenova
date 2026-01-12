import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const level = searchParams.get("level");

    // Real course catalog for LearnOva
    const courses = [
      {
        id: 1,
        title: "Full Stack Web Development Bootcamp",
        category: "Software Development",
        level: "Beginner",
        duration: "16 weeks",
        price: "Free with C2C",
        instructor: "Hamilton Gabriel & Tech Experts",
        description:
          "Master HTML, CSS, JavaScript, React, Node.js, and databases. Build real-world applications.",
        thumbnail:
          "https://ucarecdn.com/9ca7a6d3-27a1-4b25-acb2-1a25a25877ab/-/format/auto/",
        skills: ["React", "Node.js", "JavaScript", "MongoDB", "Git"],
        outcomes: [
          "Build full-stack apps",
          "Get apprenticeship",
          "Job placement",
        ],
        enrolled: 1250,
        rating: 4.8,
        reviews: 342,
      },
      {
        id: 2,
        title: "Data Science & Analytics with Python",
        category: "Data Science",
        level: "Intermediate",
        duration: "12 weeks",
        price: "Free with C2C",
        instructor: "Industry Data Scientists",
        description:
          "Learn Python, Pandas, NumPy, Machine Learning, and data visualization for real business impact.",
        thumbnail:
          "https://ucarecdn.com/256960a7-ce8a-4109-8711-00a7782f039d/-/format/auto/",
        skills: ["Python", "Pandas", "Machine Learning", "SQL", "Tableau"],
        outcomes: ["Analyze business data", "Build ML models", "Data career"],
        enrolled: 890,
        rating: 4.9,
        reviews: 201,
      },
      {
        id: 3,
        title: "Product Management Essentials",
        category: "Product Management",
        level: "Beginner",
        duration: "8 weeks",
        price: "Free with C2C",
        instructor: "Product Leaders from Top Companies",
        description:
          "Learn product strategy, user research, roadmapping, and how to launch successful products.",
        thumbnail:
          "https://ucarecdn.com/50db99ed-568f-45c2-bf76-914db8cbc4b5/-/format/auto/",
        skills: [
          "Product Strategy",
          "User Research",
          "Agile",
          "Roadmapping",
          "Analytics",
        ],
        outcomes: ["Land PM roles", "Launch products", "Lead teams"],
        enrolled: 675,
        rating: 4.7,
        reviews: 156,
      },
      {
        id: 4,
        title: "Digital Marketing & Growth Hacking",
        category: "Marketing",
        level: "Beginner",
        duration: "10 weeks",
        price: "Free with C2C",
        instructor: "Marketing Experts",
        description:
          "Master SEO, social media, content marketing, and growth strategies for African businesses.",
        thumbnail:
          "https://ucarecdn.com/6f3ff39e-7ff4-4d11-8ca1-c7be6a8aaf0c/-/format/auto/",
        skills: [
          "SEO",
          "Social Media",
          "Content Marketing",
          "Analytics",
          "Growth",
        ],
        outcomes: ["Drive growth", "Marketing roles", "Build brands"],
        enrolled: 1100,
        rating: 4.6,
        reviews: 289,
      },
      {
        id: 5,
        title: "Mobile App Development with React Native",
        category: "Software Development",
        level: "Intermediate",
        duration: "14 weeks",
        price: "Free with C2C",
        instructor: "Mobile Engineers",
        description:
          "Build iOS and Android apps with React Native. Learn mobile UX, APIs, and app deployment.",
        thumbnail:
          "https://ucarecdn.com/8a92126f-27cd-4a6e-abf7-b41c07a4fe63/-/format/auto/",
        skills: ["React Native", "Mobile UX", "APIs", "App Store", "Firebase"],
        outcomes: [
          "Build mobile apps",
          "Publish to stores",
          "Mobile developer jobs",
        ],
        enrolled: 543,
        rating: 4.8,
        reviews: 134,
      },
      {
        id: 6,
        title: "Business Strategy & Entrepreneurship",
        category: "Business",
        level: "All Levels",
        duration: "12 weeks",
        price: "Free with C2C",
        instructor: "Business Leaders & Entrepreneurs",
        description:
          "Learn to start and scale businesses in Africa. Business models, fundraising, and growth.",
        thumbnail:
          "https://ucarecdn.com/9ca7a6d3-27a1-4b25-acb2-1a25a25877ab/-/format/auto/",
        skills: [
          "Business Model",
          "Strategy",
          "Fundraising",
          "Scaling",
          "Leadership",
        ],
        outcomes: ["Start a business", "Raise funding", "Scale ventures"],
        enrolled: 892,
        rating: 4.9,
        reviews: 245,
      },
      {
        id: 7,
        title: "UX/UI Design Fundamentals",
        category: "Design",
        level: "Beginner",
        duration: "10 weeks",
        price: "Free with C2C",
        instructor: "Senior Designers",
        description:
          "Master user experience and interface design. Learn Figma, design thinking, and prototyping.",
        thumbnail:
          "https://ucarecdn.com/256960a7-ce8a-4109-8711-00a7782f039d/-/format/auto/",
        skills: [
          "Figma",
          "Design Thinking",
          "Prototyping",
          "User Research",
          "Visual Design",
        ],
        outcomes: ["Design apps", "UX/UI roles", "Freelance design"],
        enrolled: 734,
        rating: 4.7,
        reviews: 187,
      },
      {
        id: 8,
        title: "Cloud Computing & DevOps",
        category: "Software Development",
        level: "Advanced",
        duration: "12 weeks",
        price: "Free with C2C",
        instructor: "Cloud Engineers",
        description:
          "Master AWS, Docker, Kubernetes, CI/CD, and infrastructure as code for modern applications.",
        thumbnail:
          "https://ucarecdn.com/50db99ed-568f-45c2-bf76-914db8cbc4b5/-/format/auto/",
        skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"],
        outcomes: [
          "Cloud engineer roles",
          "DevOps expertise",
          "High-salary jobs",
        ],
        enrolled: 421,
        rating: 4.9,
        reviews: 98,
      },
    ];

    // Filter courses
    let filteredCourses = courses;

    if (category) {
      filteredCourses = filteredCourses.filter((c) => c.category === category);
    }

    if (level) {
      filteredCourses = filteredCourses.filter((c) => c.level === level);
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filteredCourses = filteredCourses.filter(
        (c) =>
          c.title.toLowerCase().includes(searchLower) ||
          c.description.toLowerCase().includes(searchLower) ||
          c.skills.some((s) => s.toLowerCase().includes(searchLower)),
      );
    }

    return Response.json({
      success: true,
      courses: filteredCourses,
      total: filteredCourses.length,
      categories: [
        "Software Development",
        "Data Science",
        "Product Management",
        "Marketing",
        "Business",
        "Design",
      ],
    });
  } catch (error) {
    console.error("Error fetching courses:", error);
    return Response.json({ error: "Failed to fetch courses" }, { status: 500 });
  }
}
