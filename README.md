# Task Management Application (MERN)

A full-stack task manager with account creation, login, task CRUD, filters, responsive UI, and instant updates between browser windows.

## 1. Install first

Install these on your computer:

- [Node.js LTS](https://nodejs.org/) (includes npm)
- MongoDB: either [MongoDB Community Server](https://www.mongodb.com/try/download/community) locally, or a free [MongoDB Atlas](https://www.mongodb.com/atlas/database) cluster.
- VS Code (optional but recommended)

## 2. Open the folder in VS Code

Open this `task-manager-mern` folder, then open the VS Code terminal.

## 3. Install project packages

Run these commands in two terminals:

```powershell
# terminal 1
cd server
npm install

# terminal 2 (from the project root)
cd client
npm install
```

## 4. Configure environment variables

Copy `server/.env.example` to a new file called `server/.env`.

- For local MongoDB, keep `MONGODB_URI=mongodb://127.0.0.1:27017/task_manager` and make sure MongoDB is running.
- For Atlas, replace it with the connection string from Atlas and replace `<password>`.
- Change `JWT_SECRET` to a long private random phrase.

## 5. Run the app

```powershell
# terminal 1, inside server
npm run dev

# terminal 2, inside client
npm run dev
```

Open the address Vite prints (normally `http://localhost:5173`). Create an account and start adding tasks.

## What each part does

- `server/` is the backend API. It owns users, passwords, JWT authentication, and MongoDB data.
- `client/` is the React website.
- Socket.IO sends updates so a task changed in one open browser tab appears in another.

## Test checklist

1. Register a new account.
2. Create, edit, complete, and delete tasks.
3. Try the search and status filter.
4. Log out and log back in.
5. Open the app in a second browser tab with the same account; changes should update immediately.

## Important for deployment

Do not commit `server/.env`. In production set `CLIENT_URL` to your deployed frontend URL and set the same values as environment variables on your backend host.
