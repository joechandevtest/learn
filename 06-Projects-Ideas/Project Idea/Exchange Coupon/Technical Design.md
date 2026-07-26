# Collaborative Coupon Exchange Platform — Technical Design

> **Status:** In Progress (Brainstorming / Requirements Phase)
> **User types:** Customer, Merchant, Platform Admin — all sign up and log in via email (MVP)
> **Scope:** MVP — Richmond Pilot Corridor

---

## 1. Platform Decision: Web App (PWA) over Native App

**Decision:** Build as a Progressive Web App (PWA), not a native iOS/Android app.

### Rationale

| Concern | Native App | Web App (PWA) — Chosen |
| :--- | :--- | :--- |
| Customer install friction | App Store / Play Store download required | Visit URL; optionally "Add to Home Screen" |
| Development complexity | Requires Swift/Kotlin or React Native; two codebases | Single codebase in standard web tech |
| App store approval | Required (Apple review delays) | None |
| Update deployment | Users must manually update | Instant — push the update live |
| QR display (customer shows coupon) | Works perfectly | Works perfectly |
| QR scanning (merchant scans coupon) | Full native camera access | Sufficient via browser camera API (HTTPS required) |
| Push notifications — Android | Full support | Full support via Web Push |
| Push notifications — iOS | Full support | Only iOS 16.4+ AND user must add to home screen |

### MVP Notification Strategy

Push notifications are unreliable for iOS PWAs. For MVP, the platform will use **email** to notify customers when a coupon is issued. SMS via Twilio is deferred to a later phase.

---

## 2. Coupon Lifecycle

Every coupon in the system moves through exactly these states:

```
ISSUED → REDEEMED
       → EXPIRED
```

(`VIEWED` is recorded as a timestamp on the coupon record for analytics — e.g. "customer opened but did not redeem" — but is not a blocking state in the lifecycle.)

### Coupon Data Model

| Field | Type | Purpose |
| :--- | :--- | :--- |
| `coupon_id` | UUID | Unique identifier — cannot be guessed or forged |
| `customer_id` | FK | Who owns this coupon |
| `issuer_merchant_id` | FK | The store that triggered the coupon |
| `receiver_merchant_id` | FK | The store that accepts/redeems the coupon |
| `discount_type` | Enum | `FLAT` (dollar off) or `PERCENT` |
| `discount_value` | Decimal | e.g., `3.00` for $3 off, or `10` for 10% |
| `status` | Enum | `ISSUED` / `REDEEMED` / `EXPIRED` |
| `issued_at` | Timestamp | When coupon was created |
| `expires_at` | Timestamp | e.g., 14 days from issue |
| `redeemed_at` | Timestamp | When scanned at Merchant B (null until redeemed) |

### Single-Use Enforcement

When the cashier at Merchant B scans the coupon QR, the server runs an **atomic check-and-update** in a single database transaction:

1. Read `status` — if not `ISSUED`, reject immediately with "Already redeemed" or "Expired."
2. If `ISSUED`, set `status = REDEEMED` and write `redeemed_at = now()` atomically.
3. Return success to the cashier's screen.

If two cashiers somehow scan the same QR simultaneously, the database lock ensures only one succeeds. The second scan gets an immediate rejection.

**The QR code encodes only the `coupon_id`.** No discount value, no merchant ID, no customer info. All validation is resolved server-side at scan time. A screenshot, forwarded image, or printed copy is useless once the UUID is marked redeemed.

---

## 3. Coupon Issuance — Two Approaches

The platform supports two methods for issuing a coupon (triggering Merchant A → coupon for Merchant B). Both feed into the same coupon lifecycle above.

---

### Approach A: Receipt OCR Upload

**Flow:**
1. Customer pays at any store (partner or non-partner).
2. Customer photographs their receipt and uploads it via the web app.
3. The server sends the image to an OCR API (e.g., Google Vision, AWS Textract).
4. The OCR extracts: merchant name, date, time, itemized purchases, and total amount.
5. The system validates the receipt against the campaign rules (e.g., "spent $20+ at any grocery store → coupon for Merchant B").
6. If valid, a coupon UUID is generated and emailed to the customer.

**Key Advantage:** The issuer merchant does not need to be a platform partner. Coupons can be triggered by purchases anywhere — a grocery store, a non-partner café, even a specific item purchase (e.g., "bought a cookie at any bakery").

**Fraud Risks and Mitigations:**

| Risk | Mitigation |
| :--- | :--- |
| AI-generated fake receipts | See anti-forgery section below |
| Same receipt uploaded twice | Receipt fingerprint deduplication (see below) |
| Stale / old receipts | Receipt date must be within last 48 hours |
| Receipt photo tampering | Confidence scoring from OCR API; flag low-confidence extractions for manual review queue |
| Rate abuse (many receipts from one account) | Rate limit: max 3 coupon claims per customer per 7-day rolling window |

