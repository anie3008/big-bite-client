<!-- # 🍕 BigBite — Pizza Ordering & Delivery Platform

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

## 📁 Project Structure

BigBite uses separate repositories for the frontend and backend.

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
    ├── index.js
    ├── package.json
    └── ...
```



### Configure environment variables



**Frontend — `.env`**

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

## 🌐 Live Demo

**Live Website:** https://big-bite-client.vercel.app

## 📂 Repositories

- **Frontend Repository:** https://github.com/anie3008/big-bite-client
- **Backend Repository:** https://github.com/anie3008/big-bite-server

## 🔐 Environment Variables Reference

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | Backend API base URL |
| `BETTER_AUTH_URL` | Better Auth application URL |
| `APP_URL` | Frontend application URL for payment redirects |
| `MONGODB_URI` | MongoDB connection string |
| `STRIPE_SECRET_KEY` | Stripe server-side secret key |


## 💳 Payment Integration

BigBite uses Stripe Checkout for vendor Premium subscriptions.

The subscription flow:

1. Vendor selects the Premium plan.
2. Backend creates a Stripe Checkout Session.
3. Vendor is redirected to Stripe Checkout.
4. Stripe processes the test or live subscription payment.
5. Payment is verified before the vendor's subscription is activated.

## 🎨 Brand Identity

- **Primary:** `#A85D62`
- **Secondary:** `#E8D5C5`
- **Dark Burgundy:** `#81444A`
- **Background:** `#FAF7F4`

## 📌 Project Status

BigBite is a portfolio project built to demonstrate full-stack web development skills, including authentication, database operations, role-based dashboards, order management, and subscription payment integration.

---

**Built with ❤️ for pizza lovers — BigBite 🍕** -->