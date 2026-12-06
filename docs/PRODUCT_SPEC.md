# SpendWise — Product Specification

## Product
SpendWise is a personal budgeting and expense-awareness tool. The first release is a manual-entry finance organiser, not a bank and not a payment processor.

## Target users
Individuals, students, households and small informal groups who want a clearer view of spending and savings.

## MVP journey
Create account → set base currency and budget period → create categories → record income and expenses → view balances and trends → set savings goals → export records.

## MVP modules
1. Authentication and profile
2. Currency and locale preferences
3. Accounts/wallet labels (manual tracking only)
4. Income and expense transactions
5. Categories and recurring transaction templates
6. Monthly budgets and category limits
7. Savings goals and progress
8. Dashboard with spending breakdown and trends
9. CSV export and account deletion

## Core data model
User, Profile, MoneyAccount, Category, Transaction, BudgetPeriod, BudgetLimit, SavingsGoal, RecurringTemplate.

## Financial correctness
Store monetary amounts as integer minor units (e.g. kobo), never floating-point values. Store currency on each account/transaction. Never silently combine different currencies. Use database transactions for multi-record changes. Clearly distinguish planned, pending and recorded values. Date handling must respect the user's selected timezone.

## Security and privacy
Strict row-level security for every user-owned record. No bank credentials or card data in MVP. Do not claim bank synchronisation. Protect exports and avoid logging financial descriptions or amounts unnecessarily.

## Suggested stack
Next.js, TypeScript, Tailwind, PostgreSQL/Supabase, Zod validation, Recharts, Vitest and Playwright.

## Non-goals for MVP
No lending, investment recommendations, custody of funds, payment initiation or automatic bank connections.

## Acceptance criteria
- Totals reconcile with transaction records.
- Editing/deleting a transaction updates all relevant summaries.
- Currency mismatch is never silently aggregated.
- Budgets and savings progress are tested against edge cases.
- Users cannot access another user's records.
- CSV exports are accurate and properly escaped.
