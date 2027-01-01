/** Every icon lives in public/icons.svg. Icons take the colour of the text around them. */
export type IconName =
  | "about-us"
  | "all-features"
  | "archive-book-bulk"
  | "arrow-right"
  | "bank"
  | "bank-bulk"
  | "barcode-bulk"
  | "bell-bulk"
  | "book"
  | "box"
  | "box-bulk"
  | "building"
  | "building-24"
  | "calculator"
  | "calculator-bulk"
  | "card-pos-bulk"
  | "card-tick-bulk"
  | "category-bulk"
  | "chart-2-bulk"
  | "chevron-down"
  | "chevron-right"
  | "close"
  | "contact-us"
  | "document-bulk"
  | "document-upload-bulk"
  | "edit-2-bulk"
  | "facebook"
  | "flag-bulk"
  | "gear"
  | "globe"
  | "heart-bulk"
  | "help-and-support"
  | "help-center"
  | "how-it-works"
  | "instagram"
  | "mail"
  | "menu"
  | "minus"
  | "minus-24"
  | "minus-small"
  | "monitor-bulk"
  | "partners"
  | "people"
  | "plus"
  | "plus-24"
  | "receipt"
  | "receipt-edit-bulk"
  | "receipt-item-bulk"
  | "receipt-text-bulk"
  | "refresh-bulk"
  | "routing-bulk"
  | "setting-2-bulk"
  | "shop"
  | "shop-24"
  | "shop-bulk"
  | "sun"
  | "task-bulk"
  | "tax-coverage-by-country"
  | "theme"
  | "tick-circle"
  | "tick-solid"
  | "truck"
  | "truck-bulk"
  | "user-tag"
  | "users"
  | "users-24"
  | "users-bulk"
  | "wallet"
  | "what-s-new"
  | "whatsapp"
  | "work-with-an-accountant";

export function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
    >
      <use href={`/icons.svg#${name}`} />
    </svg>
  );
}
