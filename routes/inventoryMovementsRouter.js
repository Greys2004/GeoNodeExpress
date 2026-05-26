const express = require("express");
const InventoryMovementsService = require("../services/inventoryMovementsService");

const router = express.Router();
const service = new InventoryMovementsService();

/**
 * @swagger
 * /inventory-movements:
 *   get:
 *     tags:
 *       - Inventory Movements
 *     summary: Obtener todos los movimientos de inventario
 *     responses:
 *       200:
 *         description: Lista de movimientos
 */
router.get("/", (req, res) => {
    const movements = service.getAll();
    res.json(movements);
});

/**
 * @swagger
 * /inventory-movements/byProduct/{productId}:
 *   get:
 *     tags:
 *       - Inventory Movements
 *     summary: Obtener movimientos por producto
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Movimientos encontrados
 *       400:
 *         description: productId no existe
 */
router.get("/byProduct/:productId", (req, res) => {
    try {
        const { productId } = req.params;
        const movements = service.getByProduct(productId);
        res.json(movements);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

/**
 * @swagger
 * /inventory-movements/{id}:
 *   get:
 *     tags:
 *       - Inventory Movements
 *     summary: Obtener un movimiento por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Movimiento encontrado
 *       404:
 *         description: Movimiento no encontrado
 */
router.get("/:id", (req, res) => {
    try {
        const { id } = req.params;
        const movement = service.getById(id);
        res.json(movement);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

/**
 * @swagger
 * /inventory-movements:
 *   post:
 *     tags:
 *       - Inventory Movements
 *     summary: Crear un movimiento de inventario
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: integer
 *               movementType:
 *                 type: string
 *                 example: IN
 *               quantity:
 *                 type: integer
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Movimiento creado
 */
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

/**
 * @swagger
 * /inventory-movements/{id}:
 *   patch:
 *     tags:
 *       - Inventory Movements
 *     summary: Actualizar un movimiento de inventario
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
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Movimiento actualizado
 *       404:
 *         description: Movimiento no encontrado
 */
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

/**
 * @swagger
 * /inventory-movements/{id}:
 *   delete:
 *     tags:
 *       - Inventory Movements
 *     summary: Eliminar un movimiento de inventario
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Movimiento eliminado
 *       404:
 *         description: Movimiento no encontrado
 */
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