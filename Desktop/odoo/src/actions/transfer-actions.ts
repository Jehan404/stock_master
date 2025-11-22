"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getLocations() {
    try {
        return await prisma.location.findMany({
            orderBy: { name: "asc" },
        });
    } catch (error) {
        console.error("Failed to fetch locations:", error);
        return [];
    }
}

export async function processTransfer(formData: FormData) {
    const product_id = formData.get("product_id") as string;
    const source_location_id = formData.get("source_location_id") as string;
    const destination_location_id = formData.get("destination_location_id") as string;
    const quantity = parseInt(formData.get("quantity") as string);

    if (!product_id || !source_location_id || !destination_location_id || !quantity || quantity <= 0) {
        return { success: false, error: "Invalid input" };
    }

    if (source_location_id === destination_location_id) {
        return { success: false, error: "Source and destination must be different" };
    }

    try {
        // Create StockMove record for internal transfer
        // Note: Internal transfers do not change the total stock count of the product,
        // so we don't update product.current_stock.
        await prisma.stockMove.create({
            data: {
                product_id,
                quantity: quantity,
                move_type: "INTERNAL",
                source_location_id,
                destination_location_id,
                status: "DONE",
            },
        });
    } catch (error) {
        console.error("Failed to process transfer:", error);
        return { success: false, error: "Failed to process transfer" };
    }

    revalidatePath("/products");
    redirect("/products");
}
