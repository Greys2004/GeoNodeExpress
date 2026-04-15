const express = require("express");
const CategoriesService = require("../services/categoriesService");

const router = express.Router();
const service = new CategoriesService();

router.get("/", (req, res) => {
    const categories = service.getAll();
    res.json(categories);
});

router.get("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const category = service.getById(id);
        res.json(category);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

router.post("/", (req, res) => {
    try {
        const body = req.body;
        const newCategory = service.create(body);
        res.status(201).json({
            message: "Category creada",
            data: newCategory
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.patch("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const changes = req.body;
        const updatedCategory = service.update(id, changes);
        res.json({
            message: "Category actualizada",
            data: updatedCategory
        });
    } catch (error) {
        if (error.message === "Category no encontrada") {
            return res.status(404).json({ message: error.message });
        }
        res.status(400).json({ message: error.message });
    }
});

router.delete("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const deletedCategory = service.delete(id);
        res.json({
            message: "Category eliminada",
            data: deletedCategory
        });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

module.exports = router;