# Database Documentation

## Ad Campaign & Lead Management System

MongoDB + Mongoose — Local instance: `mongodb://127.0.0.1:27017/ad_campaign_lead_mgmt`

---

## 1. Models Overview

| Model    | Collection   | Purpose                                      |
|----------|--------------|----------------------------------------------|
| Client   | clients      | The business/company that owns campaigns     |
| Campaign | campaigns    | An advertising campaign belonging to a Client |
| Lead     | leads        | A prospect generated from a Campaign         |
| User     | users        | Internal staff (Admin / Marketing Manager)   |

---

## 2. Relationships

```
Client (1)
  └──< Campaign (many)   — Campaign.clientId → Client._id
          └──< Lead (many) — Lead.campaignId → Campaign._id
                              Lead.clientId  → Client._id  (auto-derived)
                              Lead.assignedTo → User._id   (optional)
```

- One Client can have many Campaigns.
- One Campaign can have many Leads.
- Each Lead knows its parent Campaign AND its owning Client.
- A Lead may optionally be assigned to a User (Marketing Manager).

---

## 3. Schema Definitions

### Client

| Field         | Type   | Required | Notes                    |
|---------------|--------|----------|--------------------------|
| companyName   | String | Yes      | Trimmed                  |
| contactPerson | String | Yes      | Trimmed                  |
| email         | String | Yes      | Unique, lowercase, trimmed |
| phone         | String | Yes      | Trimmed                  |
| createdAt     | Date   | Auto     | timestamps: true         |

### Campaign

| Field        | Type     | Required | Notes                                      |
|--------------|----------|----------|--------------------------------------------|
| clientId     | ObjectId | Yes      | ref: 'Client'                              |
| campaignName | String   | Yes      | Trimmed                                    |
| platform     | String   | Yes      | Enum: Google Ads, Facebook, Instagram, Other |
| budget       | Number   | Yes      | min: 0                                     |
| startDate    | Date     | Yes      |                                            |
| endDate      | Date     | Yes      |                                            |
| status       | String   | Yes      | Enum: Active, Paused, Completed. Default: Active |
| createdAt    | Date     | Auto     | timestamps: true                           |

### Lead

| Field      | Type     | Required | Notes                                              |
|------------|----------|----------|----------------------------------------------------|
| campaignId | ObjectId | Yes      | ref: 'Campaign'                                    |
| clientId   | ObjectId | Yes      | ref: 'Client' — auto-derived from campaign         |
| assignedTo | ObjectId | No       | ref: 'User' — null by default                      |
| leadName   | String   | Yes      | Trimmed                                            |
| email      | String   | No       | Lowercase, trimmed. Default: ''                    |
| phone      | String   | Yes      | Trimmed                                            |
| status     | String   | Yes      | Enum: New, Contacted, Qualified, Converted, Lost. Default: New |
| createdAt  | Date     | Auto     | timestamps: true                                   |

### User

| Field     | Type   | Required | Notes                                            |
|-----------|--------|----------|--------------------------------------------------|
| name      | String | Yes      | Trimmed                                          |
| email     | String | Yes      | Unique, lowercase, trimmed                       |
| password  | String | Yes      | Plain text (no auth yet — future feature)        |
| role      | String | Yes      | Enum: Admin, Marketing Manager. Default: Marketing Manager |
| createdAt | Date   | Auto     | timestamps: true                                 |

---

## 4. Population Strategy

When fetching Campaigns, the service populates:
- `clientId` → returns `companyName`

When fetching Leads, the service populates:
- `campaignId` → returns `campaignName`
- `clientId`   → returns `companyName`
- `assignedTo` → returns `name`, `email`

Mongoose `.populate()` translates the stored ObjectId into the referenced document fields using a JOIN-equivalent operation at the application layer.

---

## 5. Relational Integrity Rules

