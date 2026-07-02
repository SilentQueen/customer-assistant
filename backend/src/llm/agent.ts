import { llm } from "./groq";
import { getOrderStatus } from "../tools/getOrderStatus";

export const llmWithTools = llm.bindTools([getOrderStatus]);