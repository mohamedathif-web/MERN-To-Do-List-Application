# Full Stack To-Do List Applications

A full-stack task management application built with React (frontend) and Node.js + Express + MongoDB (backend). It supports creating, editing, and deleting tasks with real-time duplicate detection and inline editing.

---

## Features

- Add new tasks via input field or pressing Enter
- Duplicate task name detection (on both create and edit)
- Inline editing of task names with confirm/cancel support
- Delete tasks
- Data persisted in MongoDB
- Keyboard shortcut: press **Enter** to submit or confirm edits

---

## Demo

### Screenshot

![App Screenshot](demo/demo-image.png)

### Video Walkthrough

https://github.com/user-attachments/assets/demo-video.mp4

> **Note:** If the video doesn't play inline on GitHub, download [`demo/demo-video.mp4`](demo/demo-video.mp4) to view it locally.

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React, Axios                      |
| Backend   | Node.js, Express                  |
| Database  | MongoDB (via Mongoose)            |
| Styling   | Plain CSS                         |

---

## Project Structure

```
project/
├── client\react/                # React frontend (Vite)
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── index.css            # Component styles
│   │   │   ├── List.jsx             # Main input + task container
│   │   │   └── TaskList.jsx         # Individual task rendering & actions
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── vite.config.js
│
├── demo/                        # Demo assets
│   ├── demo-image.png               # App screenshot
│   └── demo-video.mp4               # Video walkthrough
│
├── server/                      # Express backend
│   ├── model/
│   │   └── taskModel.js             # Mongoose schema
│   ├── node_modules/
│   ├── index.js                     # Express server & routes
│   ├── package-lock.json
│   └── package.json
│
└── README.md
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/) running locally on port `27017`
- npm

---

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd project
```

### 2. Start MongoDB

Make sure MongoDB is running locally:

```bash
mongod
```

### 3. Set up and run the backend

```bash
cd server
npm install
node index.js
```

The server will start on **http://localhost:3000**.

### 4. Set up and run the frontend

```bash
cd "client\react"
npm install
npm run dev
```

The React app will start on **http://localhost:5173** (Vite default).

---

## API Endpoints

| Method | Endpoint              | Description                          |
|--------|-----------------------|--------------------------------------|
| GET    | `/task`               | Fetch all tasks                      |
| POST   | `/task`               | Create a new task                    |
| PUT    | `/task/:id`           | Update `editedName` while typing     |
| PUT    | `/update/:id`         | Set task to editable mode            |
| PUT    | `/edit`               | Confirm and save an edited task name |
| PUT    | `/cancel`             | Cancel edit and restore original name|
| DELETE | `/task/:id`           | Delete a task                        |

---

## How It Works

1. **Adding a task** — Type in the input and click Submit or press Enter. The app checks for duplicates before saving.
2. **Editing a task** — Click the Edit button to enter inline edit mode. Modify the name and press the Tick button or Enter to save. Duplicate names are rejected.
3. **Cancelling an edit** — Click Cancel to revert to the original task name.
4. **Deleting a task** — Click Delete to permanently remove a task.

---

## Known Limitations / Potential Improvements

- **No authentication** — all tasks are global and visible to any user
- **No task completion/done state** — `isCompleted` is stored in the DB but not exposed in the UI
- Task IDs use `Date.now()` which could collide under rapid concurrent creation; consider using UUIDs
- The `/task` PUT endpoint (query-param version) at the bottom of `index.js` is unused and can be removed
- Error handling in the frontend relies on `console.log`; consider adding user-facing error messages

---

## License

This project is open source. Feel free to use and modify it for personal or educational purposes.