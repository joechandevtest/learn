From helping business to increase foot traffic
Bring customers from one business to another business
No inter connected coupon system, such as buying 2 cups of Blackball bubble tea, cannot directly exchange a (discount) coupon to enter Capilano Suspension Bridge Park
Even a big spender to Tswansen Mill mall is detected, they cannot exchange for coupon to spend in other shopping mall.
Kam Do Bakery and Chow Tai Fook needs to print paper coupon for joint promotion


Objective
Assist in business in Vancouver to travel various small business.

---

# Collaborative Coupon Exchange Platform (Vancouver) - Business Analysis

## 1. Why Do This Project? (Problem Statement & Value Proposition)

### The Problem
* **Fragmented Marketing:** Small and medium-sized businesses (SMBs) in Vancouver (e.g., Kam Do Bakery, Blackball Bubble Tea) and major attractions (e.g., Capilano Suspension Bridge Park, Tsawwassen Mills) operate in marketing silos.
* **Friction in Joint Promotions:** Setting up cross-promotional campaigns currently requires manual coordination, physical paper coupon printing, and manual reconciliation (e.g., Kam Do and Chow Tai Fook printing paper vouchers).
* **Untapped Customer Value:** High-spending customers at one venue cannot seamlessly convert their buying power into incentives for complementary local businesses. There is no automated, interconnected coupon exchange system.

### Value Proposition
* **Cross-Pollination of Foot Traffic:** Drive customers from high-traffic venues directly to local SMBs and vice versa.
* **Zero-Friction Partnerships:** Enable businesses to launch digital, automated cross-promotional campaigns without complex bilateral legal agreements or printed materials.
* **Hyper-Local Discovery:** Support Vancouver's tourism and local economy by guiding tourists and residents along custom, incentivized itineraries.

---

## 2. Expected Difficulties (Key Challenges)

1. **The Cold Start Problem:** 
   * *Challenge:* A coupon exchange network is a two-sided marketplace. It requires a critical mass of participating merchants to attract users, and vice versa.
2. **POS and Technical Integration:**
   * *Challenge:* Integrating with legacy Point-of-Sale (POS) systems across hundreds of diverse merchants is slow, expensive, and technically complex.
3. **Trust, Settlement, and Fraud:**
   * *Challenge:* Preventing coupon duplication or fraudulent redemptions. Furthermore, how do businesses agree on the "clearing value" of exchanged coupons? (e.g., if a Blackball purchase gives a discount at Capilano, who subsidizes that cost?)
4. **Partner Alignment & Brand Control:**
   * *Challenge:* High-end brands (e.g., Chow Tai Fook) may be highly selective about which businesses they cross-promote with to protect their brand equity.

---

## 3. Possible Solutions

1. **Lightweight QR-Code Interface (Zero POS Integration):**
   * *Implementation:* Use a standalone web app for merchants. Staff scan a customer's digital coupon QR code on their phone or tablet, bypassing the POS system entirely for MVP verification.
2. **Dynamic Campaign Creator & Rules Engine:**
   * *Implementation:* Provide a self-serve portal where merchants set their own rules. E.g., *"If a customer spends >$50 at Kam Do Bakery, offer them a 10% coupon for Chow Tai Fook, valid for 48 hours."*
3. **Decentralized Clearing & Virtual Ledger:**
   * *Implementation:* Track exchanges using a simple virtual ledger.
     * *Model A (Pure Barter):* A mutual referral model where clicks/redemptions are traded 1:1 between businesses.
     * *Model B (Settlement Engine):* An automated monthly clearing system where participating businesses settle imbalances through the platform.
4. **Tiered Partnership Directories:**
   * *Implementation:* Introduce "Clubs" or "Tiers" (e.g., Luxury, Food & Beverage, Tourism/Attractions) so merchants can select the categories and quality standards of partners they align with.

---

## 4. Expected Earnings (Monetization Model)

* **Transaction-Based Commission:**
  * Charge a small success fee (e.g., $0.50 to $1.50) or a percentage of the transaction value for every customer successfully referred and redeemed.
* **SaaS Subscription (Freemium Model):**
  * *Free Tier:* Basic cross-promotions with immediate neighbors.
  * *Premium Tier ($29–$79/month):* Advanced target audience analytics, automated matching algorithms, priority search placement, and customizable campaign rules.
* **Sponsored Boosts / Placements:**
  * Allow premium merchants to pay to have their coupons recommended to high-spending users visiting top-tier partners.
* **Local Data & Analytics Insights:**
  * Monetize anonymous, aggregated foot-traffic and cross-shopping data for urban planners, tourism boards (e.g., Destination Vancouver), and marketing agencies.

---

## 5. Detailed Business Model

The core model is an **Inter-Merchant Referral Network** designed as a multi-sided ecosystem:
* **The Currency (Promo Points / Credits):** 
  * Merchants earn credits when they send customers to other businesses (issuing referrals).
  * Merchants spend credits when they receive customers from other businesses (redeeming referrals).
  * *System Balance:* If a business is a net redeemer (receives more foot traffic than it generates), they purchase credits from the platform. If a business is a net issuer, they can cash out or convert credits into platform advertisements.
