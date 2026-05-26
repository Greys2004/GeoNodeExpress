const express = require("express");
const ProductsService = require("../services/productsService");

const router = express.Router();
const service = new ProductsService();

/**
 * @swagger
 * /products:
 *   get:
 *     tags:
 *       - Products
 *     summary: Obtener todos los productos
 *     responses:
 *       200:
 *         description: Lista de productos
 */
router.get("/", (req, res) => {
    const products = service.getAll();
    res.json(products);
});

/**
 * @swagger
 * /products/byCategory/{categoryId}:
 *   get:
 *     tags:
 *       - Products
 *     summary: Obtener productos por categoría
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Productos encontrados
 *       400:
 *         description: categoryId no existe
 */
router.get("/byCategory/:categoryId", (req, res) => {
    try {
        const { categoryId } = req.params;
        const products = service.getByCategory(categoryId);
        res.json(products);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

/**
 * @swagger
 * /products/byBrand/{brandId}:
 *   get:
 *     tags:
 *       - Products
 *     summary: Obtener productos por marca
 *     parameters:
 *       - in: path
 *         name: brandId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Productos encontrados
 *       400:
 *         description: brandId no existe
 */
router.get("/byBrand/:brandId", (req, res) => {
    try {
        const { brandId } = req.params;
        const products = service.getByBrand(brandId);
        res.json(products);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     tags:
 *       - Products
 *     summary: Obtener un producto por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Producto encontrado
 *       404:
 *         description: Producto no encontrado
 */
router.get("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const product = service.getById(id);
        res.json(product);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

/**
 * @swagger
 * /products:
 *   post:
 *     tags:
 *       - Products
 *     summary: Crear un producto
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *               productName:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *               categoryId:
 *                 type: integer
 *               brandId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Producto creado
 */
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

/**
 * @swagger
 * /products/{id}:
 *   patch:
 *     tags:
 *       - Products
 *     summary: Actualizar un producto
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
 *               image:
 *                 type: string
 *               productName:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *               categoryId:
 *                 type: integer
 *               brandId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Producto actualizado
 *       404:
 *         description: Producto no encontrado
 */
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

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     tags:
 *       - Products
 *     summary: Eliminar un producto
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Producto eliminado
 *       404:
 *         description: Producto no encontrado
 */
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