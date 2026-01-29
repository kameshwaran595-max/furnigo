'use server';

/**
 * @fileOverview This file defines a Genkit flow for sending order confirmations via WhatsApp.
 *
 * It includes:
 * - `sendWhatsAppOrderConfirmation`: A function to send order details via WhatsApp.
 * - `WhatsAppOrderConfirmationInput`: The input type for the function, defining the order details.
 * - `WhatsAppOrderConfirmationOutput`: The output type for the function, indicating success or failure.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WhatsAppOrderConfirmationInputSchema = z.object({
  orderId: z.string().describe('The unique identifier for the order.'),
  orderDate: z.string().describe('The date the order was placed (e.g., YYYY-MM-DD).'),
  customerName: z.string().describe('The name of the customer who placed the order.'),
  shippingAddress: z.string().describe('The full shipping address for the order.'),
  orderItems: z.array(
    z.object({
      name: z.string().describe('The name of the item.'),
      quantity: z.number().describe('The quantity of the item ordered.'),
      price: z.number().describe('The price of the item.'),
    })
  ).describe('A list of items in the order.'),
  totalAmount: z.number().describe('The total amount of the order.'),
  phoneNumber: z.string().describe('The WhatsApp phone number to send the message to.'),
});

export type WhatsAppOrderConfirmationInput = z.infer<typeof WhatsAppOrderConfirmationInputSchema>;

const WhatsAppOrderConfirmationOutputSchema = z.object({
  success: z.boolean().describe('Indicates whether the WhatsApp message was sent successfully.'),
  message: z.string().optional().describe('A message providing additional information about the outcome.'),
});

export type WhatsAppOrderConfirmationOutput = z.infer<typeof WhatsAppOrderConfirmationOutputSchema>;

export async function sendWhatsAppOrderConfirmation(
  input: WhatsAppOrderConfirmationInput
): Promise<WhatsAppOrderConfirmationOutput> {
  return whatsAppOrderConfirmationFlow(input);
}

const whatsAppOrderConfirmationPrompt = ai.definePrompt({
  name: 'whatsAppOrderConfirmationPrompt',
  input: {schema: WhatsAppOrderConfirmationInputSchema},
  output: {schema: WhatsAppOrderConfirmationOutputSchema},
  prompt: `You are responsible for generating a user-friendly WhatsApp message confirming an order.  Use a friendly tone and formatting suitable for sending to a customer.

  Order ID: {{orderId}}
  Order Date: {{orderDate}}
  Customer Name: {{customerName}}
  Shipping Address: {{shippingAddress}}

  Order Items:
  {{#each orderItems}}
  - {{name}} (Qty: {{quantity}}, Price: {{price}})
  {{/each}}

  Total Amount: {{totalAmount}}

  Please send this confirmation message to the phone number: {{phoneNumber}}. Return a JSON object indicating whether the message was sent successfully (success: true/false) and include a message with any additional details.
  `,
});

const whatsAppOrderConfirmationFlow = ai.defineFlow(
  {
    name: 'whatsAppOrderConfirmationFlow',
    inputSchema: WhatsAppOrderConfirmationInputSchema,
    outputSchema: WhatsAppOrderConfirmationOutputSchema,
  },
  async input => {
    try {
      // In a real application, you would integrate with a WhatsApp API here
      // to send the message.  This is a placeholder.
      console.log(
        `Simulating sending WhatsApp message to ${input.phoneNumber} with order details.`
      );

      const {output} = await whatsAppOrderConfirmationPrompt(input);

      // Assuming the message sending was successful for the simulation.
      return {
        success: true,
        message: 'WhatsApp message sent successfully (simulation).',
        ...output,
      };
    } catch (error: any) {
      console.error('Error sending WhatsApp message:', error);
      return {
        success: false,
        message: `Failed to send WhatsApp message: ${error.message}`,
      };
    }
  }
);
