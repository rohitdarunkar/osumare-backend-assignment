const express = require("express");
const { randomUUID } = require("crypto");

const app = express();
const PORT = 5000;

app.use(express.json());

let tasks = [];

app.get("/", (req, res) => {
    res.json({
        message: "Task Management API is running",
        endpoints: [
            "GET /tasks",
            "GET /tasks/:id",
            "POST /tasks",
            "PUT /tasks/:id",
            "DELETE /tasks/:id"
        ]
    });
});

app.get("/tasks", (req, res) => {
    let filteredTasks = [...tasks];

    const { page = 1, limit = 10, completed, search, sortBy = "createdAt", order = "desc" } = req.query;

    if (completed !== undefined) {
        if (completed !== "true" && completed !== "false") {
            return res.status(400).json({ message: "Invalid completed value" });
        }

        filteredTasks = filteredTasks.filter(
            task => task.completed === (completed === "true")
        );
    }

    if (search) {
        filteredTasks = filteredTasks.filter(task =>
            task.title.toLowerCase().includes(search.toLowerCase()) ||
            task.description.toLowerCase().includes(search.toLowerCase())
        );
    }

    if (!["title", "createdAt"].includes(sortBy)) {
        return res.status(400).json({ message: "Invalid sorting field" });
    }

    if (!["asc", "desc"].includes(order)) {
        return res.status(400).json({ message: "Invalid sorting order" });
    }

    filteredTasks.sort((a, b) => {
        let value;

        if (sortBy === "title") {
            value = a.title.localeCompare(b.title);
        } else {
            value = new Date(a.createdAt) - new Date(b.createdAt);
        }

        return order === "asc" ? value : -value;
    });

    const currentPage = Number(page);
    const pageLimit = Number(limit);

    if (
        !Number.isInteger(currentPage) ||
        !Number.isInteger(pageLimit) ||
        currentPage < 1 ||
        pageLimit < 1 ||
        pageLimit > 100
    ) {
        return res.status(400).json({ message: "Invalid pagination values" });
    }

    const totalTasks = filteredTasks.length;
    const start = (currentPage - 1) * pageLimit;

    res.status(200).json({
        success: true,
        totalTasks,
        currentPage,
        totalPages: Math.ceil(totalTasks / pageLimit),
        tasks: filteredTasks.slice(start, start + pageLimit)
    });
});

app.get("/tasks/:id", (req, res) => {
    const task = tasks.find(task => task.id === req.params.id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(task);
});

app.post("/tasks", (req, res) => {
    const { title, description } = req.body;

    if (
        typeof title !== "string" ||
        !title.trim() ||
        typeof description !== "string" ||
        !description.trim()
    ) {
        return res.status(400).json({
            message: "Title and description are required"
        });
    }

    const newTask = {
        id: randomUUID(),
        title: title.trim(),
        description: description.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    tasks.push(newTask);

    res.status(201).json({
        message: "Task created successfully",
        task: newTask
    });
});

app.put("/tasks/:id", (req, res) => {
    const task = tasks.find(task => task.id === req.params.id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    const { title, description, completed } = req.body;

    if (title === undefined && description === undefined && completed === undefined) {
        return res.status(400).json({ message: "Nothing to update" });
    }

    if (title !== undefined && (typeof title !== "string" || !title.trim())) {
        return res.status(400).json({ message: "Invalid title" });
    }

    if (description !== undefined && (typeof description !== "string" || !description.trim())) {
        return res.status(400).json({ message: "Invalid description" });
    }

    if (completed !== undefined && typeof completed !== "boolean") {
        return res.status(400).json({ message: "Completed must be true or false" });
    }

    if (title !== undefined) task.title = title.trim();
    if (description !== undefined) task.description = description.trim();
    if (completed !== undefined) task.completed = completed;

    task.updatedAt = new Date().toISOString();

    res.status(200).json({
        message: "Task updated successfully",
        task
    });
});

app.delete("/tasks/:id", (req, res) => {
    const index = tasks.findIndex(task => task.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "Task not found" });
    }

    const deletedTask = tasks.splice(index, 1)[0];

    res.status(200).json({
        message: "Task deleted successfully",
        task: deletedTask
    });
});

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ message: "Invalid JSON format" });
    }

    console.error(err);

    res.status(500).json({ message: "Something went wrong" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});