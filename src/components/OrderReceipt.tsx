
import { useEffect, useState } from "react";
import { Printer } from "lucide-react";
import { createPortal } from "react-dom";

interface OrderReceiptProps {
    order: ReceiptOrder;
}

interface ReceiptOrder {
    id_order: number;
    createdAt?: string;
    nama_penerima?: string | null;
    no_hp_penerima?: string | null;
    tipe_pengiriman?: "pickup" | "delivery";
    alamat_pengiriman?: string | null;
    subtotal?: number | string;
    ongkir?: number | string;
    total_harga?: number | string;
    catatan?: string | null;
    catatan_alamat_pengiriman?: string | null;
    user?: {
        nama?: string;
        no_hp?: string | null;
    };
    orderItems?: {
        id_order_item: number;
        quantity: number;
        harga_satuan: number | string;
        total_harga: number | string;
        product?: {
            nama_product?: string;
        };
        variants?: {
            id_order_item_variant: number;
            jumlah: number;
            varian?: {
                nama_varian: string;
            };
        }[];
    }[];
    payment?: {
        nama_metode_snapshot?: string | null;
        paymentMethod?: {
            nama_bank?: string | null;
            jenis_e_wallet?: string | null;
        } | null;
        metode_pembayaran: string;
        status_payment: string;
    } | null;
}

const formatRupiah = (value: number | string | undefined) => {
    const amount = Number(value ?? 0);

    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(Number.isFinite(amount) ? amount : 0);
};

const formatDate = (date?: string) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "-";

    return parsedDate.toLocaleString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const getPaymentMethod = (order: ReceiptOrder) => {
    const payment = order.payment;

    if (!payment) return "-";

    return (
        payment.nama_metode_snapshot ||
        payment.paymentMethod?.nama_bank ||
        payment.paymentMethod?.jenis_e_wallet ||
        (payment.metode_pembayaran === "transfer_bank"
            ? "Transfer Bank"
            : "E-Wallet")
    );
};

const paymentStatusLabels: Record<string, string> = {
    pending: "Menunggu pembayaran",
    verified: "Pembayaran terverifikasi",
    rejected: "Pembayaran ditolak",
};

