# E-commerce Website

A full-stack e-commerce application built with React (frontend) and Node.js/Express (backend).

## Project Structure

```
├── client/          # React frontend application
└── server/          # Node.js/Express backend API
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas)

## Installation

All dependencies have been installed. If you need to reinstall:

### Client Dependencies

```bash
cd client
npm install
```

### Server Dependencies

```bash
cd server
npm install
```

## Configuration

### Server Environment Variables

Create a `.env` file in the `server` directory with the following variables:

```
MODNO_DB=your_mongodb_connection_string_here
JWT=your_jwt_secret_key_here
```

**MongoDB Connection String:**

- Local MongoDB: `mongodb://localhost:27017/ecommerce`
- MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/dbname`

**JWT Secret:**

- Use a strong, random string for production
- Example: `your_super_secret_jwt_key_12345`

See `server/SETUP.md` for more details.

## Running the Application

### Start the Server

```bash
cd server
npm start
```

The server will run on `http://localhost:8080`

### Start the Client

Open a new terminal window:

```bash
cd client
npm start
```

The client will run on `http://localhost:3000`

## Features

- User authentication (Sign up/Sign in)
- Product listing and details
- Shopping cart
- Favorites/Wishlist
- Order management
- Responsive design with Material-UI

## Technologies Used

### Frontend

- React
- Redux Toolkit
- Material-UI
- React Router
- Axios
- Styled Components

### Backend

- Node.js
- Express
- MongoDB (Mongoose)
- JWT Authentication
- bcrypt for password hashing

## API Endpoints

- `/api/user/signup` - User registration
- `/api/user/signin` - User login
- `/api/user/cart` - Cart operations
- `/api/user/favorite` - Favorites operations
- `/api/user/order` - Order operations
- `/api/products` - Product operations

## Notes

- Make sure MongoDB is running before starting the server
- The server uses port 8080 and the client uses port 3000
- All API requests from the client are configured to `http://localhost:8080/api/`
