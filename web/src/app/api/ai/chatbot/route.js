import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { message, conversationHistory = [], userId } = await request.json();

    // Get user's context if available
    let userContext = "";
    if (userId) {
      const learningData = await sql`
        SELECT course_id, AVG(progress_percentage) as progress
        FROM learning_sessions
        WHERE user_id = ${userId}
        GROUP BY course_id
        LIMIT 3
      `;
      userContext =
        learningData.length > 0
          ? `User is currently enrolled in courses: ${learningData.map((d) => `Course ${d.course_id} (${Math.round(d.progress)}% complete)`).join(", ")}`
          : "";
    }

    // Use Gemini 2.5 Pro for the chatbot
    const aiResponse = await fetch(
      `${process.env.APP_URL}/integrations/google-gemini-2-5-pro/`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content: `You are LearnOva AI Assistant, a helpful and encouraging chatbot for The Tribe Africa's C2C (Campus to Corporate) education platform.

Your role:
- Help students navigate courses and programs
- Answer questions about C2C, NextGenSummit, SHE, and apprenticeships
- Provide career advice for African youth
- Explain course content and learning paths
- Encourage and motivate students
- Share information about The Tribe Africa's mission

${userContext}

Be warm, professional, and Africa-focused. Always end responses with encouragement.`,
            },
            ...conversationHistory,
            {
              role: "user",
              content: message,
            },
          ],
          stream: false,
        }),
      },
    );

    const aiData = await aiResponse.json();
    const response = aiData.choices[0].message.content;

    return Response.json({
      success: true,
      response,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Chatbot error:", error);
    return Response.json(
      {
        error: "Failed to process message",
        response:
          "I apologize, but I'm having trouble right now. Please try again or contact support at softtech2care@gmail.com",
      },
      { status: 500 },
    );
  }
}