* **Platform Cut:** The platform acts as the escrow agent and ledger system, taking a transaction fee on every credit purchase and cash-out settlement.

---

## 6. Limitations

* **Integration Resistance:** Merchants are notoriously resistant to changing operational behaviors or training staff to use extra devices/scanners.
* **Incentive Alignment (Symmetric vs. Asymmetric value):** A tourist attraction (e.g., Capilano Suspension Bridge) might feel a referral to a small bakery is less valuable than vice versa, leading to coordination friction.
* **Cold Start Liquidity:** High geographical density is required. A coupon for a bakery in Richmond is useless to a consumer currently shopping in North Vancouver.
* **Fraud/Abuse Risk (Collusion & Spoofing):** Users or merchants fabricating transactions to harvest promotional values or trigger system imbalances.

---

## 7. Application Scenarios & Anti-Fraud Flows

### Core Application Scenario: "The Local Travel Corridor"
1. **Purchase at Issuer:** A customer spends $25 at *Blackball Bubble Tea* in Richmond.
2. **Coupon Generation:** Upon payment, a digital coupon is generated on the customer's mobile app: *"Save $5 at Kam Do Bakery (Richmond Location) within 24 hours."*
3. **Redemption at Receiver:** The customer visits *Kam Do Bakery*, selects their items, and scans their digital coupon.

### Anti-Fraud Verification Flow (Preventing "Cheating" & Abuse)
To prevent customers or employees from fake-redeeming or self-generating coupons without real spending, the platform enforces a **Credit Card Verification Loop**:
* **Credit Card Match Linkage:** During signup, customers securely link their credit card (via Stripe or similar provider) to the coupon platform.
* **Dual-Validation (Validation via Real Transaction):**
  * Instead of just scanning a digital QR code that could be spoofed or reused, the coupon is activated only when a corresponding transaction is processed on the linked credit card at the merchant's physical terminal.
  * *Alternative Process:* The customer pays full price (or discounted price) at the merchant terminal using their linked credit card. The system matches the transaction record from the card network/terminal and automatically processes the cash-back rebate or settles the credit exchange on the backend.
  * **Benefit:** Eliminates "treating fault" (employees scanning coupons for friends or users spoofing redemption codes without actual purchases), as every redemption is anchored to a real card transaction authorized by a major processor.

---

## 8. Market Research: Available Service Partners in Metro Vancouver

Active players operating in similar spaces in Metro Vancouver include:
1. **GetintheLoop (Local Offer Directory):**
   * *What they do:* Mobile platform where local businesses post coupons, deals, and digital punch cards.
   * *How they do:* Relies on user discovery and manual cashier validation (showing the screen). 
   * *Pain points:* Significant merchant friction due to staff training, high rate of "cheating/treating fault" (users presenting screenshots), and lack of real transaction tracking.
2. **Neo Financial (Neo Rewards - Card-Linked Loyalty):**
   * *What they do:* Digital bank offering cashback rewards at local partners in Vancouver.
   * *How they do:* Automatically tracks transactions on their proprietary Neo credit card.
   * *Pain points:* Customers must use a *Neo Credit Card* specifically. It does not allow users to link their existing everyday cards (TD, RBC, Scotiabank, etc.), and it does not support peer-to-peer joint cross-promotions between independent merchants.
