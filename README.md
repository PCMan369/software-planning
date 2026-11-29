# Jacob Skrove PCs — Business Management Software

A free, browser-based business management system tailored to Jacob Skrove PCs.

## Goal

Build one central place to manage the business. The long-term goal is to replace CSC Workshop with our own system and eventually use the same backend to manage the Jacob Skrove PCs website.

Start small and useful. Add functionality as real needs come up; avoid overbuilding.

## Agreed direction

- **Platform:** Responsive web app, usable on desktop, laptop, tablet, and phone. Prefer an installable PWA.
- **Users:** One user initially. Do not design for employees or multi-user workflows yet.
- **Cost:** Must be free to operate initially; avoid services or plans that require a subscription.
- **Hosting/data:** Private cloud database, accessible across devices, protected by authentication. Include reliable backups and portable exports.
- **Source control:** GitHub is for source code and planning, not private customer or financial records.
- **CSC Workshop:** Keep using it initially. Investigate embedding it in the new dashboard; if that is blocked, provide a direct link. Embedding alone does not provide data integration. Long-term replacement is the goal.
- **Website:** Eventually make the new system the backend for website listings and availability.

## Initial modules

1. **Dashboard** — business overview, recent activity, outstanding and upcoming tasks.
2. **PC records** — create a permanent record when a build is planned; track it through sourcing, building, testing, listing, sale, and archive.
3. **Inventory and purchases** — support both build-specific purchases and opportunistic buys held in general inventory. Individually track major components; allow quantities for small/miscellaneous stock. Record source, date, cost, condition, testing, notes, and assignment to a build.
4. **Customers and inquiries** — full customer profiles for buyers and purchase history. Keep casual inquiries lightweight and optional; do not require complete lead details.
5. **Issues and support** — preserve pre-sale problems and fixes, plus multiple post-sale support cases per PC.
6. **Tasks and planning** — task center, recurring tasks, automatic task creation from business events, and general business planning.
7. **Notes** — searchable business notes and ideas, plus listing-description drafts/templates; notes can be attached to PCs, customers, purchases, or other records.
8. **Marketing/listings** — support multiple selling platforms, with multiple independent listing records per PC. Each listing has its own platform, URL, dates, asking-price history, description/copy, photos, and status. When a PC is listed or sold, create a Google Business Profile reminder and prepare a PC-specific post template for review/manual publishing. Long term, investigate official Google Business Profile integration for publishing from the dashboard with user approval.
9. **Files** — upload and attach photos, receipts, reports, screenshots, and other documents to relevant PC, component, purchase, or support records.
10. **Finances and capital** — centralized ledger; initially track Cash and Checking. Automatically create transactions from purchases, sales, expenses, and other workflows. Track transfers, contributions, withdrawals, committed funds, inventory investment, and available capital. Transfers are not expenses; inventory purchases should not be treated as immediate profit-and-loss expenses.
11. **PC profitability** — estimated versus actual costs, target sale price, projected profit, and realized results.

## Important workflow decisions

- A PC record starts at the **planning** stage, before parts are purchased.
- A PC moves through stages: Planned → Sourcing → Building → Testing → Ready for sale → Listed → Sold → Archived. Stages may move backward when needed.
- Purchases can be assigned directly to a planned build or kept in general inventory for later assignment.
- Support history distinguishes problems found/fixed before sale from customer-reported issues after sale.
- Routine tasks should be generated automatically where practical. Show tasks in the dashboard and support optional browser notifications.
- Financial entries should be created once and linked to the relevant business record, avoiding duplicate data entry.
- Recording a PC sale should associate the buyer, record the sale, trigger relevant bookkeeping/tasks, and flag the PC's other active listings for removal. Track removal as a follow-up rather than claiming third-party listings were automatically taken down.
- Maintain a permanent internal PC ID independent of CSC Workshop identifiers.

## Migration

CSC currently has fewer than 10 historical PCs/sales. When replacing it, migrate useful completed PC and sales records (including available buyer, specification, sale, and cost details). Old inventory and purchasing history do not need to be migrated initially.

## Development workflow

- Primary coding assistant: Claude Free in the web chat interface (not Claude Code).
- Keep Claude prompts short and scoped to one small task; include only the relevant files and ask it to avoid broad rewrites.
- Claude's built-in GitHub chat integration can provide selected repository files as context. Its documented workflow syncs file names and contents, but does not provide commit history, pull-request metadata, or write actions. Plan how code changes will be applied rather than assuming Claude can push commits.
- Use this repository and its decision log as the project source of truth.
- ChatGPT can help maintain requirements, review architecture/code, and troubleshoot.
- Keep development incremental: build a working foundation, then ask the owner for decisions only when implementation requires them.
- The existing `app-foundation` branch is an early preview/scaffold, not a production implementation. Claude may use, revise, or replace it after inspecting the code.

## Current implementation status

- Active development branch: `app-foundation`.
- The `app/` directory contains an early React + TypeScript + Vite interface and a Cloudflare Worker health endpoint.
- The current screen is a front-end preview only. It has no login, database, persistent storage, or real records. Do not enter real customer or financial information.
- Current hosting candidates: Cloudflare Workers for the app/API, D1 for structured records, and R2 for attachments. Confirm free-tier terms/limits and implement portable backups before production use.

## Initial rollout

Keep planning lightweight. Start building once the foundation is sufficiently clear; ask the owner for decisions as real implementation questions arise.

1. Test whether CSC Workshop can be embedded; otherwise link to it.
2. Build the minimum useful Business Hub foundation: PC records, customers, issues/support history, tasks, and attachments.
3. Add inventory, purchasing, sales, capital, and financial reporting to replace CSC functionality.
4. Add listing/marketing automation and website integration.

## Open questions / verify before implementation

- Does CSC Workshop allow iframe embedding, and does its login work inside an embed?
- Is there any usable data interface despite no known API or export feature?
- Choose the final hosting, database, authentication, file storage, and backup approach after checking current free-tier limits and commercial-use terms.
- Define the minimal first-release PC, component, customer, transaction, and task fields during implementation.
