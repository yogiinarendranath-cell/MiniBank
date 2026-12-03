# MiniBank 🏦

A full-stack banking application built for the HCL Hackathon (December 2026).

## 🚀 Tech Stack (HCL Requirements Met)
- **Frontend:** Angular 21 (Standalone components, Signals, Guards, Interceptors)
- **Backend:** ASP.NET Core .NET 10 Web API
- **Database:** SQL Server (Entity Framework Core)
- **Auth:** JWT Bearer Tokens + BCrypt Password Hashing
- **IDE:** VS Code

## ✨ Features
1. **Authentication:** Register/Login with JWT, stored in localStorage.
2. **Dashboard:** Live account balance and customer summary.
3. **Payees:** Add and list trusted payees.
4. **Money Transfer:** Atomic database transactions (Debit + Insert), preventing double-spends.
5. **Transaction History:** Ledger of all past transfers with status.

## 🛠️ How to Run Locally

### 1. Backend (API)
cd backend/MiniBank.Api
dotnet run
# API runs on http://localhost:5001

### 2. Frontend (Angular)
cd frontend
npm install
npx ng serve
# App runs on http://localhost:4200

## 🧪 Test Credentials
- **Email:** narendra@test.com
- **Password:** password123
