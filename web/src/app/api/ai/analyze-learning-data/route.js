import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { userId, timeframe = "week" } = await request.json();

    // Gather learning data from database
    const learningData = await sql`
      SELECT 
        course_id,
        SUM(time_spent_minutes) as total_time,
        AVG(progress_percentage) as avg_progress,
        AVG(quiz_score) as avg_score,
        COUNT(*) as session_count
      FROM learning_sessions
      WHERE user_id = ${userId}
        AND started_at >= NOW() - INTERVAL '1 ${timeframe}'
      GROUP BY course_id
    `;

    const feedback = await sql`
      SELECT 
        AVG(rating) as avg_rating,
        AVG(instructor_rating) as avg_instructor_rating,
        AVG(content_quality) as avg_content_quality,
        COUNT(*) as total_feedback
      FROM student_feedback
      WHERE user_id = ${userId}
    `;

    // Use AI to analyze the data and provide insights
    const aiResponse = await fetch(
      `${process.env.APP_URL}/integrations/chat-gpt/conversationgpt4`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content:
                "You are an educational analytics AI that provides actionable insights for students. Analyze learning data and provide personalized recommendations.",
            },
            {
              role: "user",
              content: `Analyze this student's learning data and provide insights:
            
Learning Sessions: ${JSON.stringify(learningData)}
Feedback: ${JSON.stringify(feedback)}

Provide:
1. Performance summary
2. Areas of strength
3. Areas for improvement
4. Specific actionable recommendations
5. Course suggestions based on performance`,
            },
          ],
          json_schema: {
            name: "learning_analysis",
            schema: {
              type: "object",
              properties: {
                summary: { type: "string" },
                strengths: {
                  type: "array",
                  items: { type: "string" },
                },
                improvements: {
                  type: "array",
                  items: { type: "string" },
                },
                recommendations: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      title: { type: "string" },
                      description: { type: "string" },
                      priority: { type: "string" },
                    },
                    required: ["title", "description", "priority"],
                    additionalProperties: false,
                  },
                },
                suggested_courses: {
                  type: "array",
                  items: { type: "string" },
                },
              },
              required: [
                "summary",
                "strengths",
                "improvements",
                "recommendations",
                "suggested_courses",
              ],
              additionalProperties: false,
            },
          },
        }),
      },
    );

    const aiData = await aiResponse.json();
    const insights = JSON.parse(aiData.choices[0].message.content);

    // Log the analysis
    await sql`
      INSERT INTO ai_analytics_logs (analysis_type, data_analyzed, insights, recommendations, processed_by)
      VALUES (
        'learning_performance',
        ${JSON.stringify({ learningData, feedback })},
        ${JSON.stringify(insights)},
        ${JSON.stringify(insights.recommendations)},
        'ChatGPT'
      )
    `;

    return Response.json({
      success: true,
      analysis: insights,
      raw_data: { learningData, feedback },
    });
  } catch (error) {
    console.error("AI analysis error:", error);
    return Response.json(
      { error: "Failed to analyze learning data" },
      { status: 500 },
    );
  }
}
