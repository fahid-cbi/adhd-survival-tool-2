import { BASE_PRODUCT, OrderBump } from "./checkout-data";

interface OrderSummarySectionProps {
  baseChecked: boolean;
  selectedBumpList: OrderBump[];
  appliedCoupon: { code: string; discount: number } | null;
  orderTotal: number;
}

export function OrderSummarySection({
  baseChecked,
  selectedBumpList,
  appliedCoupon,
  orderTotal,
}: OrderSummarySectionProps) {
  return (
    <div className="border-t border-neutral-200 pt-3">
      <div className="text-center text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2">
        Order summary
      </div>

      <div className="grid grid-cols-12 text-[11px] font-semibold text-neutral-500 pb-1 uppercase">
        <span className="col-span-8">Item</span>
        <span className="col-span-2 text-center">Quantity</span>
        <span className="col-span-2 text-right">Amount</span>
      </div>

      <div className="divide-y divide-neutral-100 text-xs">
        {baseChecked && (
          <div className="grid grid-cols-12 py-1.5 text-neutral-800">
            <span className="col-span-8 font-medium">{BASE_PRODUCT.title}</span>
            <span className="col-span-2 text-center text-neutral-600">1</span>
            <span className="col-span-2 text-right font-semibold text-neutral-900">
              ${BASE_PRODUCT.price.toFixed(2)}
            </span>
          </div>
        )}

        {selectedBumpList.map((bump) => (
          <div
            key={bump.id}
            className="grid grid-cols-12 py-1.5 text-neutral-800"
          >
            <span className="col-span-8 font-medium text-[#b45309]">
              {bump.title.replace(/ · \$\d+.*$/, "")}
            </span>
            <span className="col-span-2 text-center text-neutral-600">1</span>
            <span className="col-span-2 text-right font-semibold text-neutral-900">
              ${bump.price.toFixed(2)}
            </span>
          </div>
        ))}

        {appliedCoupon && (
          <div className="grid grid-cols-12 py-1.5 text-emerald-600">
            <span className="col-span-8 font-medium">
              Discount ({appliedCoupon.code})
            </span>
            <span className="col-span-2 text-center">1</span>
            <span className="col-span-2 text-right font-semibold">
              -${appliedCoupon.discount.toFixed(2)}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-2.5 border-t border-neutral-300 font-bold text-sm sm:text-base">
        <span className="text-neutral-900">Order Total</span>
        <span className="text-neutral-900 text-base sm:text-lg">
          ${orderTotal.toFixed(2)}
        </span>
      </div>
    </div>
  );
}
