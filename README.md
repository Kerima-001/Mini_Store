# Mini Store

A lightweight online store built with Node.js. Browse products, fill a cart, and check out, with stock tracking and business rules covered by automated tests.

---

## Features

- Product catalog served from a simple Node.js backend
- Shopping cart with automatic total calculation
- Stock management: checkout reduces inventory
- Safe checkout rules: you can't buy more than what is in stock, and you can't check out an empty cart
- Built-in tests using Node's native test runner (no extra test framework needed)

---

## Quick Start

### Prerequisites

- Node.js 18 or newer (https://nodejs.org/)
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd Mini_Store

# 2. Install dependencies
npm install

# 3. Start the server
npm start
```

Then open your browser at http://localhost:3000

Note: Keep the terminal open while using the store. Pressing Ctrl + C stops the server.

---

## Running Tests

```bash
npm test
```

The test suite checks the core store logic:

| Test | What it verifies |
| --- | --- |
| Cart total and checkout reduce stock | Totals are calculated correctly and inventory drops after checkout |
| Cannot exceed stock | Customers can't add or buy more units than are available |
| Empty cart cannot checkout | Checkout is rejected when the cart has no items |

---

## Project Structure

```
Mini_Store/
|-- public/            Front end (HTML, CSS, client-side JS)
|-- server.js          Web server, serves the site and handles requests
|-- store.js           Store logic: products, cart, stock, checkout
|-- store.test.js      Automated tests for the store logic
|-- package.json       Scripts and project metadata
|-- README.md          This file
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm install` | Installs project dependencies |
| `npm start` | Starts the server at http://localhost:3000 |
| `npm test` | Runs the test suite |

---

## How It Works

1. `store.js` holds the business logic. It keeps track of products and stock, calculates cart totals, and enforces the checkout rules.
2. `server.js` exposes that logic over HTTP and serves the front end from `public/`.
3. `public/` is what customers see and interact with in the browser.

Keeping the logic separate from the server makes it easy to test and easy to extend.

---

## Roadmap

- [ ] Expand the catalog with more products and categories
- [ ] Search and category filters
- [ ] Modern dark digital theme with animations
- [ ] Slide-out cart with live totals
- [ ] Low-stock badges
- [ ] Persistent storage (database or JSON file)

---

## Contributing

1. Fork the project
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Make your changes and run `npm test`
4. Commit and push: `git commit -m "Add my feature"` then `git push origin feature/my-feature`
5. Open a pull request

---

## Troubleshooting

**Page won't load at localhost:3000**
Make sure `npm start` is running and the terminal wasn't stopped with Ctrl + C.

**`venv\Scripts\activate` fails**
That is a Python command. This is a Node.js project, so no virtual environment is needed. Just use `npm install`.

**Port 3000 already in use**
Close the other program using it, or change the port in `server.js`.

---

## License

Released under the ISC License.
