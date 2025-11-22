"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function processDelivery(formData: FormData) {
    const product_id = formData.get("product_id") as string;
    const quantity = parseInt(formData.get("quantity") as string);

    if (!product_id || !quantity || quantity <= 0) {
        return { success: false, error: "Invalid product or quantity" };
    }

    try {
        // 1. Check if enough stock exists
        const product = await prisma.product.findUnique({
            where: { id: product_id },
        });

        if (!product) {
            return { success: false, error: "Product not found" };
        }

        if (product.current_stock < quantity) {
            return {
                success: false,
                error: `Insufficient stock. Available: ${product.current_stock}, Requested: ${quantity}`
            };
        }

        // 2. Process the delivery in a transaction
        await prisma.$transaction(async (tx) => {
            // Create StockMove record
            await tx.stockMove.create({
                data: {
                    product_id,
                    quantity: -quantity, // Negative for outgoing
                    move_type: "OUTGOING",
                    status: "DONE",
                },
            });

            // Update Product stock
            await tx.product.update({
                where: { id: product_id },
                data: {
                    current_stock: {
                        decrement: quantity,
                    },
                },
            });
        });
    } catch (error) {
        console.error("Failed to process delivery:", error);
        return { success: false, error: "Failed to process delivery" };
    }

    revalidatePath("/products");
    redirect("/products");
}
