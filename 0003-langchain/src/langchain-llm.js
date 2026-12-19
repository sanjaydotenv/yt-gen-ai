import "dotenv/config"
import { ChatGroq } from "@langchain/groq";
import { HumanMessage } from "langchain";

const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "openai/gpt-oss-120b",
});

let messages = new HumanMessage("hello What is the capital of india ?");

const response = await model.invoke([messages]);

console.log(response.content);
