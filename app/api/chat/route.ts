import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});

export async function POST(request: NextRequest) {
  try {
    const { message, files } = await request.json();

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API key not configured. Please add OPENAI_API_KEY to your .env file." },
        { status: 500 }
      );
    }

    // Build context from files
    const filesContext = files
      .map((file: any) => `File: ${file.name}\n\`\`\`${file.language}\n${file.content}\n\`\`\``)
      .join("\n\n");

    const systemPrompt = `You are an expert web developer and coding assistant. You're helping a user build a web application using HTML, CSS, and JavaScript.

Current project files:
${filesContext}

Your role:
- Help write, debug, and improve code
- Explain concepts clearly and concisely
- Provide code suggestions when appropriate
- Be friendly and encouraging
- Focus on best practices and clean code

When providing code:
- Use modern, clean syntax
- Add helpful comments
- Consider responsiveness and accessibility
- Keep it simple and maintainable`;

    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

    const completion = await openai.chat.completions.create({
      model: model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const response = completion.choices[0]?.message?.content || "I apologize, but I couldn't generate a response.";

    return NextResponse.json({ response });
  } catch (error: any) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: error.message || "An error occurred while processing your request" },
      { status: 500 }
    );
  }
}
