"use client";

import { useState } from "react";
import { processAdjustment } from "@/actions/adjustment-actions";
import { Loader2, ClipboardCheck, AlertTriangle } from "lucide-react";

type Product = {
    id: string;
    name: string;
    sku: string;
    current_stock: number;
    unit_of_measure: string;
};

export default function AdjustmentForm({ products }: { products: Product[] }) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsLoading(true);
        setError(null);

        const formData = new FormData(event.currentTarget);

        const result = await processAdjustment(formData);

        if (result?.error) {
            setError(result.error);
            setIsLoading(false);
        }
    }

    const handleProductChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const productId = e.target.value;
        const product = products.find((p) => p.id === productId) || null;
        setSelectedProduct(product);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
                <div className="bg-red-50 text-red-600 text-sm p-4 rounded-xl flex items-center gap-2">
                    <span className="font-medium">Error:</span> {error}
                </div>
            )}

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={20} />
                <div className="text-sm text-amber-800">
                    <p className="font-medium">Inventory Correction</p>
                    <p className="mt-1 opacity-90">
                        Use this form to correct discrepancies. The system stock will be overwritten by the physical count you enter below.
                    </p>
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="product_id" className="text-sm font-medium text-gray-700">
                    Select Product
                </label>
                <div className="relative">
                    <select
                        name="product_id"
                        id="product_id"
                        required
                        onChange={handleProductChange}
                        className="w-full appearance-none bg-white border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-amber-500 focus:border-amber-500 block p-4 pr-8 shadow-sm transition-all"
                    >
                        <option value="">Choose a product...</option>
                        {products.map((product) => (
                            <option key={product.id} value={product.id}>
                                {product.name} ({product.sku})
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

            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">
                        Current System Stock
                    </label>
                    <div className="bg-gray-50 border border-gray-200 text-gray-500 text-sm rounded-xl p-4 font-mono">
                        {selectedProduct ? (
                            `${selectedProduct.current_stock} ${selectedProduct.unit_of_measure}`
                        ) : (
                            "-"
                        )}
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="new_count" className="text-sm font-medium text-gray-900">
                        Real Physical Stock
                    </label>
                    <input
                        type="number"
                        name="new_count"
                        id="new_count"
                        min="0"
                        required
                        className="bg-white border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-amber-500 focus:border-amber-500 block w-full p-4 shadow-sm transition-all font-bold"
                        placeholder="0"
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="w-full text-white bg-amber-600 hover:bg-amber-700 focus:ring-4 focus:ring-amber-300 font-medium rounded-xl text-sm px-5 py-4 text-center transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-amber-200"
            >
                {isLoading ? (
                    <>
                        <Loader2 size={20} className="animate-spin" />
                        Updating Stock...
                    </>
                ) : (
                    <>
                        <ClipboardCheck size={20} />
                        Apply Adjustment
                    </>
                )}
            </button>
        </form>
    );
}
