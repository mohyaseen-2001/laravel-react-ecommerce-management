# E-Commerce Management System

An e-commerce management app with a Laravel JSON API and a React dashboard.

## Features

- Dashboard totals and recent orders
- Products: list, create, update, delete, search, and image upload
- Categories and customers
- Orders and order details
- Paginated API responses and sample seeded data
- React Context for shared store data, Axios for API requests, and React Router for pages

## Requirements

- PHP 8.2 or newer
- Composer
- Node.js and npm

## Run the Laravel API

Open a terminal in the project root and run:

```powershell
composer install
Copy-Item .env.example .env
if (!(Test-Path database/database.sqlite)) { New-Item -ItemType File database/database.sqlite }
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
php artisan serve --port=8000
```

The API will be available at `http://127.0.0.1:8000/api`.

## Run the React dashboard

Open a second terminal in the project root:

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`. The React Vite proxy forwards `/api` requests to the Laravel server at `http://127.0.0.1:8000`.

## API endpoints

- `GET /api/dashboard`
- `/api/users`
- `/api/categories`
- `/api/products`
- `/api/orders`
- `/api/order-items`

Resource endpoints support the implemented CRUD operations. List responses are paginated, and product/category images are served through Laravel's public storage disk.
