# Task Management REST API

A RESTful Task Management API developed using Node.js and Express.js as part of the Osumare Backend Development Assignment.

The API allows users to create, retrieve, update, and delete tasks. It also includes additional functionality such as pagination, sorting, filtering, and search.

## Tech Stack

- Node.js
- Express.js
- JavaScript
- Git & GitHub
- Thunder Client (API Testing)

## Features

- Create new tasks
- Retrieve all tasks
- Retrieve individual tasks using their ID
- Update existing tasks
- Delete tasks
- Automatic unique ID generation using UUID
- Input validation
- Error handling
- Pagination
- Sorting by title and creation date
- Filter tasks by completion status
- Search tasks by title or description

## Project Structure

```text
osumare-backend-assignment/
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/rohitdarunkar/osumare-backend-assignment.git
```

**2. Navigate to the project directory**

```bash
cd osumare-backend-assignment
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

The server will start at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Retrieve all tasks |
| GET | `/tasks/:id` | Retrieve a task by ID |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update an existing task |
| DELETE | `/tasks/:id` | Delete a task |

## API Usage
