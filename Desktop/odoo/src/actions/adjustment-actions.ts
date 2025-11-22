"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function processAdjustment(formData: FormData) {
    const product_id = formData.get("product_id") as string;
    const new_count = parseInt(formData.get("new_count") as string);

    if (!product_id || isNaN(new_count) || new_count < 0) {
        return { success: false, error: "Invalid input" };
    }

    try {
        await prisma.$transaction(async (tx) => {
            // 1. Get current stock
            const product = await tx.product.findUnique({
                where: { id: product_id },
            });

            if (!product) {
                throw new Error("Product not found");
            }

            const diff = new_count - product.current_stock;

            if (diff === 0) {
                return; // No change needed
            }

            // 2. Create StockMove for adjustment
            await tx.stockMove.create({
                data: {
                    product_id,
                    quantity: diff,
                    move_type: "ADJUSTMENT",
                    status: "DONE",
                },
            });

            // 3. Update Product stock
            await tx.product.update({
                where: { id: product_id },
                data: {
                    current_stock: new_count,
                },
            });
        });
    } catch (error) {
        console.error("Failed to process adjustment:", error);
        return { success: false, error: "Failed to process adjustment" };
    }

    revalidatePath("/products");
    redirect("/products");
}