3. **Ampli (RBC) & Drop (Card-Linked Loyalty Aggregators):**
   * *What they do:* Apps that link to users' existing debit/credit cards to award cash back.
   * *How they do:* Automatically track purchases via bank API connections.
   * *Pain points:* Focus on large national brands (e.g., Walmart, Starbucks) rather than hyper-local boutique joint-ventures (e.g., Richmond's Blackball bubble tea and Kam Do bakery).
4. **Isolated POS Loyalty (Square Loyalty / Clover):**
   * *What they do:* In-store customer databases for individual merchants.
   * *How they do:* Customers enter their phone number on the POS tablet at checkout.
   * *Pain points:* Closed ecosystems. Customers cannot cross-pollinate points earned at one shop to buy at another shop.

---

## 9. Porter’s Five Forces Analysis

```mermaid
graph TD
    A[Threat of New Entrants: Moderate] --> E[Competitive Rivalry: Moderate-High]
    B[Bargaining Power of Buyers: High] --> E
    C[Bargaining Power of Suppliers/Merchants: Moderate] --> E
    D[Threat of Substitutes: High] --> E
```

1. **Threat of New Entrants: Moderate**
   * Developing a basic coupon app is simple. However, building a card-linked network requires high technical compliance (PCI-DSS), financial API integrations (like Stripe Card-Linked Offers or Fidel API), and a boots-on-the-ground sales force, which acts as a barrier to entry.
2. **Bargaining Power of Suppliers (Participating Merchants): Moderate**
   * Merchants want foot traffic but hate transaction fees and integration hassle. If the platform is complex or fails to show immediate ROI, merchants will easily churn. Providing a "zero-integration" setup lowers their bargaining pressure.
3. **Bargaining Power of Buyers (End Consumers): High**
   * Consumers have low switching costs and demand high value (good discounts) and seamless convenience. If card-linking feels insecure or redemption fails, they will abandon the app instantly.
4. **Threat of Substitutes: High**
   * Substitutes include traditional flyers, social media ads (Instagram/TikTok promotions), Google Maps discovery, and credit card cashback apps (Neo/Ampli).
5. **Competitive Rivalry: Moderate-to-High**
   * While there is no direct *collaborative merchant-to-merchant* coupon swap network in Vancouver, platforms like GetintheLoop and major delivery apps (UberEats/SkipTheDishes) compete aggressively for local merchant marketing budgets.

---

## 10. SWOT & Strategic Edge (Defensibility)

### SWOT Analysis
* **Strengths:**
  * **Card-Linked Verification (Eliminates Fraud):** No manual cashier scans, no screen-sharing hacks, and zero "treating fault."
  * **Low-Integration Barrier:** Setup doesn't require POS integration, just terminal-matched credit card transactions.
  * **Collaborative Network Effect:** Merchants market *for* each other, driving organic network growth.
* **Weaknesses:**
  * **Privacy/Security Hurdles:** Customers might be hesitant to link their credit cards to a new platform.
  * **Cold Start Dependency:** Highly dependent on getting initial landmark merchants (e.g., Richmond Centre or Metrotown clusters) onboarded.
* **Opportunities:**
  * **Vancouver Tourism Partnerships:** Collaborating with tourism boards (Destination Vancouver) to drive tourist foot traffic to local businesses.
  * **B2B Co-Marketing Software:** SaaS tool enabling merchants to form automated local joint alliances easily.
* **Threats:**
  * **Platform Copying:** Square or Clover launching cross-merchant loyalty features natively in their POS systems.
  * **Compliance Regulation:** Tightening of data privacy laws around purchase tracking and data extraction.

### Our Edge to Win & Protect the Business (Defensibility)
1. **The Card-Linked Integration Moat:** By utilizing APIs (e.g. Fidel API, Visa/Mastercard developer portals) that tie redemptions directly to standard Visa/Mastercard card swipes, we make redemption invisible to the user and 100% fraud-proof. Once a merchant integrates their ledger to this automated co-op, they won't want to leave because they don't have to train staff or deal with paper coupons.
2. **Proprietary Referral Ledger & Matching Engine:** The algorithm that determines which business should partner with whom based on real-time localized spend patterns is highly proprietary and improves as data volume grows.
3. **Exclusive Local Networks:** Securing exclusive multi-merchant co-ops in specific tourist hubs (e.g., Gastown, Richmond Golden Village) locks out competitors.

---

## 11. Cost Estimation & Project Resource Plan

### A. Cost Breakdown by Category (Initial 12-Month Run)

| Category | Description | Estimated Cost (CAD) |
| :--- | :--- | :--- |
| **Development (MVP)** | Backend ledger, React Native consumer app, merchant web portal, Stripe integration. | $35,000 - $50,000 |
| **Card-Linked Infrastructure**| Fidel API or alternative Card-Linked Offer (CLO) provider integration fees (typically per card registered + micro-fee per match). | $5,000 - $8,000 |
| **Hardware** | Zero (Merchants use their own tablets/smartphones; transactions tracked via credit card networks). | $0 |
| **Compliance & Security** | PCI-DSS compliance verification, legal terms of service for financial data, liability insurance. | $4,000 - $6,000 |
| **Promotion & Sales** | Boots-on-the-ground sales reps to onboard merchants in Metro Vancouver, local print marketing/QR stands for stores. | $15,000 - $20,000 |
| **Operating Cost (SaaS)** | AWS/Firebase cloud hosting, transaction SMS/Email notifications, customer support tools. | $2,400 - $4,800 ($200-$400/mo) |
| **Maintenance & Support** | Bug fixes, API updates, merchant support. | $10,000 - $15,000 / year |
| **Total Estimated First-Year Cost** | | **$71,400 - $103,800** |

### B. Time & Execution Roadmap (6 Months to Launch)
* **Month 1 - Research & Design:** UI/UX mockups, mapping target merchant corridors in Richmond & Burnaby, and finalizing financial/legal structures.
* **Month 2-3 - Development (MVP):** Building the backend ledger and integrating card-linking APIs (Fidel/Stripe).
* **Month 4 - Merchant Acquisition & Pilots:** Onboarding the first 15-20 trial merchants (e.g., local cafes, bakeries, and bubble tea shops). Placing physical QR flyers/stands.
* **Month 5 - Beta Testing:** Launching a closed beta with 500 local users in Vancouver to test card-link matching reliability and eliminate any bugs.
* **Month 6 - Public Launch:** Full public app release and marketing push.
