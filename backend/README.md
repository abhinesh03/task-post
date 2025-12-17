
# Full-Stack Shopping Cart

 **A robust shopping cart application built with** **NestJS (Backend)** **and** **React + Redux Toolkit (Frontend)**. This project demonstrates modern web development best practices, including strong typing with TypeScript, efficient state management, and relational database integration using PostgreSQL.

## 🛠 Tech Stack

### Backend

* **Framework:** **NestJS (Node.js + TypeScript)**
* **Database:** **PostgreSQL**
* **ORM:** **Prisma**
* **Validation:** **class-validator & class-transformer**
* **Architecture:** **Modular (Controllers, Services, DTOs)**

### Frontend

* **Framework:** **React (via Vite)**
* **State Management:** **Redux Toolkit (Slices, AsyncThunks)**
* **Language:** **TypeScript**
* **HTTP Client:** **Axios**
* **Styling:** **CSS Modules / Standard CSS**

---

## 🚀 Getting Started

**Follow these instructions to set up the project locally.**

### Prerequisites

* **Node.js** **(v16 or higher)**
* **PostgreSQL** **(Running locally or via Docker)**
* **npm** **or** **yarn**

---

### 1. Database Setup

**Before running the backend, ensure you have a PostgreSQL database created.**

**code**SQL

```
-- Run this in your SQL tool (pgAdmin, DBeaver, or CLI)
CREATE DATABASE shopping_cart_db;
```

### 2. Backend Setup (NestJS)

* **Navigate to the backend folder:**

  **code**Bash

  ```
  cd backend
  ```
* **Install dependencies:**

  **code**Bash

  ```
  npm install
  ```
* **Configure Environment Variables:**
  Create a **.env** **file in the** **backend** **root:**

  **code**Env

  ```
  # Replace user:password with your Postgres credentials
  DATABASE_URL="postgresql://user:password@localhost:5432/shopping_cart_db?schema=public"
  ```
* **Run Database Migrations:**
  This creates the **Product** **and** **CartItem** **tables in your database.**

  **code**Bash

  ```
  npx prisma migrate dev --name init
  ```
* **Seed the Database:**
  Populate the database with sample products.

  **code**Bash

  ```
  npx ts-node prisma/seed.ts
  ```
* **Start the Server:**

  **code**Bash

  ```
  npm run start:dev
  ```

  **The Backend API will run on** **http://localhost:3000**

---

### 3. Frontend Setup (React)

* **Navigate to the frontend folder (open a new terminal):**

  **code**Bash

  ```
  cd frontend
  ```
* **Install dependencies:**

  **code**Bash

  ```
  npm install
  ```
* **Start the Development Server:**

  **code**Bash

  ```
  npm run dev
  ```

  **The Frontend will run on** **http://localhost:5173** **(or the port shown in terminal)**

---

## 📡 API Documentation

**The backend exposes the following RESTful endpoints:**

### Products

#### GET /products

**Fetches the list of available products.**

* **Response:** **200 OK**

  **code**JSON

  ```
  [
    { "id": 1, "name": "Wireless Headphones", "price": "99.99", "image": "url..." },
    { "id": 2, "name": "Mechanical Keyboard", "price": "149.50", "image": "url..." }
  ]
  ```

### Cart

#### GET /cart

**Fetches current cart items, total quantity, and total calculated price.**

* **Response:** **200 OK**

  **code**JSON

  ```
  {
    "items": [
      {
        "id": 1,
        "productId": 2,
        "quantity": 1,
        "product": { ... }
      }
    ],
    "totalCount": 1,
    "totalPrice": 149.50
  }
  ```

#### POST /cart

**Adds an item to the cart or updates quantity if it already exists.**

* **Body:**

  **code**JSON

  ```
  {
    "productId": 1,
    "quantity": 1
  }
  ```
* **Validation:** **productId** **and** **quantity** **must be positive integers.**

#### DELETE /cart/:id

**Removes an item from the cart.**

* **Param:** **id** **(The ID of the** **Cart Item**, not the Product ID).

---

## 📂 Project Structure

**code**Graphql

```
root
├── backend/                  # NestJS API
│   ├── prisma/
│   │   ├── schema.prisma     # Database Schema
│   │   └── seed.ts           # Seeding Script
│   ├── src/
│   │   ├── dto/              # Data Transfer Objects (Validation)
│   │   ├── app.controller.ts # API Routes
│   │   ├── app.service.ts    # Business Logic
│   │   └── main.ts           # Entry point (CORS enabled)
│
├── frontend/                 # React App
│   ├── src/
│   │   ├── components/       # Reusable UI (ProductCard, Cart)
│   │   ├── store/            # Redux Toolkit
│   │   │   ├── cartSlice.ts  # Cart State & AsyncThunks
│   │   │   ├── productsSlice.ts
│   │   │   └── index.ts      # Store Configuration
│   │   ├── types/            # TypeScript Interfaces
│   │   └── App.tsx           # Main Layout
```

---

## 🏗 Architecture Decisions

* **Redux Toolkit (RTK):**

  * **Used** **createSlice** **to manage state for modularity.**
  * **Used** **createAsyncThunk** **for handling asynchronous API calls to keep components clean.**
  * **Optimization:** **The cart state fetches fresh data from the backend on every update (add/remove) to ensure the frontend is always in sync with the database source of truth.**
* **NestJS & Prisma:**

  * **Prisma** **was chosen for its type-safe database queries, reducing runtime errors.**
  * **DTOs** **(**AddToCartDto**) combined with** **ValidationPipe** **ensure that bad data never reaches the database logic.**
  * **Logic Separation:** **Totals (**totalCount**,** **totalPrice**) are calculated on the Backend. This prevents client-side manipulation and ensures business logic resides in the secure environment.
* **PostgreSQL Schema:**

  * **Product** **and** **CartItem** **are separate entities.**
  * **CartItem** **has a Foreign Key relationship with** **Product**.
  * **A unique constraint on** **CartItem(productId)** **ensures a product appears only once in the cart (quantity increments instead of duplicating rows).**

## 🐛 Troubleshooting

* **CORS Error:** **Ensure** **app.enableCors()** **is present in** **backend/src/main.ts** **(it is included in the source code).**
* **Database Connection Refused:** **Check that your Postgres service is running and the credentials in** **.env** **are correct.**
* **Redux Type Errors:** **Ensure you are using** **useAppDispatch** **and** **useAppSelector** **instead of the default hooks.**
