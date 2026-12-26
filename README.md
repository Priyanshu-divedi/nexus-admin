# NexusAdmin

A full-stack admin dashboard for managing users, products and orders. The frontend is built with React, Vite and Tailwind CSS. The backend is an Express API with a MongoDB database. It works on phones, tablets and desktops, and comes with a dark mode.

**Live app:** https://nexus-admin-lilac.vercel.app/

**API health check:** https://nexus-admin-api-2enf.onrender.com/api/health

> The backend runs on a free Render plan and goes to sleep when nobody uses it. The first request after a break can take 30 to 60 seconds. After that it is fast.

Accounts are created by an admin, so there is no public sign-up. To try the app yourself, run it on your computer (steps below) and log in with the admin account you create when you seed the database.

![Dashboard](docs/dashboard-light.png)

## Features

- **Real login.** Secure sign-in with JWT tokens and hashed passwords. Pages open only after login, and the app sends you back to the page you asked for. "Keep me logged in" is supported.
- **Roles.** Admin, Editor and User. Only admins manage users. Admins and editors can change products and orders. Only admins can delete orders.
- **Dashboard.** Key numbers, a 7-day revenue chart, top products and recent orders.
- **Users.** Add, edit and delete users. Search, filter by role, sort by column and move through pages.
- **Products.** The same tools as Users, plus stock badges for in stock, low stock and out of stock.
- **Orders.** Filter by status, search by order number or customer, open an order to see its items and change its status, and export the list as CSV.
- **Analytics and Reports.** Charts for sales and growth, and a report list you can export as CSV.
- **Settings.** Profile details, password strength meter and notification toggles.
- **Search from the top bar.** Find any user, product, order or page. Click a result to open it, or press `Ctrl+K` to jump to the search box.
- **Dark mode.** One click in the top bar. Your choice is remembered.
- **Responsive.** Tables turn into cards on small screens, and the sidebar becomes a drawer.
- **Saved data.** Everything is stored in MongoDB, so changes stay for everyone and after every refresh.

## Screenshots

| Users | Orders |
| --- | --- |
| ![Users](docs/users.png) | ![Orders](docs/orders.png) |

| Dark mode | Mobile |
| --- | --- |
| ![Dark mode](docs/dashboard-dark.png) | <img src="docs/mobile.png" width="260" alt="Mobile view" /> |

## Built with

- [React](https://react.dev) and [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [Recharts](https://recharts.org) for charts
- [Lucide](https://lucide.dev) for icons
- [Node.js](https://nodejs.org) and [Express](https://expressjs.com) for the API
- [MongoDB Atlas](https://www.mongodb.com/atlas) and [Mongoose](https://mongoosejs.com) for the database
- JWT and bcrypt for login
- Frontend on [Vercel](https://vercel.com), backend on [Render](https://render.com)

## Run it on your computer

You need [Node.js](https://nodejs.org) and a free [MongoDB Atlas](https://www.mongodb.com/atlas) database.

**1. Get the code**

```bash
git clone https://github.com/Priyanshu-divedi/nexus-admin.git
cd nexus-admin
```

**2. Start the backend**

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and fill in your own values:

| Variable | What it is |
| --- | --- |
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | A long random text, at least 32 characters |
| `CLIENT_URL` | The frontend address, for example `http://localhost:5173` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | The first admin account, used by the seed script |

Never commit your `.env` file. Then load the starting data and run the API:

```bash
npm run seed
npm run dev
```

The API runs on `http://localhost:5000`.

**3. Start the frontend**

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the address that the terminal shows, usually `http://localhost:5173`, and log in with the admin account from your `.env`.

To point the frontend at a different API, set `VITE_API_URL` (for example in `frontend/.env`). To make a production build, run `npm run build` in `frontend`.

## API overview

| Area | Routes | Who can use it |
| --- | --- | --- |
| Auth | `POST /api/auth/login`, `GET /api/auth/me`, `PUT /api/auth/profile`, `PUT /api/auth/password` | Login is public, the rest need a login |
| Users | `GET/POST /api/users`, `PUT/DELETE /api/users/:id` | Admin |
| Products | `GET /api/products`, `POST/PUT/DELETE /api/products` | Everyone can read, Admin and Editor can change |
| Orders | `GET/POST/PUT /api/orders`, `DELETE /api/orders/:id` | Everyone can read, Admin and Editor can change, Admin can delete |
| Health | `GET /api/health` | Public |

The login route allows 10 tries per 15 minutes for each IP address and email, to slow down password guessing.

## Project structure

```
nexus-admin
├── frontend            React app
│   └── src
│       ├── components  Sidebar, top bar and search
│       ├── context     Login and theme state
│       ├── hooks       Loading lists from the API
│       ├── services    API client and token storage
│       └── pages       Dashboard, Users, Products, Orders and more
└── backend             Express API
    ├── models          User, Product and Order
    ├── controllers     The logic for each route
    ├── routes          URL paths
    ├── middleware      Login check, roles, rate limit and errors
    └── seed.js         Adds the first admin and sample data
```

## What is next

- Create orders from the app
- Image upload for products
- Real numbers on the Dashboard and Analytics pages
- Forgot password
- Invoice download for orders

## Author

Priyanshu Divedi. [GitHub](https://github.com/Priyanshu-divedi)
