import { tool } from "@langchain/core/tools";
import { z } from "zod";

// Mock database
const mockOrders: Record<string, any> = {
  "12345": {
    orderId: "12345",
    status: "Shipped",
    eta: "Tomorrow",
  },
  "99999": {
    orderId: "99999",
    status: "Processing",
    eta: "2-3 days",
  },
};

export const getOrderStatus = tool(
    // implementation
    ({orderId} : {orderId: string}) => {
        console.log("######## Tool called with orderId:");
        console.log(orderId)
        const orderDetails = mockOrders[orderId]
        if(!orderDetails) {
            return `order is not found for orderId ${orderId}`
        }

        return orderDetails
    },
    // metadata
    {
        name: "get_order_status",
        description: "Get the order status for the giver order id",
        schema: z.object({
            orderId: z.string().describe("The order id to fetch the order status")
        })
    }
);