const OrderReceipt = ({ order }: OrderReceiptProps) => {
    const [isPrinting, setIsPrinting] = useState(false);

    const handlePrint = () => {
        setIsPrinting(true);
    };

    useEffect(() => {
        if (!isPrinting) return;

        const handleAfterPrint = () => setIsPrinting(false);
        window.addEventListener("afterprint", handleAfterPrint);

        const timeoutId = window.setTimeout(() => window.print(), 0);

        return () => {
            window.clearTimeout(timeoutId);
            window.removeEventListener("afterprint", handleAfterPrint);
        };
    }, [isPrinting]);

    return (
        <>
            <div className="space-y-4">
                <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#C9184A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A4133C]"
                >
                    <Printer size={17} aria-hidden="true" />
                    Cetak Struk
                </button>
            </div>

            <style>{`
                .order-receipt-print {
                    display: none;
                }

                @media print {
                    @page {
                        size: A4;
                        margin: 8mm;
                    }

                    #root {
                        display: none !important;
                    }

                    body * {
                        visibility: hidden !important;
                    }

                    .order-receipt-print,
                    .order-receipt-print * {
                        visibility: visible !important;
                    }

                    .order-receipt-print {
                        display: block !important;
                        position: absolute !important;
                        left: 0 !important;
                        top: 0 !important;
                        box-sizing: border-box !important;
                        width: 194mm !important;
                        max-width: none !important;
                        margin: 0 !important;
                        padding: 0 !important;
                        box-shadow: none !important;
                        border: none !important;
                        font-size: 9pt !important;
                        line-height: 1.2 !important;
                        break-inside: avoid;
                        page-break-inside: avoid;
                    }

                    .order-receipt-print > div {
                        padding-top: 3mm !important;
                        padding-bottom: 3mm !important;
                    }

                    .order-receipt-print h1 {
                        margin: 0 !important;
                        font-size: 20pt !important;
                        line-height: 1.1 !important;
                    }

                    .order-receipt-print h2 {
                        margin-bottom: 2mm !important;
                        font-size: 10pt !important;
                    }

                    .order-receipt-print p,
                    .order-receipt-print span {
                        line-height: 1.2 !important;
                    }

                    .order-receipt-print .text-sm {
                        font-size: 9pt !important;
                    }

                    .order-receipt-print .text-xs {
                        font-size: 8pt !important;
                    }

                    .order-receipt-print .text-base {
                        font-size: 10pt !important;
                    }

                    .order-receipt-print .space-y-4 > :not([hidden]) ~ :not([hidden]) {
                        margin-top: 2mm !important;
                    }

                    .order-receipt-print .space-y-3 > :not([hidden]) ~ :not([hidden]) {
                        margin-top: 1.5mm !important;
                    }

                    .order-receipt-print .space-y-2 > :not([hidden]) ~ :not([hidden]) {
                        margin-top: 1mm !important;
                    }

                    .order-receipt-print .mt-1,
                    .order-receipt-print .mt-2,
                    .order-receipt-print .mt-3,
                    .order-receipt-print .mt-4 {
                        margin-top: 1mm !important;
                    }

                    .order-receipt-print .mb-3,
                    .order-receipt-print .mb-4 {
                        margin-bottom: 2mm !important;
                    }

                    .order-receipt-print .p-3 {
                        padding: 2mm !important;
                    }

                    .order-receipt-print .pt-3,
                    .order-receipt-print .pt-6 {
                        padding-top: 2mm !important;
                    }

                    .order-receipt-print .pb-3 {
                        padding-bottom: 2mm !important;
                    }

                    .order-receipt-print .border-b {
                        break-inside: avoid;
                        page-break-inside: avoid;
                    }

                    .no-print {
                        display: none !important;
                    }
                }
            `}</style>

            {isPrinting && createPortal(
                <div className="order-receipt-print mx-auto max-w-2xl rounded-xl border border-gray-200 bg-white p-6 text-gray-800 shadow-sm sm:p-8">
                {/* Header */}
                <div className="border-b-2 border-dashed border-[#C9184A] pb-5 text-center">
                    <h1 className="text-3xl font-extrabold tracking-wide text-[#C9184A]">
                        SoeSweet
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Fresh, Sweet, and Delicious
                    </p>

                    <p className="mt-3 text-xs text-gray-500">
                        STRUK PESANAN
                    </p>
                </div>

                {/* Order Information */}
                <div className="grid grid-cols-2 gap-4 border-b border-gray-200 py-5 text-sm">
                    <div>
                        <p className="text-xs text-gray-500">
                            Nomor Pesanan
                        </p>
                        <p className="mt-1 font-bold">
                            #{order.id_order}
                        </p>
                    </div>

                    <div className="text-right">
                        <p className="text-xs text-gray-500">
                            Tanggal Pesanan
                        </p>
                        <p className="mt-1 font-medium">
                            {formatDate(order.createdAt)}
                        </p>
                    </div>
                </div>

                {/* Customer Information */}
                <div className="border-b border-gray-200 py-5">
                    <h2 className="mb-3 text-sm font-bold text-[#C9184A]">
                        Informasi Pelanggan
                    </h2>

                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between gap-4">
                            <span className="text-gray-500">Nama</span>
                            <span className="text-right font-medium">
                                {order.nama_penerima || order.user?.nama || "-"}
                            </span>
                        </div>

                        <div className="flex justify-between gap-4">
                            <span className="text-gray-500">No. HP</span>
                            <span className="text-right font-medium">
                                {order.no_hp_penerima || order.user?.no_hp || "-"}
                            </span>
                        </div>

                        <div className="flex justify-between gap-4">
                            <span className="text-gray-500">Pengiriman</span>
                            <span className="text-right font-medium">
                                {order.tipe_pengiriman === "delivery"
                                    ? "Diantar"
                                    : "Ambil di tempat"}
                            </span>
                        </div>

                        {order.tipe_pengiriman === "delivery" && (
                            <div className="flex justify-between gap-4">
                                <span className="shrink-0 text-gray-500">
                                    Alamat
                                </span>
                                <span className="text-right font-medium">
                                    {order.alamat_pengiriman || "-"}
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Product List */}
                <div className="border-b border-gray-200 py-5">
                    <h2 className="mb-4 text-sm font-bold text-[#C9184A]">
                        Detail Pesanan
                    </h2>

                    <div className="space-y-4">
                        {order.orderItems?.map((item) => (
                            <div
                                key={item.id_order_item}
                                className="border-b border-dashed border-gray-200 pb-3 last:border-0"
                            >
                                <div className="flex justify-between gap-4 text-sm">
                                    <div>
                                        <p className="font-semibold">
                                            {item.product?.nama_product || "Produk"}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-500">
                                            {item.quantity} x {formatRupiah(item.harga_satuan)}
                                        </p>
                                    </div>

                                    <p className="shrink-0 font-semibold">
                                        {formatRupiah(item.total_harga)}
                                    </p>
                                </div>

                                {item.variants && item.variants.length > 0 && (
                                    <div className="mt-2 rounded-lg bg-gray-50 p-3">
                                        <p className="mb-1 text-xs font-semibold text-gray-500">
                                            Varian:
                                        </p>

                                        {item.variants.map((variant) => (
                                            <div
                                                key={variant.id_order_item_variant}
                                                className="flex justify-between text-xs text-gray-600"
                                            >
                                                <span>
                                                    {variant.varian?.nama_varian || "Varian"}
                                                </span>
                                                <span>
                                                    {variant.jumlah} pcs
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}

                        {(!order.orderItems || order.orderItems.length === 0) && (
                            <p className="text-center text-sm text-gray-400">
                                Tidak ada detail produk.
                            </p>
                        )}
                    </div>
                </div>

                {/* Payment Summary */}
                <div className="space-y-3 border-b border-gray-200 py-5 text-sm">
                    <div className="flex justify-between gap-4">
                        <span className="text-gray-500">Subtotal</span>
                        <span>{formatRupiah(order.subtotal)}</span>
                    </div>

                    <div className="flex justify-between gap-4">
                        <span className="text-gray-500">Ongkos Kirim</span>
                        <span>{formatRupiah(order.ongkir)}</span>
                    </div>

                    <div className="flex justify-between gap-4 border-t border-dashed border-gray-200 pt-3 text-base font-bold">
                        <span>Total Pembayaran</span>
                        <span className="text-[#C9184A]">
                            {formatRupiah(order.total_harga)}
                        </span>
                    </div>
                </div>

                {/* Payment Information */}
                <div className="border-b border-gray-200 py-5">
                    <h2 className="mb-3 text-sm font-bold text-[#C9184A]">
                        Informasi Pembayaran
                    </h2>

                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between gap-4">
                            <span className="text-gray-500">
                                Metode Pembayaran
                            </span>
                            <span className="text-right font-medium">
                                {getPaymentMethod(order)}
                            </span>
                        </div>

                        <div className="flex justify-between gap-4">
                            <span className="text-gray-500">
                                Status Pembayaran
                            </span>
                            <span className="text-right font-medium">
                                {order.payment
                                    ? paymentStatusLabels[order.payment.status_payment] ||
                                      order.payment.status_payment
                                    : "Belum ada pembayaran"}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Notes */}
                {(order.catatan || order.catatan_alamat_pengiriman) && (
                    <div className="border-b border-gray-200 py-5">
                        <h2 className="mb-2 text-sm font-bold text-[#C9184A]">
                            Catatan Pesanan
                        </h2>

                        {order.catatan && (
                            <p className="text-sm text-gray-600">
                                {order.catatan}
                            </p>
                        )}

                        {order.catatan_alamat_pengiriman && (
                            <p className="mt-1 text-sm text-gray-600">
                                {order.catatan_alamat_pengiriman}
                            </p>
                        )}
                    </div>
                )}

                {/* Footer */}
                <div className="pt-6 text-center">
                    <p className="text-sm font-semibold text-[#C9184A]">
                        Terima kasih telah memesan di SoeSweet!
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                        Semoga harimu semanis SoeSweet.
                    </p>
                </div>
                </div>,
                document.body
            )}
        </>
    );
};

export default OrderReceipt;