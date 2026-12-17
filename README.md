# JavaScript Frameworks – Online Shop

![TypeScript](https://img.shields.io/badge/TypeScript-blue)
![React](https://img.shields.io/badge/React-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-purple)
![Vite](https://img.shields.io/badge/Vite-yellow)

An online shop built with React, TypeScript and Tailwind CSS as my course assignment for JavaScript Frameworks at Noroff. Product data comes from the [Noroff Online Shop API](https://v2.api.noroff.dev/online-shop).

## Features

- Browse all products in a clean grid with pagination
- See which products are on sale and how big the discount is
- Add products to the cart straight from the home page
- Open a product page with more details and customer reviews
- Search for products and filter them by tag
- Save products as favorites (kept between visits)
- View the cart, change quantities and check out
- Fill in a validated contact form
- Friendly error and loading messages, plus a 404 page

## Tech stack

| Area      | Tools                                  |
| --------- | -------------------------------------- |
| Framework | React 19, TypeScript                   |
| Build     | Vite                                   |
| Styling   | Tailwind CSS 4                         |
| Routing   | TanStack Router                        |
| State     | Zustand (cart, favorites, toasts)      |
| Icons     | lucide-react, hamburger-react          |
| Testing   | Vitest, React Testing Library          |
| Linting   | ESLint                                 |

---

## 📦 Getting started

You need [Node.js](https://nodejs.org/) installed.

1. Clone the repository:

   ```bash
   git clone https://github.com/Liz-nor/JSF.git
   ```

2. Go into the folder:

   ```bash
   cd JSF
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

   Then open the link shown in the terminal (usually http://localhost:5173).

### Available scripts

| Command                 | What it does                         |
| ----------------------- | ------------------------------------ |
| `npm run dev`           | Starts the development server        |
| `npm run build`         | Type-checks and builds for production |
| `npm run preview`       | Previews the production build        |
| `npm run lint`          | Runs ESLint                          |
| `npm test`              | Runs the tests with Vitest           |
| `npm run test:coverage` | Runs the tests with a coverage report |

## 🗂️ Project structure

```
src/
├── api/          # Fetching products from the Noroff API
├── assets/       # Images
├── components/   # Reusable UI (Header, Footer, Cart, Search, Toast, ...)
├── pages/        # Home, Product detail, Cart, Checkout success, Contact, About, 404
├── store/        # Zustand stores for cart, favorites and toasts
├── router.tsx    # Routes
└── main.tsx      # App entry point
```

## 🧭 Pages

| Route                  | Page                     |
| ---------------------- | ------------------------ |
| `/`                    | Home – all products      |
| `/product/:productId`  | Product details          |
| `/cart`                | Cart                     |
| `/checkoutSuccess`     | Order confirmation       |
| `/contact`             | Contact form             |
| `/about`               | About                    |

---

## License

MIT

## Contact

Lise Ervik – [LinkedIn](https://www.linkedin.com/in/lise-ervik-9b688b237/)
