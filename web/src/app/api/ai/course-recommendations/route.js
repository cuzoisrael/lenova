import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { userId } = await request.json();

    // Get user's learning history
    const completedCourses = await sql`
      SELECT DISTINCT course_id, AVG(quiz_score) as avg_score
      FROM learning_sessions
      WHERE user_id = ${userId} AND progress_percentage >= 80
      GROUP BY course_id
    `;

    const interests = await sql`
      SELECT course_id, AVG(rating) as interest_level
      FROM student_feedback
      WHERE user_id = ${userId}
      GROUP BY course_id
      ORDER BY interest_level DESC
      LIMIT 5
    `;

    // Use Claude Sonnet for personalized course recommendations
    const aiResponse = await fetch(
      `${process.env.APP_URL}/integrations/anthropic-claude-sonnet-4/`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content:
                "You are an AI career advisor for LearnOva, specializing in the African job market and C2C (Campus to Corporate) pathways. Recommend courses that lead to high-value careers.",
            },
            {
              role: "user",
              content: `Based on this student's learning history, recommend the next best courses:

Completed Courses: ${JSON.stringify(completedCourses)}
High-Interest Areas: ${JSON.stringify(interests)}

Available course categories:
- Software Development (Frontend, Backend, Full Stack, Mobile)
- Data Science (Analysis, Engineering, Machine Learning)
- Product Management (PM, UX/UI, Product Marketing)
- Digital Marketing (Social Media, Content, SEO)
- Business (Finance, Strategy, Entrepreneurship)

Consider:
1. Career progression in African tech market
2. C2C program alignment
3. High-demand skills for apprenticeships
4. Job placement potential`,
            },
          ],
          json_schema: {
            name: "course_recommendations",
            schema: {
              type: "object",
              properties: {
                primary_recommendation: {
                  type: "object",
                  properties: {
                    course_name: { type: "string" },
                    category: { type: "string" },
                    reason: { type: "string" },
                    career_outcome: { type: "string" },
                    estimated_completion: { type: "string" },
                  },
                  required: [
                    "course_name",
                    "category",
                    "reason",
                    "career_outcome",
                    "estimated_completion",
                  ],
                  additionalProperties: false,
                },
                alternative_paths: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      course_name: { type: "string" },
                      category: { type: "string" },
                      benefit: { type: "string" },
                    },
                    required: ["course_name", "category", "benefit"],
                    additionalProperties: false,
                  },
                },
                skill_gaps: {
                  type: "array",
                  items: { type: "string" },
                },
                career_pathway: { type: "string" },
              },
              required: [
                "primary_recommendation",
                "alternative_paths",
                "skill_gaps",
                "career_pathway",
              ],
              additionalProperties: false,
            },
          },
        }),
      },
    );

    const aiData = await aiResponse.json();
    const recommendations = JSON.parse(aiData.choices[0].message.content);

    return Response.json({
      success: true,
      recommendations,
    });
  } catch (error) {
    console.error("Course recommendation error:", error);
    return Response.json(
      { error: "Failed to generate recommendations" },
      { status: 500 },
    );
  }
}