**Receipt Fingerprint (Deduplication):**
Extract the combination of `store_name + date + time + total_amount` and store its SHA-256 hash. Any subsequent upload producing the same hash is rejected as a duplicate. This prevents the same receipt being claimed by multiple accounts or uploaded twice.

**AI Forgery Concern:**
AI-generated fake receipts are a real and growing risk. Pure OCR cannot reliably distinguish a real receipt from a convincing forgery. Mitigations are probabilistic, not absolute:
- Cross-reference extracted total with known price ranges for the store/category.
- Flag receipts where font rendering, spacing, or logo pixels fail heuristic checks.
- Manual review queue for high-value or suspicious submissions.
- Keep coupon values low enough (e.g., $3–$5) that forgery effort exceeds reward for most users.

**OCR Cost at MVP Scale:**
Google Vision / AWS Textract: ~$1.50 per 1,000 images. At 2,000 users × 3 uploads/month = 6,000 calls ≈ **$9 CAD/month**. Negligible for pilot.

---

### Approach B: Cashier Claim Code (Partner Merchants Only)

**Flow:**
1. Customer pays at a partner merchant (Merchant A).
2. After payment, cashier opens the merchant web portal and taps **"Generate Code."**
3. A **6-digit one-time PIN** appears on the cashier's screen, valid for **30 minutes**.
4. Cashier reads the code aloud or writes it on the receipt stub.
5. Customer opens the web app, enters the 6-digit code.
6. Server validates: code exists, not yet claimed, not expired, belongs to this merchant.
7. Coupon UUID generated and emailed to customer.

**Key Advantage:** No OCR, no image processing, no forgery risk. Verification is grounded in the cashier's physical presence at the time of sale. Code expires in 30 minutes — cannot be stockpiled or shared broadly.

**Fraud Risks and Mitigations:**

| Risk | Mitigation |
| :--- | :--- |
| Cashier gives code to friend without purchase | Codes are tied to merchant account + timestamp; anomaly detection flags unusually high code generation rates from one merchant |
| Code shared on social media before expiry | 30-minute expiry window limits blast radius; one-time claim enforced at database level |
| Merchant employee colludes with customer | Audit log: every code generation is logged with cashier ID and timestamp; review outliers |

**Claim Code Data Model (server-side):**

| Field | Purpose |
| :--- | :--- |
| `code` | 6-digit PIN (unique per generation) |
| `merchant_id` | Which merchant generated it |
| `generated_by` | Merchant account ID (MVP uses one login per merchant; per-staff tracking is Phase 2) |
| `generated_at` | Timestamp |
| `expires_at` | `generated_at + 30 minutes` |
| `claimed_by` | Customer ID (null until claimed) |
| `claimed_at` | Timestamp (null until claimed) |
| `status` | `ACTIVE` / `CLAIMED` / `EXPIRED` |

---

## 4. Coupon Redemption at Merchant B (Shared by Both Approaches)

Regardless of how the coupon was issued, redemption at Merchant B follows the same flow:

1. Customer opens web app and navigates to their active coupons.
2. Customer taps the coupon → a large QR code is displayed on screen.
3. Cashier at Merchant B opens the merchant web portal and taps **"Scan Coupon."**
4. Cashier scans the customer's screen using the device camera.
5. Server resolves `coupon_id` from the QR, runs the atomic check-and-update (see Section 2).
6. Cashier's screen shows: ✅ **Valid — $3 off** (or the configured discount).
7. Cashier applies the discount manually at their register.
8. Customer's web app coupon card updates to show "Redeemed."

**No POS integration required.** The cashier applies the discount manually — identical to how they handle any verbal discount or promo code today.

---

## 5. Monitoring & Observability

### Merchant Dashboard (per merchant)
- Codes generated vs. codes claimed (Approach B)
- Coupons issued to customers referred from this merchant
- Redemption rate of issued coupons at partner merchants
- Redemption activity by date/time

### Platform Admin Dashboard
- Network-wide coupon volume: issued / redeemed / expired
- Per-merchant anomaly flags (e.g., code generation rate spike)
- OCR failure rate and manual review queue (Approach A)
- Receipt fingerprint collision attempts (duplicate submissions)
- Coupon re-scan attempts (second scan of already-redeemed UUID)

### Fraud Signals to Alert On
| Signal | Threshold | Action |
| :--- | :--- | :--- |
| Duplicate receipt hash | Any | Auto-reject, log |
| Codes generated per merchant per hour | > 20 | Flag for review |
| Redemption scan on expired/redeemed coupon | Any | Log + alert admin |
| Same customer submitting > 3 receipts/week | Exceeded | Soft block, manual review |
| OCR confidence score below threshold | < 70% | Route to manual review queue |

---

## 6. Billing & Settlement Model

### Merchant Billing (Receiver Merchant — Merchant B)

Two components are charged to every receiver merchant:

| Component | Detail |
| :--- | :--- |
| **Weekly platform fee** | $20/week — flat access fee for being on the network, using the merchant portal, and receiving referred customers |
| **Commission** | A percentage of the customer's purchase amount recorded at coupon scan, charged per successful redemption |

