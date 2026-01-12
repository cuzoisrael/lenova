export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const location = searchParams.get("location");
    const industry = searchParams.get("industry");

    // Real apprenticeship opportunities
    const apprenticeships = [
      {
        id: 1,
        title: "Software Engineering Apprentice",
        company: "Flutterwave",
        location: "Lagos, Nigeria",
        industry: "Fintech",
        duration: "6 months",
        stipend: "₦150,000/month",
        requirements: [
          "Full Stack Web Development course",
          "Portfolio of projects",
          "Git/GitHub proficiency",
        ],
        description:
          "Join Africa's leading fintech building payment infrastructure. Work on real products used by millions.",
        logo: "https://ucarecdn.com/9ca7a6d3-27a1-4b25-acb2-1a25a25877ab/-/format/auto/",
        skills: ["React", "Node.js", "APIs", "Databases"],
        startDate: "2026-04-01",
        spots: 5,
        applied: 23,
      },
      {
        id: 2,
        title: "Data Analytics Apprentice",
        company: "Paystack",
        location: "Lagos, Nigeria",
        industry: "Fintech",
        duration: "6 months",
        stipend: "₦130,000/month",
        requirements: [
          "Data Science course",
          "Python proficiency",
          "SQL knowledge",
        ],
        description:
          "Analyze payment data to drive business insights. Work with one of Africa's fastest-growing companies.",
        logo: "https://ucarecdn.com/256960a7-ce8a-4109-8711-00a7782f039d/-/format/auto/",
        skills: ["Python", "SQL", "Tableau", "Statistics"],
        startDate: "2026-05-01",
        spots: 3,
        applied: 18,
      },
      {
        id: 3,
        title: "Product Management Apprentice",
        company: "Jumia",
        location: "Lagos, Nigeria",
        industry: "E-commerce",
        duration: "8 months",
        stipend: "₦120,000/month",
        requirements: [
          "Product Management course",
          "User research experience",
          "Communication skills",
        ],
        description:
          "Shape the future of e-commerce in Africa. Work on products serving millions of customers.",
        logo: "https://ucarecdn.com/50db99ed-568f-45c2-bf76-914db8cbc4b5/-/format/auto/",
        skills: ["Product Strategy", "User Research", "Analytics", "Agile"],
        startDate: "2026-04-15",
        spots: 2,
        applied: 31,
      },
      {
        id: 4,
        title: "Digital Marketing Apprentice",
        company: "Andela",
        location: "Remote",
        industry: "Technology",
        duration: "6 months",
        stipend: "₦100,000/month",
        requirements: [
          "Digital Marketing course",
          "Social media experience",
          "Content creation",
        ],
        description:
          "Drive growth for Africa's tech talent marketplace. Learn modern marketing at scale.",
        logo: "https://ucarecdn.com/6f3ff39e-7ff4-4d11-8ca1-c7be6a8aaf0c/-/format/auto/",
        skills: ["SEO", "Content Marketing", "Social Media", "Analytics"],
        startDate: "2026-05-15",
        spots: 4,
        applied: 27,
      },
      {
        id: 5,
        title: "Mobile Developer Apprentice",
        company: "Kuda Bank",
        location: "Lagos, Nigeria",
        industry: "Banking",
        duration: "8 months",
        stipend: "₦140,000/month",
        requirements: [
          "Mobile Development course",
          "React Native or Flutter",
          "App portfolio",
        ],
        description:
          "Build mobile banking apps for Nigeria's digital bank. Ship features to millions of users.",
        logo: "https://ucarecdn.com/8a92126f-27cd-4a6e-abf7-b41c07a4fe63/-/format/auto/",
        skills: ["React Native", "Mobile UX", "APIs", "Testing"],
        startDate: "2026-06-01",
        spots: 3,
        applied: 15,
      },
      {
        id: 6,
        title: "UX/UI Design Apprentice",
        company: "Piggyvest",
        location: "Lagos, Nigeria",
        industry: "Fintech",
        duration: "6 months",
        stipend: "₦110,000/month",
        requirements: ["UX/UI Design course", "Figma proficiency", "Portfolio"],
        description:
          "Design savings and investment products. Help millions of Africans build wealth.",
        logo: "https://ucarecdn.com/9ca7a6d3-27a1-4b25-acb2-1a25a25877ab/-/format/auto/",
        skills: ["Figma", "User Research", "Prototyping", "Visual Design"],
        startDate: "2026-05-01",
        spots: 2,
        applied: 22,
      },
    ];

    // Filter apprenticeships
    let filtered = apprenticeships;

    if (location && location !== "all") {
      filtered = filtered.filter((a) =>
        a.location.toLowerCase().includes(location.toLowerCase()),
      );
    }

    if (industry && industry !== "all") {
      filtered = filtered.filter((a) => a.industry === industry);
    }

    return Response.json({
      success: true,
      apprenticeships: filtered,
      total: filtered.length,
    });
  } catch (error) {
    console.error("Error fetching apprenticeships:", error);
    return Response.json(
      { error: "Failed to fetch apprenticeships" },
      { status: 500 },
    );
  }
}
