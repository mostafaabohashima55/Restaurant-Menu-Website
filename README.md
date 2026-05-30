# Dla3 Ker4ak — Restaurant Menu Website

## Project Overview

A multi-page, client-side restaurant menu web application for **Dla3 Ker4ak**. Guests can browse dishes, view details, and manage a shopping cart. Administrators can manage menu items through a dashboard backed by a REST API on [MockAPI.io](https://mockapi.io). The app runs as static HTML, CSS, and JavaScript with no build step.

## Features

- **Home** — Hero section and up to three featured dishes loaded from the API
- **Menu browsing** — Grid of dishes with loading state
- **Search** — Filter by dish name or description
- **Category filter** — Appetizers, Main Course, Desserts, Beverages
- **Sorting** — Price (low to high / high to low) and name (A–Z)
- **Item details** — Image, description, price, category, and comma-separated ingredients
- **Shopping cart** — Add items, stack quantities, remove items, live navbar badge
- **Order summary** — Subtotal, 10% tax, and total on the cart page
- **Checkout** — Clears the cart, shows a success message, and redirects to home (no payment gateway)
- **Admin dashboard** — Table of all menu items with edit and delete actions
- **Add / edit items** — Forms with image file picker and live preview; data sent to MockAPI
- **Notifications** — Bootstrap toasts (and alerts on some admin actions)

## Pages / Sections

| Page | File | Purpose |
|------|------|---------|
| Home | `index.html` | Welcome hero and featured dishes |
| Menu | `menu.html` | Full menu with search, filters, and sort |
| Item details | `details.html` | Single dish view (`?id=` query param) |
| Cart | `cart.html` | Cart items and order summary |
| Admin | `admin.html` | Manage all menu items |
| Add item | `add-item.html` | Create a new menu item |
| Edit item | `edit-item.html` | Update an existing item (`?id=` query param) |

Shared UI on every page: sticky navigation (Home, Menu, Cart with badge, Admin) and footer.

## Technologies Used

| Layer | Stack |
|-------|--------|
| Markup & styling | HTML5, CSS3, [Bootstrap 5.3](https://getbootstrap.com/) (CDN) |
| Logic | Vanilla JavaScript (ES6+) |
| HTTP | [Axios](https://axios-http.com/) (CDN) |
| API | [MockAPI.io](https://mockapi.io) REST resource (`items`) |
| Client storage | `localStorage` (cart) |
| Assets | Local images in `Photos/` |

`package.json` is present with a placeholder build script only; dependencies are loaded from CDNs in the HTML files.

## Folder Structure

```
Front Resturant System/
├── index.html              # Home page
├── menu.html               # Menu listing
├── details.html            # Dish details
├── cart.html               # Shopping cart
├── admin.html              # Admin dashboard
├── add-item.html           # Add dish form
├── edit-item.html          # Edit dish form
├── package.json            # Minimal npm metadata (no real build)
├── README.md
├── JS/
│   ├── utils.js            # API URL, cart helpers, toasts
│   ├── home.js             # Featured dishes (home page)
│   ├── menu.js             # Menu load, filter, sort
│   ├── details.js          # Single item view
│   ├── cart.js             # Cart display and checkout
│   ├── admin.js            # Admin table, delete
│   ├── add-item.js         # POST new item
│   └── edit-item.js        # GET/PUT existing item
├── Style/
│   └── styles.css          # Custom theme and responsive rules
└── Photos/                 # Logo, hero background, dish images
```

## Installation & Setup

1. **Clone or download** the project to your machine.

2. **MockAPI resource** — The app expects an `items` resource. Each item should support fields such as:
   - `name`, `image`, `description`, `price`, `category`, `ingredients`

   Example shape:

   ```json
   {
     "name": "Grilled Salmon",
     "image": "./Photos/example.jpg",
     "description": "Fresh salmon with lemon butter sauce",
     "price": 24.99,
     "category": "Main Course",
     "ingredients": "Salmon, Lemon, Butter, Garlic, Herbs"
   }
   ```

3. **API endpoint** — Set your MockAPI URL in `JS/utils.js`:

   ```javascript
   const API_BASE_URL = "https://YOUR_PROJECT.mockapi.io/api/YOUR_RESOURCE/items";
   ```

   The home page (`JS/home.js`) also defines `API_BASE_URL`; keep both in sync if you change the endpoint.

4. **Dish images (admin forms)** — Add and edit flows save image paths as `./Photos/<filename>`. After submitting a form, place the uploaded file in the `Photos/` folder with the same name so images display correctly locally.

## Run Instructions

This is a static site. Serve the project root over HTTP (opening `index.html` directly may block some API requests in the browser).

**Option A — VS Code / Cursor**  
Use a “Live Server” or similar extension and open `index.html`.

**Option B — Node (npx)**  
From the project root:

```bash
npx serve .
```

**Option C — Python**

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080` (or the port your tool prints).

### Usage

- **Guests:** Home → Menu → Details → Add to Cart → Cart → Checkout  
- **Admin:** Admin → Add New Item / Edit / Delete (no login is implemented)

## Responsive Design

- Viewport meta tag on all pages for mobile scaling  
- Bootstrap grid (`col-md-*`, `col-lg-*`) for cards and cart layout  
- Collapsible navbar (`navbar-expand-lg` + toggler) on small screens  
- Custom breakpoints in `Style/styles.css` (`@media (max-width: 768px)`): shorter hero, smaller headings, adjusted nav links, compact admin tables  

Color theme (CSS variables): terracotta primary (`#C85A3A`), beige secondary (`#F4E4D7`), dark charcoal accent (`#2C2C2C`), light background (`#F9F7F4`).

## Screenshots

<!-- Add screenshots when available -->

| Screen | Placeholder |
|--------|-------------|
| Home | `![Home](./docs/screenshots/home.png)` |
| Menu | `![Menu](./docs/screenshots/menu.png)` |
| Item details | `![Details](./docs/screenshots/details.png)` |
| Cart | `![Cart](./docs/screenshots/cart.png)` |
| Admin | `![Admin](./docs/screenshots/admin.png)` |

Create a `docs/screenshots/` folder and replace the paths above with your captures.

## Future Improvements

- Add authentication for the admin area  
- Centralize shared logic (`API_BASE_URL`, cart, toasts) so `home.js` and `utils.js` are not duplicated  
- Implement real image upload or hosting instead of manual `Photos/` placement  
- Cart quantity controls (increase/decrease) without removing and re-adding items  
- Align footer branding (some pages use “Savory Restaurant”, others “Dla3 Ker4ak”)  
- Add a `LICENSE` file if open-source distribution is planned  
- Optional: npm script for a local static server in `package.json`

## Author

*Mostafa Ali*
