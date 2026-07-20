import type { CartLine } from "@/context/CartContext";
import type { Coupon, Product, ShippingMethod } from "@/lib/types";
import { siteConfig, whatsappLink } from "@/lib/config";
import { formatPrice } from "@/lib/utils";

export function buildCartOrderMessage(
  lines: CartLine[],
  orderTotal: number,
): string {
  const productBlocks = lines.map((line) => {
    const block = [
      `• ${line.product.name}`,
      `כמות: ${line.quantity}`,
      `מחיר ליחידה: ${formatPrice(line.product.price)}`,
    ];

    if (line.quantity > 1) {
      block.push(`סה"כ למוצר: ${formatPrice(line.lineTotal)}`);
    }

    return block.join("\n");
  });

  return [
    `שלום ${siteConfig.name}, אשמח להזמין:`,
    ...productBlocks,
    "",
    `סה"כ לתשלום: ${formatPrice(orderTotal)}`,
  ].join("\n");
}

export function computeCartTotal(
  subtotal: number,
  appliedCoupon: Coupon | null,
  shippingMethod: ShippingMethod,
): number {
  const discount = appliedCoupon
    ? Math.round((subtotal * appliedCoupon.percentOff) / 100)
    : 0;
  const freeShippingEligible =
    subtotal >= siteConfig.shipping.freeShippingThreshold;
  const shippingCost =
    shippingMethod.id === "pickup"
      ? 0
      : freeShippingEligible
        ? 0
        : shippingMethod.price;

  return Math.max(0, subtotal - discount) + shippingCost;
}

export function projectCartLines(
  currentLines: CartLine[],
  product: Product,
  variantId: string,
  quantity: number,
): CartLine[] {
  const variant = product.variants.find((v) => v.id === variantId);
  if (!variant) return currentLines;

  const existing = currentLines.find(
    (line) => line.productId === product.id && line.variantId === variantId,
  );

  if (existing) {
    const nextQuantity = existing.quantity + quantity;
    return currentLines.map((line) =>
      line.productId === product.id && line.variantId === variantId
        ? {
            ...line,
            quantity: nextQuantity,
            lineTotal: product.price * nextQuantity,
          }
        : line,
    );
  }

  return [
    ...currentLines,
    {
      productId: product.id,
      variantId,
      quantity,
      product,
      variantName: variant.name,
      lineTotal: product.price * quantity,
    },
  ];
}

export function getWhatsAppOrderUrl(
  lines: CartLine[],
  orderTotal: number,
  phone = siteConfig.contact.whatsapp,
): string {
  return whatsappLink(buildCartOrderMessage(lines, orderTotal), phone);
}
