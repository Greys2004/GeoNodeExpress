const express = require("express");
const BrandsService = require("../services/brandsService");

const router = express.Router();
const service = new BrandsService();

/**
 * @swagger
 * /brands:
 *   get:
 *     tags:
 *       - Brands
 *     summary: Obtener todas las marcas
 *     responses:
 *       200:
 *         description: Lista de marcas
 */
router.get("/", (req, res) => {
    const brands = service.getAll();
    res.json(brands);
});

/**
 * @swagger
 * /brands/{id}:
 *   get:
 *     tags:
 *       - Brands
 *     summary: Obtener una marca por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Marca encontrada
 *       404:
 *         description: Marca no encontrada
 */
router.get("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const brand = service.getById(id);
        res.json(brand);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

/**
 * @swagger
 * /brands:
 *   post:
 *     tags:
 *       - Brands
 *     summary: Crear una marca
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               brandName:
 *                 type: string
 *               description:
 *                 type: string
 *               active:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Marca creada
 */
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

/**
 * @swagger
 * /brands/{id}:
 *   patch:
 *     tags:
 *       - Brands
 *     summary: Actualizar una marca
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               brandName:
 *                 type: string
 *               description:
 *                 type: string
 *               active:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Marca actualizada
 *       404:
 *         description: Marca no encontrada
 */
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

/**
 * @swagger
 * /brands/{id}:
 *   delete:
 *     tags:
 *       - Brands
 *     summary: Eliminar una marca
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Marca eliminada
 *       404:
 *         description: Marca no encontrada
 */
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