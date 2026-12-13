A React single-page app for managing a coffee store's products.

## Setup
    npm install
    npm run server   # terminal 1: mock API on port 3001
    npm run dev      # terminal 2: the app
    npm test

## Features
- Home page and product pages
- Search and origin filters
- Add, edit and delete products

## Component tree
    App
    └── ProductsProvider (useProducts)
        ├── nav
        └── Routes
            ├── Home
            ├── Shop → ProductCard
            ├── ProductDetail → ProductCard
            ├── AdminPortal → ProductForm
            └── EditProduct → ProductForm
## Login Demo Credential
username : admin
password : coffee123
- Added also logout