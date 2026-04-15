const express = require("express");
const ProductsService = require("../services/productsService");

const router = express.Router();
const service = new ProductsService();

router.get("/", (req, res) => {
    const products = service.getAll();
    res.json(products);
});

router.get("/byCategory/:categoryId", (req, res) => {
    try {
        const { categoryId } = req.params;
        const products = service.getByCategory(categoryId);
        res.json(products);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.get("/byBrand/:brandId", (req, res) => {
    try {
        const { brandId } = req.params;
        const products = service.getByBrand(brandId);
        res.json(products);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.get("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const product = service.getById(id);
        res.json(product);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

router.post("/", (req, res) => {
    try {
        const body = req.body;
        const newProduct = service.create(body);
        res.status(201).json({
            message: "Product creado",
            data: newProduct
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.patch("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const changes = req.body;
        const updatedProduct = service.update(id, changes);
        res.json({
            message: "Product actualizado",
            data: updatedProduct
        });
    } catch (error) {
        if (error.message === "Product no encontrado") {
            return res.status(404).json({ message: error.message });
        }
        res.status(400).json({ message: error.message });
    }
});

router.delete("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const deletedProduct = service.delete(id);
        res.json({
            message: "Product eliminado",
            data: deletedProduct
        });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

module.exports = router;