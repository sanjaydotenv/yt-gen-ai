import "dotenv/config";
import { Groq } from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const response = await groq.chat.completions.create({
  messages: [
    {
      role: "user",
      content: "hello how are you",
    },
  ],
  model: "openai/gpt-oss-120b",
});

console.log(response.choices[0]);
