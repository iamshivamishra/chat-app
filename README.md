# Real-Time Chat App

A simple real-time chat application built using Next.js, Node.js, Express, Socket.io, and MongoDB. Users can join the chat with a username and send messages that are delivered instantly to everyone connected.

## Features

* Real-time messaging with Socket.io
* User login using JWT
* Chat history stored in MongoDB
* Responsive UI built with Tailwind CSS
* Messages include sender name and timestamp

## Tech Stack

**Frontend**

* Next.js
* Tailwind CSS

**Backend**

* Node.js
* Express.js
* Socket.io

**Database**

* MongoDB
* Mongoose

## Project Structure

```text
chat-app/
│
├── backend/
│   ├── src/
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── context/
│   ├── .env.local
│   └── package.json
│
└── README.md
```

## Installation

### Clone the project

```bash
git clone <repository-url>
cd chat-app
```

### Backend

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/chatapp
JWT_SECRET=your_secret_key
```

Start the server:

```bash
npm run dev
```

### Frontend

```bash
cd frontend
npm install
```

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open:

* Frontend: `http://localhost:3000`
* Backend: `http://localhost:5000`

## How to Test

1. Open the app in two browser windows.
2. Login with different usernames.
3. Send messages from one window.
4. Messages should appear instantly in the other window.
5. Refresh the page to verify that previous messages are loaded from MongoDB.

## API

| Method | Endpoint          | Description      |
| ------ | ----------------- | ---------------- |
| POST   | `/api/auth/login` | Login user       |
| GET    | `/api/messages`   | Get all messages |

## Future Improvements

* Typing indicator
* Online users
* Private chat
* File sharing
* Read receipts
