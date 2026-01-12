import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { reportType, recipientEmail } = await request.json();

    // Gather comprehensive platform data
    const platformStats = await sql`
      SELECT 
        COUNT(DISTINCT user_id) as total_students,
        SUM(time_spent_minutes) as total_learning_minutes,
        AVG(progress_percentage) as avg_progress
      FROM learning_sessions
      WHERE started_at >= NOW() - INTERVAL '1 month'
    `;

    const apprenticeshipStats = await sql`
      SELECT 
        status,
        COUNT(*) as count,
        AVG(stipend_amount) as avg_stipend
      FROM apprenticeship_applications
      WHERE applied_at >= NOW() - INTERVAL '1 month'
      GROUP BY status
    `;

    const jobPlacements = await sql`
      SELECT 
        COUNT(*) as total_placements,
        array_agg(DISTINCT company_name) as companies,
        array_agg(DISTINCT skills_used) as skills
      FROM job_placements
      WHERE placement_date >= NOW() - INTERVAL '1 month'
    `;

    const feedbackSummary = await sql`
      SELECT 
        AVG(rating) as avg_rating,
        AVG(instructor_rating) as avg_instructor_rating,
        COUNT(*) as total_feedback,
        COUNT(*) FILTER (WHERE would_recommend = true) as recommend_count
      FROM student_feedback
      WHERE created_at >= NOW() - INTERVAL '1 month'
    `;

    // Use AI to generate comprehensive report
    const aiResponse = await fetch(
      `${process.env.APP_URL}/integrations/google-gemini-2-5-pro/`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content: `You are a comprehensive analytics AI for LearnOva - The Tribe Africa's C2C (Campus to Corporate) education platform. Generate detailed executive reports with actionable insights.`,
            },
            {
              role: "user",
              content: `Generate a comprehensive ${reportType} report for LearnOva platform:

Platform Statistics:
${JSON.stringify(platformStats, null, 2)}

Apprenticeship Applications:
${JSON.stringify(apprenticeshipStats, null, 2)}

Job Placements:
${JSON.stringify(jobPlacements, null, 2)}

Student Feedback:
${JSON.stringify(feedbackSummary, null, 2)}

Include:
1. Executive Summary
2. Key Metrics and Trends
3. Student Success Stories
4. Apprenticeship and Job Placement Analysis
5. Areas for Improvement
6. Strategic Recommendations
7. Next Month's Goals`,
            },
          ],
          json_schema: {
            name: "platform_report",
            schema: {
              type: "object",
              properties: {
                executive_summary: { type: "string" },
                key_metrics: {
                  type: "object",
                  properties: {
                    students_engaged: { type: "string" },
                    learning_hours: { type: "string" },
                    placement_rate: { type: "string" },
                    satisfaction_score: { type: "string" },
                  },
                  required: [
                    "students_engaged",
                    "learning_hours",
                    "placement_rate",
                    "satisfaction_score",
                  ],
                  additionalProperties: false,
                },
                trends: {
                  type: "array",
                  items: { type: "string" },
                },
                success_stories: {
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
                      category: { type: "string" },
                      recommendation: { type: "string" },
                      priority: { type: "string" },
                      expected_impact: { type: "string" },
                    },
                    required: [
                      "category",
                      "recommendation",
                      "priority",
                      "expected_impact",
                    ],
                    additionalProperties: false,
                  },
                },
                next_month_goals: {
                  type: "array",
                  items: { type: "string" },
                },
              },
              required: [
                "executive_summary",
                "key_metrics",
                "trends",
                "success_stories",
                "improvements",
                "recommendations",
                "next_month_goals",
              ],
              additionalProperties: false,
            },
          },
        }),
      },
    );

    const aiData = await aiResponse.json();
    const report = JSON.parse(aiData.choices[0].message.content);

    // Store the report
    await sql`
      INSERT INTO automated_reports (report_type, recipient_email, report_data, status)
      VALUES (
        ${reportType},
        ${recipientEmail},
        ${JSON.stringify(report)},
        'generated'
      )
    `;

    // Send report to Mazi Chike Uzoagba via email notification
    await sendEmailNotification(recipientEmail, report, reportType);

    return Response.json({
      success: true,
      report,
      sent_to: recipientEmail,
    });
  } catch (error) {
    console.error("Report generation error:", error);
    return Response.json(
      { error: "Failed to generate report" },
      { status: 500 },
    );
  }
}

async function sendEmailNotification(email, report, reportType) {
  // Email notification placeholder
  // In production, integrate with email service (e.g., SendGrid, AWS SES)
  console.log(`Report sent to ${email}:`, reportType);
  console.log("Report Summary:", report.executive_summary);

  // Log email notification
  await sql`
    INSERT INTO automated_reports (report_type, recipient_email, report_data, status)
    VALUES (
      ${reportType + "_email"},
      ${email},
      ${JSON.stringify({ summary: report.executive_summary })},
      'email_sent'
    )
  `;
}
