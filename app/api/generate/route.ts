import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});

export async function POST(request: NextRequest) {
  try {
    const { prompt, fileType } = await request.json();

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API key not configured. Please add OPENAI_API_KEY to your .env file." },
        { status: 500 }
      );
    }

    const systemPrompts: Record<string, string> = {
      html: "You are an expert HTML developer. Generate clean, semantic, and accessible HTML code. Use modern HTML5 features and best practices.",
      css: "You are an expert CSS developer. Generate modern, responsive CSS with clean structure. Use CSS variables, flexbox, grid, and animations when appropriate.",
      javascript: "You are an expert JavaScript developer. Generate clean, modern ES6+ JavaScript code. Follow best practices and write maintainable code with helpful comments.",
    };

    const systemPrompt = systemPrompts[fileType] || "You are an expert web developer. Generate clean, well-structured code.";

    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

    const completion = await openai.chat.completions.create({
      model: model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Generate code for: ${prompt}\n\nOnly return the code, no explanations or markdown formatting.` },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const code = completion.choices[0]?.message?.content || "";

    return NextResponse.json({ code });
  } catch (error: any) {
    console.error("Generate API error:", error);
    return NextResponse.json(
      { error: error.message || "An error occurred while generating code" },
      { status: 500 }
    );
  }
}
