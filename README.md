# NexusAdmin

A modern admin dashboard for managing users, products and orders. Built with React, Vite and Tailwind CSS. Works on phones, tablets and desktops, and comes with a dark mode.

**Live demo:** https://nexus-admin-lilac.vercel.app/

**Demo login:** `admin@nexus.com` / `admin123`

![Dashboard](docs/dashboard-light.png)

## Features

- **Login and protected pages.** Pages open only after login, and the app sends you back to the page you asked for. "Keep me logged in" is supported.
- **Dashboard.** Key numbers, a 7-day revenue chart, top products and recent orders.
- **Users.** Add, edit and delete users. Search, filter by role, sort by column and move through pages.
- **Products.** The same tools as Users, plus stock badges for in stock, low stock and out of stock.
- **Orders.** Filter by status, search by order number or customer, open an order to see its items and change its status, and export the list as CSV.
- **Analytics and Reports.** Charts for sales and growth, and a report list you can export as CSV.
- **Settings.** Profile details, password strength meter and notification toggles.
- **Search from the top bar.** Find any user, product, order or page. Click a result to open it, or press `Ctrl+K` to jump to the search box.
- **Dark mode.** One click in the top bar. Your choice is remembered.
- **Responsive.** Tables turn into cards on small screens, and the sidebar becomes a drawer.
- **Saved data.** Your changes stay after a refresh (stored in the browser).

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
- Deployed on [Vercel](https://vercel.com)

## Run it on your computer

You need [Node.js](https://nodejs.org) installed.

```bash
git clone https://github.com/Priyanshu-divedi/nexus-admin.git
cd nexus-admin/frontend
npm install
npm run dev
```

Then open the address that the terminal shows, usually `http://localhost:5173`.

To make a production build:

```bash
npm run build
```

## Project structure

```
nexus-admin
├── frontend            React app
│   └── src
│       ├── components  Sidebar, top bar and search
│       ├── context     Login and theme state
│       ├── data        Sample users, products and orders
│       ├── hooks       Saving data in the browser
│       └── pages       Dashboard, Users, Products, Orders and more
└── backend             Express and MongoDB API (in progress)
```

## What is next

- Connect the backend so login and data are stored in a real database
- Image upload for products
- Invoice download for orders

## About the data

This version uses sample data and a demo login, and it saves changes in your browser only. Real accounts and a shared database come with the backend.

## Author

Priyanshu Divedi. [GitHub](https://github.com/Priyanshu-divedi)