### Commission Rate Configuration

Rates are managed by the platform admin in the backend. The system resolves the applicable rate in this priority order:

1. **Special rate** — a per-merchant override with a `valid_from` and `valid_to` date range (e.g., a promotional launch rate for early adopters)
2. **Default platform rate** — the fallback rate applied to all merchants with no active special rate

**Commission Rate Data Model:**

| Field | Purpose |
| :--- | :--- |
| `merchant_id` | Which merchant this rate applies to (null = platform default) |
| `rate_percent` | e.g., `7.5` for 7.5% |
| `valid_from` | Date this rate becomes active (null = always active) |
| `valid_to` | Date this rate expires (null = no expiry) |
| `created_by` | Admin user who set the rate |

### Purchase Amount Capture at Merchant B

Since there is no POS integration, the cashier enters the customer's purchase amount manually on the merchant portal at the moment of coupon scan. The commission is calculated on this entered amount.

**Split purchase risk:** A customer could split their order into two transactions to reduce the commission-tracked amount. Mitigations for MVP:
- **Minimum commission floor:** Commission is charged on a minimum basket amount (e.g., $10) even if the cashier enters less.
- **Anomaly flagging:** Merchants whose average reported redemption purchase is consistently below their known menu price range are flagged for admin review.
- **Merchant agreement:** Under-reporting purchase amounts is a stated violation of platform terms.

At scale, this is best addressed by POS integration (Phase 2), which eliminates manual entry entirely.

### Purchase Amount Capture at Merchant A (Issuance)

Spending at Merchant A is also recorded to:
- Validate the campaign spend threshold was met (e.g., "must spend $20+ to unlock a coupon")
- Power analytics shown to Merchant B ("customers referred from Merchant A averaged $31 in spend before visiting you")
- Enable tiered coupon values in Phase 2 (higher spend unlocks a larger discount)

**Source by approach:**
- **Approach A (OCR):** Total extracted directly from the receipt image.
- **Approach B (Claim Code):** Cashier enters the transaction total when tapping "Generate Code."

---

## 7. Campaign Rules Engine

### MVP: Admin-Managed Direct Mapping

In the MVP, campaign rules are configured by the **platform admin**, not by merchants themselves. This keeps merchant onboarding friction near zero — merchants simply join and the admin sets up their campaigns.

**One campaign rule maps:**

```
IF customer spends ≥ $[amount] on [assigned item / category] at [Merchant A]
THEN issue a coupon worth [discount value] valid at [Merchant B]
   with expiry of [N] days from issue date
```

**Campaign Rule Data Model:**

| Field | Purpose |
| :--- | :--- |
| `campaign_id` | Unique identifier |
| `issuer_merchant_id` | Merchant A (the trigger store) |
| `trigger_item_or_category` | Specific item name or category (e.g., "bubble tea", "any purchase") |
| `min_spend_amount` | Minimum spend threshold at Merchant A |
| `receiver_merchant_id` | Merchant B (the coupon destination) |
| `discount_type` | `FLAT` or `PERCENT` |
| `discount_value` | Numeric value (e.g., `3.00` or `10`) |
| `coupon_validity_days` | How many days the issued coupon remains valid |
| `campaign_start` | When this rule becomes active |
| `campaign_end` | When this rule expires (null = no end) |
| `is_active` | Toggle to pause/resume without deleting |

Multiple campaigns can run simultaneously. If a single customer transaction matches more than one active campaign, the system issues one coupon per matched campaign. For MVP, a maximum of **3 coupons per single transaction** is enforced to prevent abuse and keep the customer experience simple.

---

### Phase 2+: Points Economy (Credit Card Rewards Model)

Deferred to a later version. The concept:

- **Merchant tiers / classes** (e.g., Class A = Food & Beverage, Class B = Retail, Class C = Attractions)
- Spending at a Class A merchant earns **weighted points** (e.g., 1 point per $1 spent, with a multiplier per merchant class)
- Points accumulate in the customer's wallet over any time window
- Points are redeemable for:
  - Coupons at specific merchants or merchant classes
  - Tiered rewards — accumulate enough points for a bigger discount or a free item
  - Class-restricted redemptions (e.g., 500 points only redeemable at Class C attractions)
- Functions like a credit card rewards programme, but hyper-local and cross-merchant

This system requires a **points ledger** (earn/burn transactions per customer), a **rewards catalogue**, and a more sophisticated campaign rules engine with conditional logic. Designed after the MVP proves market demand.

---

## 8. Open Questions / Deferred Decisions

- **Approach A forgery detection:** Define minimum OCR confidence threshold and manual review SLA.
- **Commission percentage — default rate:** To be set by platform admin before launch.
- **SMS upgrade path:** Phone number collection and Twilio integration deferred to Phase 2.
- **Per-redemption billing model:** Deferred — revisit when network expands and merchants have proven ROI.
- **Points economy design:** Full data model and redemption rules to be designed after MVP launch validates demand.
