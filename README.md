# 🩸 Blood Donor Supply System

> Final Project — Database Lecture & Lab
> PostgreSQL-backed platform for real-time blood inventory, urgent donor matching, and hospital supply management.

---

## 👥 Group Members
- **Gregorian Artoritho Tomas** (2602199203)
- **Pujolaras Anto** (2902564390)
- **Tristan Satria Hafiyyan** (2902668763)

- **Class:** la20
- **Course** database technology lab final project

---

## 📌 Problem Statement (Masalah)
Hospitals and blood banks still rely on manual phone calls and disconnected spreadsheets to find donors during emergencies. This causes slow response times for critical blood types, inaccurate inventory data, and no centralized donor history. There is no way to instantly query who is eligible and nearby.

## ⚡ Urgency (Urgensi)
A patient in surgery needs a specific blood type within minutes, not hours. This system provides instant SQL-powered search for eligible donors and real-time inventory, so hospitals can respond immediately instead of making calls one by one. The system also tracks critical stock levels and alerts hospitals before shortages occur.

## 📊 Data (Data yang Dikelola)
The system uses **11 interconnected tables** (exceeds the 10-table minimum):
1. `users` — authentication (donor / hospital / admin)
2. `donors` — blood type, rhesus, eligibility
3. `hospitals` — hospital profile & location
4. `blood_inventory` — real-time stock per hospital
5. `donation_requests` — urgent blood requests
6. `donation_history` — past donations
7. `appointments` — scheduled donation slots
8. `notifications` — alert system
9. `rewards` — donor points & badges
10. `locations` — city/province for geo-matching
11. `eligibility_criteria` — medical rules for donor eligibility

## 💥 Dampak (Impact)
- **Faster matching:** SQL JOIN queries reduce donor search from hours to seconds.
- **Data integrity:** Foreign keys prevent duplicate or orphaned records.
- **Automated reporting:** Laporan generated directly from SQL queries.
- **Scalable:** The system can handle hundreds of hospitals and thousands of donors without performance loss.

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
blood-donor-supply-system/
├── backend/
│ ├── index.js
│ ├── db.js
│ └── .env.example
├── database/
│ ├── schema.sql
│ └── seed.sql
├── frontend/
│ └── index.html
├── assets/
├── README.md
└── PLAN.md



---

## 🚀 How to Run Locally
1. Clone repo:
   ```bash
   git clone https://github.com/whiterose456/blood-donor-supply-system.git
   cd blood-donor-supply-system