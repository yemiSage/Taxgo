import type { IconName } from "@/components/ui/icon";
import { links } from "./links";

export type Audience = {
  id: string;
  title: string;
  text: string;
  points: { icon: IconName; label: string }[];
  app: string;
  href: string;
  photo: string;
  /** Which part of the photo to keep when it is cropped. */
  position?: string;
  /** Wide photos sit at the top and fade into solid green. */
  fade?: boolean;
};

export const audiences: Audience[] = [
  {
    id: "freelancers",
    title: "For freelancers",
    text: "Send quotes, invoice clients and follow up on late payments.",
    points: [
      { icon: "receipt-edit-bulk", label: "Quotes customers accept online" },
      { icon: "card-tick-bulk", label: "Pay now with Paystack or Stripe" },
      { icon: "bell-bulk", label: "Reminders before and after the due date" },
      { icon: "refresh-bulk", label: "Recurring invoices" },
    ],
    app: "GO Invoicing",
    href: links.invoicing,
    photo: "/images/photos/freelancers.webp",
    position: "50% 12%",
  },
  {
    id: "small-businesses",
    title: "For small businesses",
    text: "Track daily sales and expenses and balance your books.",
    points: [
      { icon: "edit-2-bulk", label: "Record transactions in plain language" },
      { icon: "document-upload-bulk", label: "Upload receipts and bank statements" },
      { icon: "bank-bulk", label: "Match bank entries to your records" },
      { icon: "chart-2-bulk", label: "Share reports with your accountant" },
    ],
    app: "TG Micro Accounting",
    href: links.microAccounting,
    photo: "/images/photos/small-businesses.webp",
  },
  {
    id: "growing-companies",
    title: "For growing companies",
    text: "Manage sales, supplier bills and inventory in one ledger.",
    points: [
      { icon: "archive-book-bulk", label: "Double-entry bookkeeping" },
      { icon: "receipt-item-bulk", label: "Sales, purchases and supplier bills" },
      { icon: "box-bulk", label: "Stock levels and inventory value" },
      { icon: "calculator-bulk", label: "Tax settings for multiple countries" },
    ],
    app: "TG Accounting",
    href: links.accounting,
    photo: "/images/photos/growing-companies.webp",
    fade: true,
  },
  {
    id: "shops-and-restaurants",
    title: "Shops and restaurants",
    text: "Take orders, manage shifts and update stock with each sale.",
    points: [
      { icon: "barcode-bulk", label: "Barcode scanning and scale labels" },
      { icon: "card-pos-bulk", label: "Cash tracking by shift" },
      { icon: "monitor-bulk", label: "Table orders sent to the kitchen" },
      { icon: "shop-bulk", label: "Stock updates with every sale" },
    ],
    app: "TG Retail Xpress",
    href: links.retail,
    photo: "/images/photos/shops-and-restaurants.webp",
    fade: true,
  },
  {
    id: "distributors",
    title: "Distributors and manufacturers",
    text: "Track stock from the factory floor to the customer’s door.",
    points: [
      { icon: "box-bulk", label: "Stock across multiple warehouses" },
      { icon: "routing-bulk", label: "Van sales and delivery routes" },
      { icon: "truck-bulk", label: "Quotes, orders and delivery notes" },
      { icon: "setting-2-bulk", label: "Production planning with TG Manufacturing" },
    ],
    app: "TG Distribution & Warehousing",
    href: links.distribution,
    photo: "/images/photos/distributors.webp",
    position: "47% 50%",
  },
  {
    id: "churches",
    title: "Churches and non-profits",
    text: "Record donations and track how each fund is used.",
    points: [
      { icon: "heart-bulk", label: "Tithes, offerings and donations" },
      { icon: "receipt-text-bulk", label: "Giving statements for each donor" },
      { icon: "category-bulk", label: "Donations split across funds" },
      { icon: "chart-2-bulk", label: "Reports for your accountant" },
    ],
    app: "TG Micro Accounting",
    href: links.microAccounting,
    photo: "/images/photos/churches.webp",
    position: "50% 0%",
  },
];
