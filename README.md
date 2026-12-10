# Mini Store
 
A small online store made with Node.js. You can see products, add them to a cart, and buy them. The store keeps track of how many items are left.
 
## What it does
 
- Shows a list of products
- Adds items to a cart and shows the total price
- Lowers the stock when you buy
- Does not let you buy more than what is in stock
- Does not let you buy with an empty cart
 
## How to run it
 
You need Node.js installed on your computer.
 
1. Open a terminal in the Mini_Store folder.
2. Install the packages:
 
```
npm install
```
 
3. Start the store:
 
```
npm start
```
 
4. Open your browser and go to http://localhost:3000
 
Keep the terminal open. If you press Ctrl + C, the store stops.
 
## How to run the tests
 
```
npm test
```
 
There are 3 tests. They check that:
 
- The cart total is correct and buying lowers the stock
- You cannot buy more than the stock
- You cannot buy with an empty cart
 
## Files
 
- `server.js` - starts the website
- `store.js` - the store rules (products, cart, stock)
- `store.test.js` - the tests
- `public/` - the pages you see in the browser
- `package.json` - project settings and commands
 
## Problems and fixes
 
**The page does not open.**
Make sure you ran `npm start` and the terminal is still open.
 
**I see an error about `venv`.**
You can ignore it. `venv` is for Python. This project uses Node.js, so you only need `npm install`.
 
**Port 3000 is already in use.**
Close the other program that uses it, or change the port in `server.js`.
 
