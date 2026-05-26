const express = require("express");
const SuppliersService = require("../services/suppliersService");

const router = express.Router();
const service = new SuppliersService();

/**
 * @swagger
 * /suppliers:
 *   get:
 *     tags:
 *       - Suppliers
 *     summary: Obtener todos los proveedores
 *     responses:
 *       200:
 *         description: Lista de proveedores
 */
router.get("/", (req, res) => {
    const suppliers = service.getAll();
    res.json(suppliers);
});

/**
 * @swagger
 * /suppliers/{id}:
 *   get:
 *     tags:
 *       - Suppliers
 *     summary: Obtener un proveedor por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Proveedor encontrado
 *       404:
 *         description: Proveedor no encontrado
 */
router.get("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const supplier = service.getById(id);
        res.json(supplier);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

/**
 * @swagger
 * /suppliers:
 *   post:
 *     tags:
 *       - Suppliers
 *     summary: Crear un proveedor
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               supplierName:
 *                 type: string
 *               contactName:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *               address:
 *                 type: string
 *               active:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Proveedor creado
 */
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

/**
 * @swagger
 * /suppliers/{id}:
 *   patch:
 *     tags:
 *       - Suppliers
 *     summary: Actualizar un proveedor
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
 *               supplierName:
 *                 type: string
 *               contactName:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *               address:
 *                 type: string
 *               active:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Proveedor actualizado
 *       404:
 *         description: Proveedor no encontrado
 */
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

/**
 * @swagger
 * /suppliers/{id}:
 *   delete:
 *     tags:
 *       - Suppliers
 *     summary: Eliminar un proveedor
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Proveedor eliminado
 *       404:
 *         description: Proveedor no encontrado
 */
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