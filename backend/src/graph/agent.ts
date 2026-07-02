import { StateGraph, START, END, MessagesAnnotation } from "@langchain/langgraph";
import { ToolNode, toolsCondition } from "@langchain/langgraph/prebuilt";
import { llmWithTools } from "../llm/agent";
import { getOrderStatus } from "../tools/getOrderStatus";
import { MemorySaver } from "@langchain/langgraph-checkpoint";

const memory = new MemorySaver();

const callModel = async (state: typeof MessagesAnnotation.State) => {
  const response = await llmWithTools.invoke(state.messages);

  return {
    messages: [response],
  };
};

const toolNode = new ToolNode([getOrderStatus]);

const graph = new StateGraph(MessagesAnnotation)
  .addNode("chatbot", callModel)
  .addNode("tools", toolNode)
  .addEdge(START, "chatbot")
  .addConditionalEdges("chatbot", toolsCondition)
  .addEdge("tools", "chatbot")

// export const app = graph.compile();

export const app = graph.compile({
  checkpointer: memory,
});