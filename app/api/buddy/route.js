import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { message } = await req.json();
    
    const getMood = (msg) => {
      const text = msg.toLowerCase();
      if (/sleep|tired|break/.test(text)) return "idle";
      if (/study|work|grind|lock/.test(text)) return "grind";
      if (/stress|panic|help|scared/.test(text)) return "panic";
      if (/win|done|killed|slay/.test(text)) return "slay";
      if (/god|peak|legend|master/.test(text)) return "god";
      return "idle";
    };

    const mood = getMood(message || "");
    const data = {
      idle:  { msg: "take a breather 😴", visual: "😴" },
      grind: { msg: "lock in 🔥 let's go", visual: "💜" },
      panic: { msg: "stay calm 😰", visual: "😰" },
      slay:  { msg: "you crushed it 💚", visual: "💚" },
      god:   { msg: "god mode activated 🌈", visual: "🌈" }
    };

    const selected = data[mood];
    return NextResponse.json({
      message: selected.msg,
      mood,
      mascot_visual: selected.visual
    });
  } catch (err) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}