import { getProducts } from "@/actions/product-actions";
import { getLocations } from "@/actions/transfer-actions";
import TransferForm from "@/components/TransferForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function NewTransferPage() {
    const products = await getProducts();
    const locations = await getLocations();

    return (
        <div className="max-w-2xl mx-auto py-8">
            <div className="mb-8">
                <Link
                    href="/operations"
                    className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 mb-4 transition-colors"
                >
                    <ArrowLeft size={16} className="mr-1" />
                    Back to Operations
                </Link>
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Internal Transfer</h1>
                <p className="text-gray-500 mt-2">
                    Move stock between warehouse locations.
                </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <TransferForm products={products} locations={locations} />
            </div>
        </div>
    );
}
