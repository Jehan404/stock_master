"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function processReceipt(formData: FormData) {
    const product_id = formData.get("product_id") as string;
    const quantity = parseInt(formData.get("quantity") as string);

    if (!product_id || !quantity || quantity <= 0) {
        return { success: false, error: "Invalid product or quantity" };
    }

    try {
        await prisma.$transaction(async (tx) => {
            // 1. Create StockMove record
            await tx.stockMove.create({
                data: {
                    product_id,
                    quantity: quantity, // Positive for incoming
                    move_type: "INCOMING",
                    status: "DONE",
                },
            });

            // 2. Update Product stock
            await tx.product.update({
                where: { id: product_id },
                data: {
                    current_stock: {
                        increment: quantity,
                    },
                },
            });
        });
    } catch (error) {
        console.error("Failed to process receipt:", error);
        return { success: false, error: "Failed to process receipt" };
    }

    revalidatePath("/products");
    redirect("/products");
}
