const express = require("express");
const SuppliersService = require("../services/suppliersService");

const router = express.Router();
const service = new SuppliersService();

router.get("/", (req, res) => {
    const suppliers = service.getAll();
    res.json(suppliers);
});

router.get("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const supplier = service.getById(id);
        res.json(supplier);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

router.post("/", (req, res) => {
    try {
        const body = req.body;
        const newSupplier = service.create(body);
        res.status(201).json({
            message: "Supplier creado",
            data: newSupplier
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.patch("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const changes = req.body;
        const updatedSupplier = service.update(id, changes);
        res.json({
            message: "Supplier actualizado",
            data: updatedSupplier
        });
    } catch (error) {
        if (error.message === "Supplier no encontrado") {
            return res.status(404).json({ message: error.message });
        }
        res.status(400).json({ message: error.message });
    }
});

router.delete("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const deletedSupplier = service.delete(id);
        res.json({
            message: "Supplier eliminado",
            data: deletedSupplier
        });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

module.exports = router;