| Rule | Description |
|------|-------------|
| Campaign requires Client | `Campaign.clientId` is required. A campaign cannot exist without an owning client. |
| Lead requires Campaign | `Lead.campaignId` is required. A lead cannot exist without a parent campaign. |
| Lead.clientId auto-derived | When creating a lead, `clientId` is copied from `Campaign.clientId`. The frontend does NOT pass it. |
| Valid Campaign check | Before creating a Lead, the service verifies the campaign exists. Returns 404 if not. |
| Valid User check | Before assigning a Lead, the service verifies the user exists. Returns 404 if not. |
| Lead status lifecycle | Transitions follow strict rules enforced in leadService.js (see below). |

### Lead Status Lifecycle

```
New → Contacted → Qualified → Converted (terminal)
 ↓         ↓           ↓
Lost      Lost         Lost
 ↓         ↓
New       Contacted
```

Valid transitions (enforced in `leadService.js`):

| Current Status | Allowed Next Statuses        |
|----------------|------------------------------|
| New            | Contacted, Lost              |
| Contacted      | Qualified, Lost              |
| Qualified      | Converted, Lost              |
| Converted      | (none — terminal)            |
| Lost           | New, Contacted (reopenable)  |

---

## 6. Indexes & Query Performance

### Why Indexes?

Without an index, MongoDB performs a **Collection Scan (COLLSCAN)** — it reads every document in the collection to find matches. This is fine for small datasets but becomes slow as data grows.

With an index, MongoDB performs an **Index Scan (IXSCAN)** — it uses a pre-built B-tree structure to jump directly to matching documents. Much faster for large collections.

### Indexes Defined

#### Campaign (`src/models/Campaign.js`)

| Index Name   | Field    | Direction | Why                                              |
|--------------|----------|-----------|--------------------------------------------------|
| clientId_1   | clientId | ASC       | `getAllCampaigns` filters by clientId; fast client-scoped lookups |
| status_1     | status   | ASC       | Filtering campaigns by Active/Paused/Completed   |

```javascript
campaignSchema.index({ clientId: 1 });
campaignSchema.index({ status: 1 });
```

#### Lead (`src/models/Lead.js`)

| Index Name    | Field      | Direction | Why                                              |
|---------------|------------|-----------|--------------------------------------------------|
| campaignId_1  | campaignId | ASC       | `getAllLeads` filters by campaignId; most common lookup |
| clientId_1    | clientId   | ASC       | Future: filter leads by client                   |
| assignedTo_1  | assignedTo | ASC       | Filter leads assigned to a specific user         |
| status_1      | status     | ASC       | Filter leads by workflow stage (New, Contacted…) |

```javascript
leadSchema.index({ campaignId: 1 });
leadSchema.index({ clientId: 1 });
leadSchema.index({ assignedTo: 1 });
leadSchema.index({ status: 1 });
```

### Query Plan Verification

Running `.explain('executionStats')` on indexed queries confirms `IXSCAN`:

```
Campaign.find({ status: 'Active' })
  winningPlan.stage      : FETCH
  winningPlan.inputStage : IXSCAN   ← index used ✅

Lead.find({ status: 'New' })
  winningPlan.stage      : FETCH
  winningPlan.inputStage : IXSCAN   ← index used ✅

Lead.find({ campaignId })
  winningPlan.stage      : FETCH
  winningPlan.inputStage : IXSCAN   ← index used ✅
```

**FETCH + IXSCAN** is the expected pattern:
- `IXSCAN` — MongoDB scans the index to find matching document IDs.
- `FETCH` — MongoDB fetches the full documents using those IDs.

This is correct and efficient behaviour. A bare `COLLSCAN` without an index would scan every document.

### Trade-offs

| Benefit | Cost |
|---------|------|
| Read queries are faster | Each index takes additional storage space |
| Filtering by indexed fields skips full collection scans | Write operations (insert/update/delete) are slightly slower because indexes must be updated |
| Sorting by indexed fields is faster | Too many unnecessary indexes waste resources |

**Rule of thumb:** Only index fields that are regularly used in `.find()` filters, sort operations, or lookups. Avoid indexing every field.

### The `_id` Index

MongoDB automatically creates a unique index on `_id` for every collection. You never need to define this yourself.

---

*Last updated: Day 10 — MongoDB Indexing & Query Performance*