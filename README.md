# 🍕 BigBite — Pizza Ordering & Delivery Platform

BigBite is a pizza ordering and delivery platform that connects customers with local pizza restaurants. Customers can explore food menus, place orders, and track their order progress, while vendors can manage their restaurants, menu items, and customer orders through a dedicated dashboard.

The platform also includes an admin dashboard for managing users, approving vendors and menu items, and monitoring transactions.

## ✨ Features

### Customer
- Browse available pizzas and food items from different restaurants.
- Explore menu items by category.
- View detailed food information and restaurant details.
- Place food orders with delivery information.
- View and track order status.
- Manage personal profile.
- Submit reviews and ratings for eligible orders.

### Vendor
- Register as a vendor and submit a restaurant for admin approval.
- Create and manage restaurant profiles.
- Add, update, and delete menu items.
- Submit menu items for admin approval.
- View and manage customer orders.
- Accept or reject pending orders.
- Manage Free and Premium subscriptions.
- View subscription information.

### Admin
- View and manage registered customers and vendors.
- Block and unblock users.
- Review and approve or reject vendor applications.
- Review, approve, and reject menu items.
- Manage published menu items.
- Monitor transactions and subscription payments.

### Subscription
- Free vendors can publish up to 3 active menu items.
- Premium vendors can publish unlimited active menu items.
- Premium vendors receive featured placement and a Premium badge.
- Stripe Checkout is used for vendor Premium subscriptions.

### Additional
- Responsive design for desktop, tablet, and mobile.
- Role-based access for customers, vendors, and admins.
- Authentication with Better Auth.
- Order status updates and delivery information.
- Image uploads for menu items.

## 🛠️ Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React
- Motion for React
- Sonner
- Better Auth Client

### Backend
- Node.js
- Express.js
- MongoDB
- Better Auth
- Stripe

### Tools & Services
- Git and GitHub
- Vercel
- Stripe Checkout
- MongoDB Atlas

### Important npm Packages

**Frontend**
- `next`
- `react`
- `react-dom`
- `typescript`
- `tailwindcss`
- `better-auth`
- `mongodb`
- `stripe`
- `lucide-react`
- `motion`
- `sonner`

**Backend**
- `express`
- `mongodb`
- `stripe`

> Note: This is the package list based on the technologies used in the project. Check the client and server `package.json` files for the complete and exact dependency list.

## 📁 Project Structure

BigBite uses separate repositories for the frontend and backend.

```text
BigBite/
├── bigbite-client/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── public/
│   ├── package.json
│   └── ...
│
└── bigbite-server/
    ├── routes/
    ├── middleware/
    ├── config/
    ├── server.js
    ├── package.json
    └── ...
```

The actual folder structure may vary depending on the final implementation.

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js (LTS recommended)
- npm
- MongoDB Atlas account or a local MongoDB instance
- Stripe account for subscription testing
- Git

### 1. Clone the repositories

Clone the frontend repository:

```bash
git clone YOUR_CLIENT_REPOSITORY_URL
cd bigbite-client
```

Clone the backend repository in a separate terminal:

```bash
git clone YOUR_SERVER_REPOSITORY_URL
cd bigbite-server
```

### 2. Install dependencies

For the frontend:

```bash
npm install
```

For the backend:

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the frontend project and a `.env` file in the backend project.

Add the required environment variables using the names configured in your application.

**Frontend — `.env.local`**

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
BETTER_AUTH_URL=http://localhost:3000
APP_URL=http://localhost:3000
```

**Backend — `.env`**

```env
MONGODB_URI=your_mongodb_connection_string
STRIPE_SECRET_KEY=your_stripe_secret_key
```

Additional authentication and Stripe webhook variables may be required depending on your final configuration.

**Important:** Never commit `.env` or `.env.local` files to GitHub. Keep secret keys private and configure production environment variables in your hosting provider.

## 🚀 Running Locally

### Start the backend

Navigate to the backend directory:

```bash
cd bigbite-server
npm install
```

Run the backend using the development script configured in its `package.json`.

For example, if the project uses a `dev` script:

```bash
npm run dev
```

The backend API should be available at:

```text
http://localhost:5000
```

### Start the frontend

Open another terminal:

```bash
cd bigbite-client
npm install
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

BigBite should now be running locally.

## 🌐 Live Demo

**Live Website:** YOUR_LIVE_WEBSITE_URL

## 📂 Repositories

- **Frontend Repository:** YOUR_CLIENT_REPOSITORY_URL
- **Backend Repository:** YOUR_SERVER_REPOSITORY_URL

## 🔐 Environment Variables Reference

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | Backend API base URL |
| `BETTER_AUTH_URL` | Better Auth application URL |
| `APP_URL` | Frontend application URL for payment redirects |
| `MONGODB_URI` | MongoDB connection string |
| `STRIPE_SECRET_KEY` | Stripe server-side secret key |

Add any other variables required by your actual authentication, image upload, and Stripe webhook configuration.

## 💳 Payment Integration

BigBite uses Stripe Checkout for vendor Premium subscriptions.

The subscription flow:

1. Vendor selects the Premium plan.
2. Backend creates a Stripe Checkout Session.
3. Vendor is redirected to Stripe Checkout.
4. Stripe processes the test or live subscription payment.
5. Payment is verified before the vendor's subscription is activated.

For local development, use Stripe test mode and never expose secret keys in frontend code.

## 🎨 Brand Identity

- **Primary:** `#A85D62`
- **Secondary:** `#E8D5C5`
- **Dark Burgundy:** `#81444A`
- **Background:** `#FAF7F4`

## 📌 Project Status

BigBite is a portfolio project built to demonstrate full-stack web development skills, including authentication, database operations, role-based dashboards, order management, and subscription payment integration.

---

<!-- **Built with ❤️ for pizza lovers — BigBite 🍕** -->