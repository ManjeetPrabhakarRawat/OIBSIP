
# 🍕 CRUSTORA — Pizza Delivery Platform

CRUSTORA is a modern full-stack MERN-based pizza delivery platform designed to provide a smooth, responsive, and convenient online food-ordering experience.

It includes pizza discovery, product search, category filtering, shopping cart, customer authentication, secure order processing, order tracking, and a dedicated role-based admin dashboard.

> Pizza, perfected.

---

# 🌐 Live Demo

🚀 Live Application: [CRUSTORA – Pizza Delivery Platform](https://crustora.onrender.com/)

🔗 GitHub Repository: [View Source Code](https://github.com/ManjeetPrabhakarRawat/OIBSIP)

---

# ✨ Features

## 🍕 Pizza Ordering

- Modern responsive pizza delivery interface
- Browse available pizzas
- Featured pizza products
- Product search
- Category-based filtering
- Vegetarian and non-vegetarian options
- Product details and pricing
- Shopping cart
- Add and remove cart items
- Update product quantities
- Dynamic subtotal calculation
- Delivery fee calculation
- Checkout functionality
- Cash on Delivery support

## 📦 Product Management

- Display available pizza products
- Create new pizza products
- Update existing products
- Disable unavailable products
- Product categories
- Product pricing
- Product descriptions
- Product images
- Vegetarian product identification
- Featured product management
- Stock management
- Product availability management

## 🧾 Order Management

- Secure order creation
- Customer-specific order history
- Order details
- Delivery address management
- Server-side price calculation
- Server-side stock validation
- Automatic inventory updates
- Order status management
- Admin-controlled order processing
- Order status history
- Customer order tracking

## 👤 User Accounts

- Customer registration
- Customer login
- Authentication using JWT
- Secure password hashing using bcrypt
- Customer profile information
- Protected customer routes
- Customer-specific order history
- Account activation validation
- Separate customer and administrator access

## 👨‍💼 Admin Dashboard

- Dedicated admin dashboard
- Separate admin login interface
- Role-based admin authorization
- Dashboard statistics
- Total products overview
- Total orders overview
- Paid-order revenue overview
- Product management
- Add new pizza products
- Edit existing products
- Manage product availability
- View customer orders
- Update order status
- Admin-only backend APIs
- Protected administrative operations

## 🔐 Security

- JWT authentication
- bcrypt password hashing
- Role-based access control
- Customer order ownership validation
- CORS origin allowlist
- Helmet security headers
- Express rate limiting
- Request validation using Zod
- MongoDB ObjectId validation
- Server-side price calculation
- Server-side stock validation
- Protected admin routes
- Environment-based secret management

---

# 🛠️ Technology Stack

## 🎨 Frontend

- React.js
- Vite
- JavaScript
- React Router DOM
- Axios
- CSS
- Lucide React
- Socket.IO Client

## ⚙️ Backend

- Node.js
- Express.js
- JavaScript (ES Modules)
- JWT
- bcryptjs
- Mongoose
- Helmet
- CORS
- express-rate-limit
- Zod
- Socket.IO
- Razorpay SDK integration foundation

## 🗄️ Database

- MongoDB
- MongoDB Atlas
- Mongoose

## 🧰 Development Tools

- Visual Studio Code
- npm
- Git
- GitHub

---

# 🏗️ System Architecture

```mermaid
flowchart LR

    U[👤 Customer] --> FE[🌐 React Frontend]
    A[👨‍💼 Administrator] --> FE

    FE --> AUTH[🔐 Authentication]
    FE --> SHOP[🍕 Pizza Ordering]
    FE --> ADMIN[📊 Admin Dashboard]

    AUTH --> BE[⚙️ Express Backend]
    SHOP --> BE
    ADMIN --> BE

    BE --> SEC[🛡️ Security Middleware]
    SEC --> ROUTES[🛣️ API Routes]

    ROUTES --> USER[👤 User Management]
    ROUTES --> PROD[🍕 Product Management]
    ROUTES --> ORDER[🧾 Order Management]
    ROUTES --> PAYMENT[💳 Payment Integration]

    USER --> DB[(🗄️ MongoDB Atlas)]
    PROD --> DB
    ORDER --> DB
    PAYMENT --> DB
```

---

# 🔄 Application Workflow

```mermaid
flowchart TD

    A[🌐 Open CRUSTORA] --> B{Select Login Type}

    B --> C[👤 Customer Login]
    B --> D[👨‍💼 Admin Login]

    C --> E[🍕 Browse Pizza Menu]

    E --> F[🔎 Search / Categories]

    F --> G[🛒 Add to Cart]

    G --> H[🔐 Customer Authentication]

    H --> I[📍 Enter Delivery Address]

    I --> J[💳 Select Payment Method]

    J --> K[🛡️ Backend Validation]

    K --> L[🧾 Create Order]

    L --> M[(🗄️ MongoDB Atlas)]

    M --> N[✅ Order Confirmation]

    D --> O[📊 Admin Dashboard]

    O --> P[📦 Manage Products]

    O --> Q[🧾 Manage Orders]

    Q --> R[🔄 Update Order Status]
```

---

# 🍕 Customer Ordering Architecture

```mermaid
flowchart LR

    HOME[🏠 Homepage] --> MENU[🍕 Pizza Menu]

    MENU --> SEARCH[🔎 Search / Filter]

    SEARCH --> PRODUCT[📦 Product Details]

    PRODUCT --> CART[🛒 Shopping Cart]

    CART --> LOGIN[🔐 Customer Login]

    LOGIN --> CHECKOUT[📍 Checkout]

    CHECKOUT --> ADDRESS[🏠 Delivery Address]

    ADDRESS --> PAYMENT[💳 Payment Method]

    PAYMENT --> VALIDATE[🛡️ Order Validation]

    VALIDATE --> ORDER[🧾 Order Created]

    ORDER --> HISTORY[📋 Order History]
```

---

# 📦 Order Processing Architecture

```mermaid
flowchart TD

    A[🛒 Checkout Request] --> B[🔐 Authenticate Customer]

    B --> C[📦 Validate Cart Items]

    C --> D[🔎 Fetch Product Data]

    D --> E[💰 Calculate Current Prices]

    E --> F[📊 Check Product Stock]

    F --> G{Stock Available?}

    G -->|No| H[❌ Reject Order]

    G -->|Yes| I[🧮 Calculate Subtotal]

    I --> J[🚚 Calculate Delivery Fee]

    J --> K[🧾 Create Order]

    K --> L[📉 Update Inventory]

    L --> M[(🗄️ MongoDB Atlas)]

    M --> N[✅ Order Confirmation]
```

---

# 🔐 Security Architecture

```mermaid
flowchart TD

    A[🌐 Client Request] --> B[🛡️ Helmet]

    B --> C[🌍 CORS Validation]

    C --> D[🚦 Rate Limiting]

    D --> E[✅ Request Validation]

    E --> F[🔑 JWT Authentication]

    F --> G{User Role}

    G -->|Customer| H[👤 Customer Authorization]

    G -->|Admin| I[👨‍💼 Admin Authorization]

    H --> J[🎯 Protected API]

    I --> J

    J --> K[(🗄️ MongoDB Atlas)]
```

---

# 👨‍💼 Admin Architecture

```mermaid
flowchart TD

    LOGIN[🔐 Admin Login] --> AUTH[🔑 JWT Authentication]

    AUTH --> ROLE[🛡️ Admin Role Verification]

    ROLE --> DASH[📊 Admin Dashboard]

    DASH --> PRODUCTS[🍕 Product Management]

    DASH --> ORDERS[🧾 Order Management]

    DASH --> STATS[📈 Dashboard Statistics]

    PRODUCTS --> CREATE[➕ Add Product]

    PRODUCTS --> UPDATE[✏️ Update Product]

    PRODUCTS --> DISABLE[🚫 Disable Product]

    ORDERS --> VIEW[👁️ View Orders]

    ORDERS --> STATUS[🔄 Update Order Status]

    CREATE --> DB[(🗄️ MongoDB Atlas)]

    UPDATE --> DB

    DISABLE --> DB

    VIEW --> DB

    STATUS --> DB

    STATS --> DB
```

---

# 🗄️ Database Architecture

```mermaid
flowchart LR

    FE[🌐 React Frontend] --> API[🔌 API Request]

    API --> ROUTE[🛣️ Express Route]

    ROUTE --> AUTH[🔐 Authentication]

    AUTH --> MODEL[🧩 Mongoose Models]

    MODEL --> USERS[(👤 Users Collection)]

    MODEL --> PRODUCTS[(🍕 Products Collection)]

    MODEL --> ORDERS[(🧾 Orders Collection)]

    USERS --> DB[(🗄️ MongoDB Atlas)]

    PRODUCTS --> DB

    ORDERS --> DB
```

---

# 📡 Real-Time Order Updates

CRUSTORA uses Socket.IO infrastructure to support authenticated order-status subscriptions.

```mermaid
flowchart TD

    A[👤 Customer] --> B[🔐 Authenticated Socket Connection]

    B --> C[📋 Subscribe to Order]

    C --> D[🛡️ Verify Order Ownership]

    D --> E[📡 Socket Room]

    F[👨‍💼 Admin] --> G[🔄 Update Order Status]

    G --> H[(🗄️ MongoDB)]

    H --> I[📢 Order Update Event]

    I --> E

    E --> J[🔔 Customer Order Update]
```

---

# 📁 Project Structure

```text
CRUSTORA/
│
├── backend/
│   │
│   ├── src/
│   │   │
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── errors.js
│   │   │
│   │   ├── models/
│   │   │   ├── Order.js
│   │   │   ├── Product.js
│   │   │   └── User.js
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── orders.js
│   │   │   ├── payments.js
│   │   │   └── products.js
│   │   │
│   │   ├── app.js
│   │   ├── seed.js
│   │   └── server.js
│   │
│   ├── test/
│   │   └── health.test.js
│   │
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   │
│   ├── public/
│   │   └── favicon.svg
│   │
│   ├── src/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   │
│   ├── .env.example
│   ├── index.html
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

---

# 🧩 Architecture Highlights

## 🔐 Authentication

CRUSTORA uses JWT-based authentication for customer and administrator accounts.

Passwords are hashed using bcrypt before being stored in MongoDB.

The backend verifies JWT tokens before granting access to protected resources.

### Authentication Flow

```text
Customer / Admin Login
        │
        ▼
Email & Password Validation
        │
        ▼
Password Verification
        │
        ▼
JWT Generation
        │
        ▼
Authenticated Request
        │
        ▼
Protected API
```

## 👤 Customer & Admin Separation

CRUSTORA uses role-based access control.

Two account roles are supported:

- Customer
- Admin

Customer accounts can access customer-specific functionality.

Administrator accounts can access protected administrative operations.

The backend validates the user's role instead of relying only on frontend route visibility.

## 🍕 Product Management

Product information is stored in MongoDB through Mongoose models.

Administrators can:

- Add pizza products
- Update product information
- Change prices
- Update product availability
- Manage stock
- Feature products

## 🛒 Cart & Checkout

Customers can add products to their shopping cart and proceed to checkout.

The backend retrieves current product information from MongoDB before calculating the order total.

The backend does not trust client-submitted product prices or stock values.

## 📦 Inventory Management

```text
Product Selection
       │
       ▼
Current Product Data
       │
       ▼
Stock Validation
       │
       ▼
Stock Available?
       │
    ┌──┴──┐
    │     │
   Yes    No
    │     │
    ▼     ▼
 Create  Reject
 Order   Request
    │
    ▼
Update Stock
```

## 🧾 Order Management

Each order is associated with its authenticated customer.

The backend validates customer ownership before returning private order details.

Administrators can access the protected order-management APIs and update order statuses.

---

# 🔌 API Areas

| API Area | Purpose |
|---|---|
| Authentication | Customer registration, login and profile |
| Products | Product listing and product management |
| Orders | Order creation, history and order management |
| Payments | Razorpay order creation and verification foundation |
| Admin | Role-protected administrative operations |
| Health | Backend health verification |

### Main API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| POST | `/api/auth/register` | Register customer |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Current user |
| GET | `/api/products` | Get products |
| POST | `/api/products` | Add product (Admin) |
| PATCH | `/api/products/:id` | Update product (Admin) |
| DELETE | `/api/products/:id` | Disable product (Admin) |
| POST | `/api/orders` | Create order |
| GET | `/api/orders/mine` | Customer order history |
| GET | `/api/orders/:id` | Get order details |
| GET | `/api/orders/admin/all` | Get all orders (Admin) |
| PATCH | `/api/orders/:id/status` | Update order status (Admin) |

---

# 🧪 Testing

The application has been manually tested for:

- Customer registration
- Customer login
- Admin login
- Customer and admin separation
- Product listing
- Product management
- Shopping cart
- Checkout
- Order creation
- MongoDB Atlas connectivity
- Customer order history
- Admin order management
- Order status updates

### Backend Validation

```bash
npm install
npm test
```

### Frontend Validation

```bash
npm install
npm run build
```

---

# 📦 Local Setup

## ✅ Prerequisites

Make sure the following are installed:

- Node.js 20+
- npm
- Git
- MongoDB Atlas account
- Visual Studio Code

---

# 🗄️ 1. Database Setup

CRUSTORA uses MongoDB Atlas as its cloud database.

### MongoDB Atlas Configuration

1. Create or access your MongoDB Atlas cluster.
2. Create a database user.
3. Configure Network Access.
4. Get your MongoDB connection string.
5. Add the connection string to the backend environment file.

Database name:

```text
Crustora
```

Collections:

```text
Crustora/
│
├── users
├── products
└── orders
```

Create a `.env` file inside the backend directory using `.env.example`.

```env
NODE_ENV=development

PORT=5000

MONGODB_URI=your_mongodb_atlas_connection_string

JWT_SECRET=your_long_random_secret

JWT_EXPIRES_IN=1d

CLIENT_URL=http://localhost:5173

RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=

SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=
```

> ⚠️ Never upload your real `.env` file, MongoDB credentials, JWT secrets, or payment credentials to GitHub.

---

# ⚙️ 2. Backend Setup

Open a terminal in the project directory.

```bash
cd backend
npm install
```

Start the backend development server:

```bash
npm run dev
```

For production:

```bash
npm start
```

Backend server:

```text
http://localhost:5000
```

Backend API:

```text
http://localhost:5000/api
```

Health Check:

```text
http://localhost:5000/api/health
```

---

# 🎨 3. Frontend Setup

Open another terminal in the project directory.

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory.

```env
VITE_API_URL=http://localhost:5000/api

VITE_SOCKET_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

# 🚀 4. Running the Application

Once both frontend and backend servers are running:

1. Open the CRUSTORA website.
2. Browse the pizza menu.
3. Search or filter pizza products.
4. Add products to the shopping cart.
5. Register a customer account.
6. Login to your customer account.
7. Enter the delivery address.
8. Select an available payment method.
9. Place an order.
10. Open the order history.
11. Login through the separate admin interface.
12. Manage products and customer orders.
13. Update order status through the admin dashboard.

---

# 👑 Admin Access

CRUSTORA provides a dedicated administrator login and protected admin dashboard.

Administrator permissions are controlled through the backend user role.

Supported roles:

```text
customer
admin
```

The default role for newly registered accounts is `customer`.

Only an account with the `admin` role can access protected administrative APIs.

> ⚠️ Admin credentials must be managed securely. Never publish administrator email addresses, passwords, or private credentials in this repository.

---

# 🚀 Deployment

CRUSTORA is designed to be deployed using cloud hosting services.

### Deployment Architecture

| Component | Platform |
|---|---|
| Frontend | Render Static Site |
| Backend | Render Web Service |
| Database | MongoDB Atlas |
| Source Code | GitHub |

### Backend Environment Variables

Configure the following variables in Render:

```env
NODE_ENV=production

MONGODB_URI=your_mongodb_atlas_connection_string

JWT_SECRET=your_production_secret

JWT_EXPIRES_IN=1d

CLIENT_URL=your_deployed_frontend_url
```

Add payment and email environment variables only when those integrations are configured.

### Frontend Environment Variables

```env
VITE_API_URL=your_deployed_backend_url/api

VITE_SOCKET_URL=your_deployed_backend_url
```

> Important: Production environment variables must be configured through Render's environment settings. Never commit production secrets to GitHub.

---

# ⚠️ Production Readiness

Before accepting real customer orders:

- Verify production MongoDB connectivity.
- Configure secure production secrets.
- Verify backend CORS settings.
- Test customer and administrator authorization.
- Configure database backups.
- Verify order creation and inventory handling.
- Configure monitoring and error logging.
- Verify all production API endpoints.

The Razorpay backend routes provide an integration foundation. Complete payment reconciliation, webhook handling, and production payment testing before enabling live online payments.

---

# 👨‍💻 Author

**Manjeet Prabhakar Rawat**

**Live Website:** [CRUSTORA – Pizza Delivery Platform](https://crustora.onrender.com/)
GitHub: [ManjeetPrabhakarRawat](https://github.com/ManjeetPrabhakarRawat)

---

<p align="center">
  Made with ❤️ for pizza lovers.
  <br />
  <strong>CRUSTORA — PIZZA, PERFECTED.</strong>
</p>
