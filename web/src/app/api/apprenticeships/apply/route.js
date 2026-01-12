import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { userId, apprenticeshipId, companyName, resumeUrl, coverLetter } =
      await request.json();

    // Insert application
    const result = await sql`
      INSERT INTO apprenticeship_applications (
        user_id, apprenticeship_id, company_name, resume_url, cover_letter, status
      )
      VALUES (
        ${userId}, ${apprenticeshipId}, ${companyName}, ${resumeUrl}, ${coverLetter}, 'pending'
      )
      RETURNING id
    `;

    // Use AI to analyze application strength
    const analysisResponse = await fetch(
      `${process.env.APP_URL}/integrations/anthropic-claude-sonnet-4/`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content:
                "You are an HR expert analyzing apprenticeship applications for African companies.",
            },
            {
              role: "user",
              content: `Analyze this apprenticeship application:

Company: ${companyName}
Cover Letter: ${coverLetter}

Provide feedback on:
1. Application strength (1-10)
2. What's good about it
3. Areas to improve
4. Tips for interview preparation`,
            },
          ],
          json_schema: {
            name: "application_feedback",
            schema: {
              type: "object",
              properties: {
                strength_score: { type: "number" },
                strengths: {
                  type: "array",
                  items: { type: "string" },
                },
                improvements: {
                  type: "array",
                  items: { type: "string" },
                },
                interview_tips: {
                  type: "array",
                  items: { type: "string" },
                },
              },
              required: [
                "strength_score",
                "strengths",
                "improvements",
                "interview_tips",
              ],
              additionalProperties: false,
            },
          },
        }),
      },
    );

    const analysisData = await analysisResponse.json();
    const feedback = JSON.parse(analysisData.choices[0].message.content);

    return Response.json({
      success: true,
      applicationId: result[0].id,
      feedback,
      message:
        "Application submitted successfully! Our AI has analyzed your application.",
    });
  } catch (error) {
    console.error("Application error:", error);
    return Response.json(
      { error: "Failed to submit application" },
      { status: 500 },
    );
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    const applications = await sql`
      SELECT * FROM apprenticeship_applications
      WHERE user_id = ${userId}
      ORDER BY applied_at DESC
    `;

    return Response.json({
      success: true,
      applications,
    });
  } catch (error) {
    console.error("Error fetching applications:", error);
    return Response.json(
      { error: "Failed to fetch applications" },
      { status: 500 },
    );
  }
}
