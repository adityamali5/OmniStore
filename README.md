# OmniStore

OmniStore is a responsive e-commerce homepage built using
React and Vite as part of my Week 1 internship assignment.

## Features

- Reusable React components
- Responsive product grid
- Dynamic product rendering
- Product sale badges
- Indian currency formatting
- Shopping cart icon with a fixed count
- Responsive header and footer
- Product hover animations

## Technologies Used

- React.js
- Vite
- JavaScript (ES6)
- HTML5
- CSS3
- Git and GitHub

## Components

- Header.jsx
- ProductCard.jsx
- ProductGrid.jsx
- Footer.jsx

## How to Run

1. Clone the repository.
2. Open the project folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the localhost URL displayed in the terminal.

## Learning Outcomes

Through this project, I learned how to create reusable
React components, pass data using props, render lists
using map(), and build responsive layouts using CSS Grid.

## 🚀 Week 2 – Shopping Cart & Search with State

### Overview

In Week 2 of my React internship at SkillMe, I enhanced OmniStore by implementing an interactive shopping cart, real-time product search and dynamic category filtering using React state management.

### Features Implemented

- Functional Add to Cart buttons
- Dynamic cart item counter
- Increase and decrease product quantities
- Automatic removal when quantity reaches zero
- Duplicate product handling
- Real-time total price calculation
- Live product search
- No products found message
- Responsive sliding shopping cart
- Dynamic category filters
- Persistent cart using localStorage
- Animated toast notifications
- Mobile-responsive interface

### Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- Git and GitHub
- Vercel

### Concepts Learned

- React useState and useEffect hooks
- Event handling
- Lifting state up
- Passing functions through props
- Immutable state updates
- Conditional rendering
- Array methods – map, filter, find and reduce
- Browser localStorage

### Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

### Live Demo

[Visit OmniStore](https://omni-store-aditya.vercel.app/)

### Internship

React Frontend Development Internship  
SkillMe

### Author

Aditya Mali 

---

## Week 3 – Real Products, Detail Pages & Routing

As part of my React Frontend Internship at SkillMe,
I upgraded OmniStore from a static product catalogue
to a dynamic e-commerce application with API integration
and client-side routing.

### Features Implemented

- Real-time product fetching using the DummyJSON API
- Dynamic product detail pages
- Client-side navigation using React Router
- Product image gallery
- Product ratings and stock availability
- Discount percentage badges
- Live product search
- Dynamic category filtering
- Shopping cart with localStorage persistence
- Loading and error handling with retry functionality
- Custom 404 Not Found page
- Responsive product detail layouts

### Technologies Used

- React.js
- JavaScript (ES6+)
- React Router DOM
- Vite
- CSS3
- DummyJSON REST API
- LocalStorage
- Git & GitHub
- Vercel

### React Concepts Practiced

- useState
- useEffect
- useParams
- useNavigate
- Component-based architecture
- Conditional rendering
- Asynchronous data fetching
- Dynamic routing and URL parameters
- API error handling

### API Integration

Products: https://dummyjson.com/products?limit=30

Categories: https://dummyjson.com/products/categories

Product Details: https://dummyjson.com/products/1

### Application Routes

| Route | Description |
|-------|-------------|
| / | Product catalogue |
| /product/:id | Individual product details |
| * | Custom 404 page |

### Live Demo

https://omni-store-aditya.vercel.app/

### Learning Outcomes

This milestone helped me understand how React applications
communicate with external APIs, manage asynchronous data,
handle errors and provide seamless navigation without
full-page reloads.

I also improved my understanding of reusable components,
state management and production deployment.

### Author

Aditya Mali
React Frontend Intern – SkillMe