"use client";

import { useState } from "react";
import { processReceipt } from "@/actions/receipt-actions";
import { Loader2, CheckCircle } from "lucide-react";

type Product = {
    id: string;
    name: string;
    sku: string;
    current_stock: number;
    unit_of_measure: string;
};

export default function ReceiptForm({ products }: { products: Product[] }) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsLoading(true);
        setError(null);

        const formData = new FormData(event.currentTarget);

        const result = await processReceipt(formData);

        if (result?.error) {
            setError(result.error);
            setIsLoading(false);
        }
        // If success, the server action redirects, so we don't need to do anything here
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
                <div className="bg-red-50 text-red-600 text-sm p-4 rounded-xl flex items-center gap-2">
                    <span className="font-medium">Error:</span> {error}
                </div>
            )}

            <div className="space-y-2">
                <label htmlFor="product_id" className="text-sm font-medium text-gray-700">
                    Select Product
                </label>
                <div className="relative">
                    <select
                        name="product_id"
                        id="product_id"
                        required
                        className="w-full appearance-none bg-white border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-emerald-500 focus:border-emerald-500 block p-4 pr-8 shadow-sm transition-all"
                    >
                        <option value="">Choose a product...</option>
                        {products.map((product) => (
                            <option key={product.id} value={product.id}>
                                {product.name} ({product.sku}) - Current: {product.current_stock} {product.unit_of_measure}
                            </option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                        <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                        </svg>
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="quantity" className="text-sm font-medium text-gray-700">
                    Quantity Received
                </label>
                <input
                    type="number"
                    name="quantity"
                    id="quantity"
                    min="1"
                    required
                    className="bg-white border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-emerald-500 focus:border-emerald-500 block w-full p-4 shadow-sm transition-all"
                    placeholder="e.g. 50"
                />
                <p className="text-xs text-gray-500">
                    This will increase the inventory count.
                </p>
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="w-full text-white bg-emerald-600 hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-300 font-medium rounded-xl text-sm px-5 py-4 text-center transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-emerald-200"
            >
                {isLoading ? (
                    <>
                        <Loader2 size={20} className="animate-spin" />
                        Validating...
                    </>
                ) : (
                    <>
                        <CheckCircle size={20} />
                        Validate Receipt
                    </>
                )}
            </button>
        </form>
    );
}
