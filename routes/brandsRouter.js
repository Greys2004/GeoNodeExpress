const express = require("express");
const BrandsService = require("../services/brandsService");

const router = express.Router();
const service = new BrandsService();

router.get("/", (req, res) => {
    const brands = service.getAll();
    res.json(brands);
});

router.get("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const brand = service.getById(id);
        res.json(brand);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

router.post("/", (req, res) => {
    try {
        const body = req.body;
        const newBrand = service.create(body);
        res.status(201).json({
            message: "Brand creada",
            data: newBrand
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.patch("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const changes = req.body;
        const updatedBrand = service.update(id, changes);
        res.json({
            message: "Brand actualizada",
            data: updatedBrand
        });
    } catch (error) {
        if (error.message === "Brand no encontrada") {
            return res.status(404).json({ message: error.message });
        }
        res.status(400).json({ message: error.message });
    }
});

router.delete("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const deletedBrand = service.delete(id);
        res.json({
            message: "Brand eliminada",
            data: deletedBrand
        });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

module.exports = router;