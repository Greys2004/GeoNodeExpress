const express = require("express");
const UsersService = require("../services/usersService");

// Esto crea un mini servidor de rutas.
const router = express.Router();
const service = new UsersService();

router.get("/", (req, res) => {
    const users = service.getAll();
    res.json(users);
});

router.get("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const user = service.getById(id);
        res.json(user);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

router.post("/", (req, res) => {
    try {
        const body = req.body;
        const newUser = service.create(body);
        res.status(201).json({
            message: "User creado",
            data: newUser
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.patch("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const changes = req.body;
        const updatedUser = service.update(id, changes);
        res.json({
            message: "User actualizado",
            data: updatedUser
        });
    } catch (error) {
        if (error.message === "User no encontrado") {
            return res.status(404).json({ message: error.message });
        }
        res.status(400).json({ message: error.message });
    }
});

router.delete("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const deletedUser = service.delete(id);
        res.json({
            message: "User eliminado",
            data: deletedUser
        });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

module.exports = router;