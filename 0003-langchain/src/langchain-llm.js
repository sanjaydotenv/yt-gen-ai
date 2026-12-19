import "dotenv/config";
import { HumanMessage } from "@langchain/core/messages";
import { ChatGroq } from "@langchain/groq";

const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "openai/gpt-oss-120b",
});

const messages = new HumanMessage("what is the capital of india ?");

const response = await model.invoke([messages]);

console.log(response.content);
