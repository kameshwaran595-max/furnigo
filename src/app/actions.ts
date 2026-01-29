
'use server';

import { sendWhatsAppOrderConfirmation, type WhatsAppOrderConfirmationInput } from '@/ai/flows/whatsapp-order-confirmation';

type OrderDetails = {
    customerName: string;
    phoneNumber: string;
    orderItems: {
        name: string;
        quantity: number;
        price: number;
    }[];
    totalAmount: number;
};

export async function placeOrderAction(orderDetails: OrderDetails) {
    const input: WhatsAppOrderConfirmationInput = {
        orderId: `FGO-${Date.now()}`,
        orderDate: new Date().toISOString().split('T')[0],
        customerName: orderDetails.customerName,
        shippingAddress: "N/A - Digital Confirmation", // Assuming no physical shipping for this example
        orderItems: orderDetails.orderItems,
        totalAmount: orderDetails.totalAmount,
        phoneNumber: orderDetails.phoneNumber
    };

    try {
        const result = await sendWhatsAppOrderConfirmation(input);
        if(result.success) {
            return { success: true, message: 'Order confirmation sent successfully.' };
        } else {
            return { success: false, message: result.message ?? 'Failed to send WhatsApp confirmation.' };
        }
    } catch (error) {
        console.error('Error in placeOrderAction:', error);
        return { success: false, message: 'An unexpected error occurred.' };
    }
}
