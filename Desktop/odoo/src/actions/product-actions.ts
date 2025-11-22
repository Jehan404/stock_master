"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createProduct(formData: FormData) {
    const name = formData.get("name") as string;
    const sku = formData.get("sku") as string;
    const category = formData.get("category") as string;
    const unit_of_measure = formData.get("unit_of_measure") as string;
    const min_stock_level = parseInt(formData.get("min_stock_level") as string) || 0;
    const initial_stock = parseInt(formData.get("initial_stock") as string) || 0;

    if (!name || !sku || !category || !unit_of_measure) {
        throw new Error("Missing required fields");
    }

    try {
        await prisma.$transaction(async (tx) => {
            // 1. Create the product
            const product = await tx.product.create({
                data: {
                    name,
                    sku,
                    category,
                    unit_of_measure,
                    min_stock_level,
                    current_stock: initial_stock,
                },
            });

            // 2. If there is initial stock, create a StockMove ledger entry
            if (initial_stock > 0) {
                await tx.stockMove.create({
                    data: {
                        product_id: product.id,
                        quantity: initial_stock,
                        move_type: "ADJUSTMENT",
                        status: "COMPLETED",
                    },
                });
            }
        });

        revalidatePath("/products");
        return { success: true };
    } catch (error) {
        console.error("Failed to create product:", error);
        return { success: false, error: "Failed to create product" };
    }
}

export async function getProducts() {
    try {
        const products = await prisma.product.findMany({
            orderBy: {
                created_at: "desc",
            },
        });
        return products;
    } catch (error) {
        console.error("Failed to fetch products:", error);
        return [];
    }
}
