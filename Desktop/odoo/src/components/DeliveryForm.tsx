"use client";

import { useState } from "react";
import { processDelivery } from "@/actions/delivery-actions";
import { Loader2, Truck, AlertCircle } from "lucide-react";

type Product = {
    id: string;
    name: string;
    sku: string;
    current_stock: number;
    unit_of_measure: string;
};

export default function DeliveryForm({ products }: { products: Product[] }) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsLoading(true);
        setError(null);

        const formData = new FormData(event.currentTarget);

        const result = await processDelivery(formData);

        if (result?.error) {
            setError(result.error);
            setIsLoading(false);
        }
    }

    const handleProductChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const productId = e.target.value;
        const product = products.find((p) => p.id === productId) || null;
        setSelectedProduct(product);
        setError(null); // Clear error when product changes
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
                <div className="bg-red-50 text-red-600 text-sm p-4 rounded-xl flex items-center gap-2">
                    <AlertCircle size={18} />
                    <span className="font-medium">{error}</span>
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
                        onChange={handleProductChange}
                        className="w-full appearance-none bg-white border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-blue-500 focus:border-blue-500 block p-4 pr-8 shadow-sm transition-all"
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

                {/* Smart Stock Display */}
                {selectedProduct && (
                    <div className="flex items-center gap-2 mt-2 text-sm">
                        <span className="text-gray-500">Available Stock:</span>
                        <span className={`font-medium ${selectedProduct.current_stock > 0 ? "text-emerald-600" : "text-red-600"}`}>
                            {selectedProduct.current_stock} {selectedProduct.unit_of_measure}
                        </span>
                    </div>
                )}
            </div>

            <div className="space-y-2">
                <label htmlFor="quantity" className="text-sm font-medium text-gray-700">
                    Quantity to Ship
                </label>
                <input
                    type="number"
                    name="quantity"
                    id="quantity"
                    min="1"
                    max={selectedProduct ? selectedProduct.current_stock : undefined}
                    required
                    className="bg-white border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-blue-500 focus:border-blue-500 block w-full p-4 shadow-sm transition-all"
                    placeholder="e.g. 10"
                />
                <p className="text-xs text-gray-500">
                    This will decrease the inventory count.
                </p>
            </div>

            <button
                type="submit"
                disabled={isLoading || (selectedProduct ? selectedProduct.current_stock <= 0 : true)}
                className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-xl text-sm px-5 py-4 text-center transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-blue-200"
            >
                {isLoading ? (
                    <>
                        <Loader2 size={20} className="animate-spin" />
                        Processing...
                    </>
                ) : (
                    <>
                        <Truck size={20} />
                        Validate Delivery
                    </>
                )}
            </button>
        </form>
    );
}
