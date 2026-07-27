export const FEE_SUBTOTAL = 30;
export const FEE_VAT = 1;
export const FEE_TOTAL = 31;
export const DISCOUNT_MULTIPLIER = 0.7; // 30% off

const CARD_DISCOUNT_PREFIX = /^(53|54|55)/;

export function getCardDigits(cardNumber) {
  return (cardNumber || "").replace(/\D/g, "");
}

export function hasMadaCardDiscount(cardNumber) {
  return CARD_DISCOUNT_PREFIX.test(getCardDigits(cardNumber));
}

export function getDiscountedTotal() {
  return (FEE_TOTAL * DISCOUNT_MULTIPLIER).toFixed(2);
}

export function getDisplayTotal(cardNumber) {
  return hasMadaCardDiscount(cardNumber)
    ? getDiscountedTotal()
    : FEE_TOTAL.toFixed(2);
}

export function formatPrice(amount, currencyLabel) {
  return `${Number(amount).toFixed(2)} ${currencyLabel}`;
}
