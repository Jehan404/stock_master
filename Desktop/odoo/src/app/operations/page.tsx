import Link from "next/link";
import { ArrowDownCircle, ArrowUpCircle, RefreshCw, ClipboardCheck } from "lucide-react";

export default function OperationsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Operations</h1>
                <p className="text-gray-500 text-sm mt-1">
                    Manage inventory movements and adjustments.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Incoming Receipt Card */}
                <Link
                    href="/operations/receipts/new"
                    className="group bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-emerald-500 hover:shadow-md transition-all"
                >
                    <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        <ArrowDownCircle size={24} />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">
                        Incoming Receipt
                    </h3>
                    <p className="text-sm text-gray-500 mt-2">
                        Process new stock arriving from suppliers. Increases inventory.
                    </p>
                </Link>

                {/* Delivery Order Card */}
                <Link
                    href="/operations/deliveries/new"
                    className="group bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all"
                >
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <ArrowUpCircle size={24} />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        Delivery Order
                    </h3>
                    <p className="text-sm text-gray-500 mt-2">
                        Process outgoing stock to customers. Decreases inventory.
                    </p>
                </Link>

                {/* Internal Transfer Card */}
                <Link
                    href="/operations/transfers/new"
                    className="group bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-purple-500 hover:shadow-md transition-all"
                >
                    <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600 mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                        <RefreshCw size={24} />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                        Internal Transfer
                    </h3>
                    <p className="text-sm text-gray-500 mt-2">
                        Move stock between warehouse locations.
                    </p>
                </Link>

                {/* Inventory Adjustment Card */}
                <Link
                    href="/operations/adjustments/new"
                    className="group bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-amber-500 hover:shadow-md transition-all"
                >
                    <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600 mb-4 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                        <ClipboardCheck size={24} />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-amber-600 transition-colors">
                        Inventory Adjustment
                    </h3>
                    <p className="text-sm text-gray-500 mt-2">
                        Correct stock discrepancies based on physical counts.
                    </p>
                </Link>
            </div>
        </div>
    );
}
