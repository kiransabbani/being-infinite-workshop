
const express = require("express");
const app = express();

const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static("frontend"));

// Users array
const users = [
    {
        id: 1,
        name: "John",
        image: "john.png",
        gender: "male"
    },
    {
        id: 2,
        name: "Jane",
        image: "jane.png",
        gender: "female"
    }
];

// Function to find user index
function findIndex(id) {
    for (let i = 0; i < users.length; i++) {
        if (users[i].id === id) {
            return i;
        }
    }
    return -1;
}

// Generate new ID
let newId = 3;


// 1. GET ALL USERS
app.get("/api/users", function (req, res) {

    if (users.length === 0) {
        return res.status(200).json({
            message: "0 users found"
        });
    }

    return res.status(200).json(users);
});


// 2. GET USER BY ID
app.get("/api/users/:id", function (req, res) {

    const id = Number(req.params.id);
    const index = findIndex(id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    return res.status(200).json(users[index]);
});


// 3. GET RANDOM USER
app.get("/api/users/randomuser", function (req, res) {

    if (users.length === 0) {
        return res.status(404).json({
            message: "No users available"
        });
    }

    const randomIndex = Math.floor(Math.random() * users.length);

    return res.status(200).json(users[randomIndex]);
});


// 4. POST - ADD NEW USER
app.post("/api/users", function (req, res) {

    if (!req.body.name) {
        return res.status(400).json({
            message: "Name is required"
        });
    }

    const newUser = {
        id: newId++,
        name: req.body.name,
        image: req.body.image || "",
        gender: req.body.gender || ""
    };

    users.push(newUser);

    return res.status(201).json({
        message: "User added successfully",
        user: newUser
    });
});


// 5. PATCH - UPDATE USER
app.patch("/api/users/:id", function (req, res) {

    const id = Number(req.params.id);
    const index = findIndex(id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    if (req.body.name !== undefined) {
        users[index].name = req.body.name;
    }

    if (req.body.gender !== undefined) {
        users[index].gender = req.body.gender;
    }

    if (req.body.image !== undefined) {
        users[index].image = req.body.image;
    }

    return res.status(200).json({
        message: "User updated successfully",
        updatedUser: users[index]
    });
});


// 6. DELETE - DELETE USER
app.delete("/api/users/:id", function (req, res) {

    const id = Number(req.params.id);
    const index = findIndex(id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    // Store user before deleting
    const deletedUser = users[index];

    users.splice(index, 1);

    return res.status(200).json({
        message: "User deleted successfully",
        deletedUser: deletedUser
    });
});


// Server
console.log("I am in server.js file");

app.listen(port, function () {
    console.log("Server is running on port: http://localhost:" + port);
});
