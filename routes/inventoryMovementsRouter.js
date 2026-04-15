const express = require("express");
const InventoryMovementsService = require("../services/inventoryMovementsService");

const router = express.Router();
const service = new InventoryMovementsService();

router.get("/", (req, res) => {
    const movements = service.getAll();
    res.json(movements);
});

router.get("/byProduct/:productId", (req, res) => {
    try {
        const { productId } = req.params;
        const movements = service.getByProduct(productId);
        res.json(movements);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.get("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const movement = service.getById(id);
        res.json(movement);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

router.post("/", (req, res) => {
    try {
        const body = req.body;
        const newMovement = service.create(body);
        res.status(201).json({
            message: "Movement creado",
            data: newMovement
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.patch("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const changes = req.body;
        const updatedMovement = service.update(id, changes);
        res.json({
            message: "Movement actualizado",
            data: updatedMovement
        });
    } catch (error) {
        if (error.message === "Movement no encontrado") {
            return res.status(404).json({ message: error.message });
        }
        res.status(400).json({ message: error.message });
    }
});

router.delete("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const deletedMovement = service.delete(id);
        res.json({
            message: "Movement eliminado",
            data: deletedMovement
        });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

module.exports = router;