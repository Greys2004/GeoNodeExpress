const express = require("express");
const CategoriesService = require("../services/categoriesService");

const router = express.Router();
const service = new CategoriesService();

/**
 * @swagger
 * /categories:
 *   get:
 *     tags:
 *       - Categories
 *     summary: Obtener todas las categorías
 *     responses:
 *       200:
 *         description: Lista de categorías
 */
router.get("/", (req, res) => {
    const categories = service.getAll();
    res.json(categories);
});

/**
 * @swagger
 * /categories/{id}:
 *   get:
 *     tags:
 *       - Categories
 *     summary: Obtener una categoría por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Categoría encontrada
 *       404:
 *         description: Categoría no encontrada
 */
router.get("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const category = service.getById(id);
        res.json(category);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

/**
 * @swagger
 * /categories:
 *   post:
 *     tags:
 *       - Categories
 *     summary: Crear una categoría
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               categoryName:
 *                 type: string
 *               description:
 *                 type: string
 *               active:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Categoría creada
 */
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

/**
 * @swagger
 * /categories/{id}:
 *   patch:
 *     tags:
 *       - Categories
 *     summary: Actualizar una categoría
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
 *               categoryName:
 *                 type: string
 *               description:
 *                 type: string
 *               active:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Categoría actualizada
 *       404:
 *         description: Categoría no encontrada
 */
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

/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     tags:
 *       - Categories
 *     summary: Eliminar una categoría
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Categoría eliminada
 *       404:
 *         description: Categoría no encontrada
 */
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