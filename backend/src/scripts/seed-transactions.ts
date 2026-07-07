/**
 * Seed script — populates the transactions collection with realistic data.
 * Run:  bun run src/scripts/seed-transactions.ts
 */
import mongoose from "mongoose";
import "dotenv/config";
import { Transaction } from "../models/Transaction";

const MONGO_URI = process.env.MONGO_URI as string;

/** Matches the frontend logo helper: domain → /logos/domain-com.png */
const logo = (domain: string) => `/logos/${domain.replace(/\./g, "-")}.png`;

const transactions = [
  { accountId: "acc_main", amount: -9.99, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "Spotify", transactionId: "INV_920076", logo: logo("spotify.com"), description: "Monthly subscription", counterpartyName: "Spotify AB, Stockholm, SE", category: "Entertainment", date: new Date("2026-04-10"), paymentMethod: "card", paymentLast4: "4589" },
  { accountId: "acc_main", amount: -120.00, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "AWS Cloud Services", transactionId: "INV_918263", logo: "/logos/aws-amazon-com.svg", description: "Cloud hosting", counterpartyName: "Amazon Web Services, Seattle, WA", category: "Technology", date: new Date("2026-04-09"), paymentMethod: "card", paymentLast4: "4589" },
  { accountId: "acc_main", amount: 4250.00, currency: "USD", type: "CREDIT", status: "COMPLETED", merchant: "Stripe Payout", transactionId: "TXN_847291", logo: logo("stripe.com"), description: "Revenue payout", counterpartyName: "Stripe Inc, San Francisco, CA", category: "Income", date: new Date("2026-04-08"), paymentMethod: "bank_transfer" },
  { accountId: "acc_main", amount: -15.00, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "Figma Pro", transactionId: "INV_773920", logo: logo("figma.com"), description: "Design tool subscription", counterpartyName: "Figma Inc, San Francisco, CA", category: "Design", date: new Date("2026-04-07"), paymentMethod: "card", paymentLast4: "7321" },
  { accountId: "acc_main", amount: -20.00, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "ChatGPT Plus", transactionId: "INV_920077", logo: logo("openai.com"), description: "AI assistant subscription", counterpartyName: "OpenAI LLC, San Francisco, CA", category: "AI Tools", date: new Date("2026-04-06"), paymentMethod: "card", paymentLast4: "4589" },
  { accountId: "acc_main", amount: -12.00, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "Google Workspace", transactionId: "INV_661204", logo: logo("google.com"), description: "Productivity suite", counterpartyName: "Google LLC, Mountain View, CA", category: "Productivity", date: new Date("2026-04-05"), paymentMethod: "card", paymentLast4: "4589" },
  { accountId: "acc_main", amount: 8500.00, currency: "USD", type: "CREDIT", status: "COMPLETED", merchant: "Client Payment", transactionId: "TXN_559831", logo: logo("paypal.com"), description: "Project payment received", counterpartyName: "PayPal Holdings, San Jose, CA", category: "Income", date: new Date("2026-04-04"), paymentMethod: "bank_transfer" },
  { accountId: "acc_main", amount: -24.50, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "Uber", transactionId: "INV_882341", logo: logo("uber.com"), description: "Ride fare", counterpartyName: "Uber Technologies, San Francisco, CA", category: "Transport", date: new Date("2026-04-03"), paymentMethod: "card", paymentLast4: "9012" },
  { accountId: "acc_main", amount: -15.99, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "Netflix", transactionId: "INV_773001", logo: logo("netflix.com"), description: "Streaming subscription", counterpartyName: "Netflix Inc, Los Gatos, CA", category: "Entertainment", date: new Date("2026-04-02"), paymentMethod: "card", paymentLast4: "4589" },
  { accountId: "acc_main", amount: -89.99, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "Amazon", transactionId: "INV_990123", logo: logo("amazon.com"), description: "Online purchase", counterpartyName: "Amazon.com Inc, Seattle, WA", category: "Shopping", date: new Date("2026-04-01"), paymentMethod: "card", paymentLast4: "4589" },
  { accountId: "acc_main", amount: -6.75, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "Starbucks", transactionId: "INV_445501", logo: logo("starbucks.com"), description: "Coffee purchase", counterpartyName: "Starbucks Corp", category: "Food & Dining", date: new Date("2026-03-31"), paymentMethod: "card", paymentLast4: "9012" },
  { accountId: "acc_main", amount: -32.40, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "DoorDash", transactionId: "INV_334112", logo: logo("doordash.com"), description: "Food delivery", counterpartyName: "DoorDash Inc", category: "Food & Dining", date: new Date("2026-03-30"), paymentMethod: "card", paymentLast4: "4589" },
  { accountId: "acc_main", amount: -54.99, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "Adobe Creative Cloud", transactionId: "INV_221098", logo: logo("adobe.com"), description: "Creative suite subscription", counterpartyName: "Adobe Inc, San Jose, CA", category: "Design", date: new Date("2026-03-29"), paymentMethod: "card", paymentLast4: "7321" },
  { accountId: "acc_main", amount: -8.75, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "Slack", transactionId: "INV_110987", logo: logo("slack.com"), description: "Team communication tool", counterpartyName: "Salesforce (Slack)", category: "Productivity", date: new Date("2026-03-28"), paymentMethod: "card", paymentLast4: "4589" },
  { accountId: "acc_main", amount: -4.00, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "GitHub Pro", transactionId: "INV_998877", logo: logo("github.com"), description: "Developer tools", counterpartyName: "GitHub Inc, San Francisco, CA", category: "Technology", date: new Date("2026-03-27"), paymentMethod: "card", paymentLast4: "4589" },
  { accountId: "acc_main", amount: -10.00, currency: "USD", type: "DEBIT", status: "PENDING", merchant: "Notion", transactionId: "INV_887766", logo: logo("notion.so"), description: "Workspace subscription", counterpartyName: "Notion Labs", category: "Productivity", date: new Date("2026-03-26"), paymentMethod: "card", paymentLast4: "7321" },
  { accountId: "acc_main", amount: -20.00, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "Vercel Pro", transactionId: "INV_776655", logo: logo("vercel.com"), description: "Hosting platform", counterpartyName: "Vercel Inc, San Francisco, CA", category: "Technology", date: new Date("2026-03-25"), paymentMethod: "card", paymentLast4: "4589" },
  { accountId: "acc_main", amount: -29.99, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "LinkedIn Premium", transactionId: "INV_665544", logo: logo("linkedin.com"), description: "Professional networking", counterpartyName: "LinkedIn Corp", category: "Productivity", date: new Date("2026-03-24"), paymentMethod: "card", paymentLast4: "9012" },
  { accountId: "acc_main", amount: -2.99, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "Apple iCloud+", transactionId: "INV_554433", logo: logo("apple.com"), description: "Cloud storage", counterpartyName: "Apple Inc", category: "Technology", date: new Date("2026-03-23"), paymentMethod: "card", paymentLast4: "4589" },
  { accountId: "acc_main", amount: -245.00, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "Airbnb Booking", transactionId: "INV_443322", logo: logo("airbnb.com"), description: "Travel accommodation", counterpartyName: "Airbnb Inc, San Francisco, CA", category: "Travel", date: new Date("2026-03-22"), paymentMethod: "card", paymentLast4: "9012" },
  { accountId: "acc_main", amount: 3200.00, currency: "USD", type: "CREDIT", status: "COMPLETED", merchant: "Freelance Project", transactionId: "TXN_332211", logo: logo("wise.com"), description: "Freelance payment", counterpartyName: "Wise (TransferWise), London, UK", category: "Income", date: new Date("2026-03-21"), paymentMethod: "bank_transfer" },
  { accountId: "acc_main", amount: -67.43, currency: "USD", type: "DEBIT", status: "COMPLETED", merchant: "Target", transactionId: "INV_221100", logo: logo("target.com"), description: "Retail purchase", counterpartyName: "Target Corp", category: "Shopping", date: new Date("2026-03-20"), paymentMethod: "card", paymentLast4: "9012" },
  { accountId: "acc_main", amount: -52.30, currency: "USD", type: "DEBIT", status: "FAILED", merchant: "Shell Gas", transactionId: "INV_110099", logo: logo("shell.com"), description: "Gas station", counterpartyName: "Shell Oil Co", category: "Transport", date: new Date("2026-03-19"), notes: "Card declined — insufficient funds", paymentMethod: "card", paymentLast4: "7321" },
  { accountId: "acc_main", amount: -389.00, currency: "USD", type: "DEBIT", status: "PENDING", merchant: "Delta Airlines", transactionId: "INV_009988", logo: logo("delta.com"), description: "Flight booking", counterpartyName: "Delta Air Lines, Atlanta, GA", category: "Travel", date: new Date("2026-03-18"), paymentMethod: "card", paymentLast4: "9012" },
  { accountId: "acc_main", amount: 142.50, currency: "USD", type: "CREDIT", status: "COMPLETED", merchant: "Dividend — AAPL", transactionId: "TXN_889977", logo: logo("apple.com"), description: "Q1 2026 dividend payment", counterpartyName: "Apple Inc", category: "Income", date: new Date("2026-03-17"), notes: "Q1 2026 dividend payment", paymentMethod: "bank_transfer" },
];

async function seed() {
  console.log("Connecting to MongoDB...");
  await mongoose.connect(MONGO_URI, { dbName: "fintech" });
  console.log("Connected.");

  console.log("Clearing existing transactions...");
  await Transaction.deleteMany({});

  console.log(`Inserting ${transactions.length} transactions...`);
  await Transaction.insertMany(transactions);

  console.log("Done! Seed complete.");
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
