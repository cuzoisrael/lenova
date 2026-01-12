export async function POST(request) {
  try {
    const { page, content } = await request.json();

    // Get SEO keyword research for the page
    const keywordResponse = await fetch(
      `/integrations/seo-keyword-research/keynew.php?keyword=${encodeURIComponent(page + " africa education")}&country=ng`,
      { method: "GET" },
    );
    const keywords = await keywordResponse.json();

    // Generate SEO-optimized content using OpenAI o3
    const seoResponse = await fetch(
      `${process.env.APP_URL}/integrations/openai-o3/`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content:
                "You are an SEO expert specializing in African education and career development platforms.",
            },
            {
              role: "user",
              content: `Optimize this content for SEO:

Page: ${page}
Current Content: ${content}
Top Keywords: ${JSON.stringify(keywords.slice(0, 10))}

Provide:
1. SEO-optimized title (60 chars max)
2. Meta description (160 chars max)
3. H1 headline
4. Top 5 keywords to target
5. Content suggestions`,
            },
          ],
          json_schema: {
            name: "seo_optimization",
            schema: {
              type: "object",
              properties: {
                title: { type: "string" },
                meta_description: { type: "string" },
                h1: { type: "string" },
                keywords: {
                  type: "array",
                  items: { type: "string" },
                },
                suggestions: {
                  type: "array",
                  items: { type: "string" },
                },
              },
              required: [
                "title",
                "meta_description",
                "h1",
                "keywords",
                "suggestions",
              ],
              additionalProperties: false,
            },
          },
        }),
      },
    );

    const seoData = await seoResponse.json();
    const optimization = JSON.parse(seoData.choices[0].message.content);

    return Response.json({
      success: true,
      optimization,
      keyword_data: keywords.slice(0, 10),
    });
  } catch (error) {
    console.error("SEO optimization error:", error);
    return Response.json({ error: "Failed to optimize SEO" }, { status: 500 });
  }
}
