# 💼 Finance Data Processing and Access Control Backend

## 📌 Overview

This project is a backend system for managing financial records with role-based access control.
It is designed to support a finance dashboard where users can perform operations based on their roles and access summarized analytics.

---

## 🚀 Features Implemented

### 👤 User and Role Management

- Create and manage users
- Assign roles: **Admin, Analyst, Viewer**
- Role-based permissions enforced at API level

### 💰 Financial Records Management

- Create, Read, Update, Delete (CRUD) operations
- Fields:
  - Amount
  - Type (Income / Expense)
  - Category
  - Date
  - Notes

### 🔍 Record Filtering

- Filter by:
  - Type
  - Category
  - Date range

### 📊 Dashboard Summary APIs

- Total Income
- Total Expenses
- Net Balance
- Aggregated data for dashboard insights

### 🔐 Access Control

- **Admin** → Full access (CRUD + users)
- **Analyst** → Read + analytics
- **Viewer** → Read-only access

### ✅ Validation & Error Handling

- Input validation for required fields
- Proper HTTP status codes
- Graceful error responses

### 🗄 Data Persistence

- MongoDB database using Mongoose ORM

---

## 🛠 Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JSON Web Tokens (JWT)
- **Security:** Role-Based Access Control (RBAC)

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone <your-repo-url>
cd finance-backend
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Configure Environment Variables

Create a `.env` file in root:

```env
MONGO_URI=mongodb://127.0.0.1:27017/finance
JWT_SECRET=secret123
```

---

### 4️⃣ Run the Application

```bash
node src/app.js
```

Server will start at:

```
http://localhost:3000
```

---

## 🔑 API Endpoints

### 🔐 Authentication

- `POST /api/auth/register` → Register user
- `POST /api/auth/login` → Login and get token

---

### 💰 Financial Records

- `GET /api/records` → Get all records (with filters)
- `POST /api/records` → Create record (**Admin**)
- `PUT /api/records/:id` → Update record (**Admin**)
- `DELETE /api/records/:id` → Delete record (**Admin**)

---

### 📊 Dashboard

- `GET /api/dashboard/summary` → Get financial summary

---

## 🔐 Authorization

All protected routes require:

```
Authorization: Bearer <JWT_TOKEN>
```

---

## 🧪 Example Request

### Create Record

```json
{
  "amount": 5000,
  "type": "income",
  "category": "salary",
  "date": "2026-04-06",
  "note": "April salary"
}
```

---

## 📈 Assumptions Made

- Roles are predefined (Admin, Analyst, Viewer)
- Authentication is handled via JWT
- Data is stored in MongoDB
- Basic validation is implemented at controller level

---

## 🔧 Possible Enhancements

- Pagination and search functionality
- Swagger API documentation
- Unit and integration tests
- Rate limiting
- Soft delete functionality

---

## 🎯 Evaluation Alignment

This project focuses on:

- Clean backend architecture
- Logical data flow and API design
- Proper access control implementation
- Maintainable and readable code
- Reliable validation and error handling

---

## 👨‍💻 Author

Hosamane Veerabhadrappa Setty

---

## 📌 Note

This project is developed as part of a backend assignment to demonstrate backend engineering skills, system design thinking, and clean implementation practices.
