import sql from "@/app/api/utils/sql";

// This endpoint can be called by a cron job daily to send automated reports
export async function GET(request) {
  try {
    const ADMIN_EMAIL = "softtech2care@gmail.com"; // Mazi Chike Uzoagba

    // Generate daily report
    const reportResponse = await fetch(
      `${process.env.APP_URL}/api/ai/generate-report`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reportType: "daily_summary",
          recipientEmail: ADMIN_EMAIL,
        }),
      },
    );

    const reportData = await reportResponse.json();

    // Get critical alerts
    const lowCompletionRates = await sql`
      SELECT course_id, AVG(progress_percentage) as avg_progress
      FROM learning_sessions
      WHERE started_at >= NOW() - INTERVAL '1 day'
      GROUP BY course_id
      HAVING AVG(progress_percentage) < 30
    `;

    const urgentApplications = await sql`
      SELECT COUNT(*) as pending_count
      FROM apprenticeship_applications
      WHERE status = 'pending' AND applied_at < NOW() - INTERVAL '7 days'
    `;

    // Generate insights using AI
    const alertsResponse = await fetch(
      `${process.env.APP_URL}/integrations/chat-gpt/conversationgpt4`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content:
                "You are an AI monitoring system for LearnOva. Flag critical issues that need immediate attention from leadership.",
            },
            {
              role: "user",
              content: `Analyze these platform alerts and provide action items:

Low Completion Courses: ${JSON.stringify(lowCompletionRates)}
Pending Applications: ${JSON.stringify(urgentApplications)}

What requires immediate action?`,
            },
          ],
        }),
      },
    );

    const alertData = await alertsResponse.json();
    const alerts = alertData.choices[0].message.content;

    // Email to administrator with report + alerts
    console.log("=".repeat(80));
    console.log("DAILY REPORT FOR MAZI CHIKE UZOAGBA");
    console.log("Email: softtech2care@gmail.com");
    console.log("=".repeat(80));
    console.log("\n📊 PLATFORM REPORT:");
    console.log(JSON.stringify(reportData.report, null, 2));
    console.log("\n⚠️ CRITICAL ALERTS:");
    console.log(alerts);
    console.log("=".repeat(80));

    return Response.json({
      success: true,
      message: "Daily report generated and sent",
      sent_to: ADMIN_EMAIL,
      report: reportData.report,
      alerts,
    });
  } catch (error) {
    console.error("Daily report error:", error);
    return Response.json(
      { error: "Failed to generate daily report" },
      { status: 500 },
    );
  }
}
