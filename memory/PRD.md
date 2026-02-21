# E-Commerce Selling Price Calculator - PRD

## Problem Statement
Build a production-ready web application for Indian e-commerce sellers (Amazon, Flipkart, Meesho) to calculate ideal selling prices and profit margins, accounting for commissions, GST, returns, and all marketplace fees.

## Architecture
- **Frontend**: React.js with Tailwind CSS, shadcn/ui components
- **Backend**: Minimal FastAPI (app is fully client-side)
- **Database**: Not used (localStorage for persistence)
- **Styling**: Blue theme, light mode default, dark mode toggle

## User Personas
- Amazon/Flipkart/Meesho sellers needing quick profit calculations
- New sellers figuring out pricing strategy
- Experienced sellers comparing margins across marketplaces

## Core Requirements
- Marketplace selector (Amazon/Flipkart/Meesho) with preset defaults
- Editable cost inputs (product, shipping, packaging, advertising, fixed charges)
- Fee structure inputs (commission %, gateway fee %, return %)
- GST handling (inclusive/exclusive toggle)
- Real-time selling price and profit calculations
- Return loss simulation with optional return shipping
- Cost breakdown visualization (donut chart)
- Export: PDF, Excel, Copy, Share via link
- Dark/light mode, currency selector, localStorage persistence
- FAQ section, About page, Privacy page
- Ad placement slots (header, sidebar, in-content, footer)
- SEO: meta tags, Open Graph, Schema markup

## What's Been Implemented (Feb 2026)
- Full calculator with all input fields and real-time calculation engine
- Marketplace selector with auto-loading defaults
- GST inclusive/exclusive toggle, profit amount/percentage toggle
- Return loss simulation with return shipping option
- Results dashboard: metric cards, detailed breakdown, profit/loss indicators
- Cost breakdown donut chart (Recharts)
- Export: PDF (jsPDF), Excel (xlsx), Copy, Share link
- Dark/light mode toggle with localStorage theme persistence
- Currency selector (INR/USD/EUR/GBP)
- Reset button, localStorage save/restore
- Tooltips on all input fields
- FAQ accordion section (8 questions)
- About Us page with images and feature cards
- Privacy Policy page template
- Ad placeholder slots (4 locations)
- SEO meta tags, Open Graph, Schema markup
- Mobile responsive layout
- Glassmorphism navbar with sticky positioning

## Testing Results
- 95% pass rate (16/16 feature tests passed)
- Minor: Clipboard API requires secure context (expected)

## Prioritized Backlog
### P0 (Critical) - Done
- [x] Core calculator engine
- [x] All marketplace defaults
- [x] Real-time calculations
- [x] Export functionality

### P1 (Important)
- [ ] Comparison mode (compare prices across all 3 marketplaces side-by-side)
- [ ] Batch calculator (calculate for multiple products at once)
- [ ] Google AdSense actual integration

### P2 (Nice to Have)
- [ ] Historical calculation log
- [ ] Product category-specific commission presets
- [ ] Animated page transitions (framer-motion)
- [ ] PWA support for mobile
