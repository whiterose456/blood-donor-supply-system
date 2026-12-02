# 🩸 Blood Donor Supply System

> Final Project — Database technology Lab  
> PostgreSQL-backed platform for blood inventory management, urgent donation requests, donor records, and hospital supply coordination.

**Live Demo:** [Blood Donor Supply System — Malang Regional Dashboard](https://blooddonordemo.space-z.ai/)

<!-- Add the actual deployed-dashboard screenshot here once the screenshot file is available:
![Blood Donor Supply System dashboard](assets/screenshots/dashboard.png)
-->

---

## 👥 Group Members
- **Gregorian Artoritho Tomas** (2602199203)
- **Pujolaras Anto** (2902564390)
- **Tristan Satria Hafiyyan** (2902668763)

- **Class:** la20
- **Course:** Database Technology Lab — Final Project

---

## 📌 Problem Statement (Masalah)
Hospitals and blood banks still rely on manual phone calls and disconnected spreadsheets to find donors during emergencies. This causes slow response times for critical blood types, inaccurate inventory data, and no centralized donor history. There is no way to instantly query who is eligible and nearby.

## ⚡ Urgency (Urgensi)
A patient in surgery needs a specific blood type within minutes, not hours. This system is designed to support faster donor searches and blood-inventory monitoring, helping hospitals respond to urgent requests and identify potential shortages.

## 📊 Data & Database Design (Data yang Dikelola)
The database is designed with **11 related PostgreSQL tables**, exceeding the 10-table minimum requirement. The schema uses primary keys, foreign keys, unique constraints, default values, and cascading deletes to maintain relationships between users, hospitals, donors, and donation activity.

| No. | Table | Purpose | Main fields and relationships |
|---:|---|---|---|
| 1 | `users` | Stores account and authentication data for donors, hospitals, and admins. | `id`, `email` (unique), `password_hash`, `role`, `created_at` |
| 2 | `hospitals` | Stores hospital profiles. | `user_id` → `users.id`; `name`, `address`, `phone` |
| 3 | `donors` | Stores donor blood group, rhesus factor, and eligibility status. | `user_id` → `users.id`; `blood_type`, `rhesus`, `last_donation`, `is_eligible` |
| 4 | `blood_inventory` | Tracks blood stock held by each hospital. | `hospital_id` → `hospitals.id`; `blood_type`, `quantity`, `updated_at` |
| 5 | `donation_requests` | Records hospital requests for specific blood types and quantities. | `hospital_id` → `hospitals.id`; `blood_type`, `qty_needed`, `urgency`, `status`, `created_at` |
| 6 | `donation_history` | Records completed or past donations. | `donor_id` → `donors.id`; `hospital_id` → `hospitals.id`; `donation_date`, `blood_type`, `qty` |
| 7 | `appointments` | Manages donor appointment schedules and their status. | `donor_id` → `donors.id`; `hospital_id` → `hospitals.id`; `schedule_time`, `status` |
| 8 | `notifications` | Stores messages and read status for user notifications. | `user_id` → `users.id`; `message`, `is_read`, `created_at` |
| 9 | `rewards` | Tracks donor reward points and badges. | `donor_id` → `donors.id`; `points`, `badge` |
| 10 | `locations` | Stores city/province and geographic coordinates. | `city`, `province`, `latitude`, `longitude` |
| 11 | `eligibility_criteria` | Stores donor eligibility rules and descriptions. | `rule_name`, `description` |

### Key relationships
- A user account can be associated with a donor profile or a hospital profile.
- Each hospital can have multiple blood-inventory records and donation requests.
- Donors can have donation-history records, appointments, and reward records.
- Notifications are associated with the user who receives them.
- The `locations` and `eligibility_criteria` tables store supporting geographic and eligibility information.

## 💥 Dampak (Impact)
- **Faster coordination:** Structured donor, request, and inventory data supports more organized blood-supply coordination.
- **Data integrity:** Primary keys, foreign keys, unique constraints, and cascading relationships help prevent inconsistent records.
- **Reporting:** Relational data can be queried using SQL JOINs, filtering, and aggregation.
- **Extensibility:** The 11-table structure separates user accounts, donor profiles, hospital operations, and supporting data.

---

## 🧱 Tech Stack
| Layer | Technology |
|-------|------------|
| Database | PostgreSQL |
| Backend | Node.js + Express + `pg` |
| Frontend | HTML / CSS / JS (Bootstrap) |
| Design | Figma |
| Deployment | Railway (backend + DB), Vercel (frontend) |
| Version Control | GitHub (Public) |

---

## 📁 Project Structure
```text
blood-donor-supply-system/
├── backend/
│   ├── index.js
│   ├── db.js
│   └── .env.example
├── database/
│   ├── schema.sql
│   └── seed.sql
├── frontend/
│   └── index.html
├── assets/
├── README.md
└── PLAN.md
```

---

## 🚀 How to Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/whiterose456/blood-donor-supply-system.git
   cd blood-donor-supply-system
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Configure your environment variables using `.env.example`, then start the backend with the project start command.

4. Open the frontend entry point or use the deployed demo linked above.

> **Note:** The live demo is available as a standalone deployed website. The database schema described above documents the project's relational database design; the demo's deployed behavior should not be interpreted as proof that a live Railway database connection is currently active.
