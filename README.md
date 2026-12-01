# Foodies — React Food Ordering App

Foodies is a responsive food-ordering prototype built with React 18. Browse a
sample menu, add and remove items from your cart, place a mock order, and submit
a demo contact form. It is a client-side learning project: orders and contact
messages are not sent to a server.

## Features

- Persistent navigation between Home, Menu, and Contact screens
- Welcome screen with a Start Ordering call to action
- Static menu cards with item descriptions, prices, and add-to-cart actions
- Live cart with individual item removal, a calculated total, and mock checkout
- Order confirmation screen with a return-to-menu action
- Contact form with required name, email, and message fields
- Responsive layout and keyboard-visible focus styles

## Tech stack

- React 18 with functional components and `useState`
- Vite development server and production bundler
- HTML5 and responsive CSS; no routing library or backend

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm

### Install and run

```bash
git clone https://github.com/Educative-Content/Food-Ordering-App.git
cd Food-Ordering-App
npm install
npm start
```

Open [http://localhost:5173](http://localhost:5173) in your browser. To create
and preview an optimized production build, run:

```bash
npm run build
npm run preview
```

## Project structure

```text
├── index.html
├── src/
│   ├── App.jsx
│   ├── Cart.jsx
│   ├── Contact.jsx
│   ├── FoodItem.jsx
│   ├── Menu.jsx
│   ├── index.jsx
│   └── styles.css
├── package.json
└── README.md
```

## Future enhancements

- Add client-side routing with React Router
- Connect order placement and contact submissions to a backend
- Add authentication, user profiles, menu categories, and search

## License

This project is available under the [MIT License](LICENSE).
