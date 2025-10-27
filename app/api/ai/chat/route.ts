import { ChatRequest, ChatResponse } from "@/app/types";
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: Request) {
  const { message, history }: ChatRequest = await req.json();

  try {
    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      history: history.map((h) => ({
        role: h.role,
        parts: [{ text: h.content }],
      })),
    });

    const response = await chat.sendMessage({ message });

    const reply: ChatResponse = {
      reply: response.text || "No response.",
    };

    return NextResponse.json(reply);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
