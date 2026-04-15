const faker = require("faker");

class InventoryMovementsService {
    constructor() {
        this.products = [];
        this.movements = [];
        this.nextProductId = 1;
        this.nextMovementId = 1;

        this.generateProducts();
        this.generateMovements();
    }

    generateProducts() {
        for (let i = 0; i < 10; i++) {
            this.products.push({
                id: this.nextProductId++,
                productName: faker.commerce.productName(),
                stock: faker.random.number({ min: 0, max: 100 }),
            });
        }
    }

    generateMovements() {
        for (let i = 0; i < 20; i++) {
            const product = this.products[faker.random.number({ min: 0, max: this.products.length - 1 })];
            const movementType = faker.random.arrayElement(["IN", "OUT"]);
            const quantity = faker.random.number({ min: 1, max: 20 });

            if (movementType === "IN") product.stock += quantity;
            if (movementType === "OUT") product.stock = Math.max(0, product.stock - quantity);

            this.movements.push({
                id: this.nextMovementId++,
                productId: product.id,
                movementType,
                quantity,
                date: new Date().toISOString(),
                description: faker.lorem.sentence(),
            });
        }
    }

    findProduct(productId) {
        return this.products.find((p) => p.id === Number(productId));
    }

    getAll() {
        return this.movements;
    }

    getById(id) {
        const movement = this.movements.find((m) => m.id === Number(id));
        if (!movement) {
            throw new Error("Movement no encontrado");
        }
        return movement;
    }

    getByProduct(productId) {
        const product = this.findProduct(productId);

        if (!product) {
            throw new Error("productId no existe");
        }

        return this.movements.filter((m) => m.productId === Number(productId));
    }

    create(data) {
        const { productId, movementType, quantity, description } = data;

        if (productId == null || !movementType || quantity == null) {
            throw new Error("Faltan campos obligatorios: productId, movementType, quantity");
        }

        const product = this.findProduct(productId);
        if (!product) {
            throw new Error("productId no existe");
        }

        const newMovement = {
            id: this.nextMovementId++,
            productId: Number(productId),
            movementType,
            quantity: Number(quantity),
            date: new Date().toISOString(),
            description: description || "",
        };

        this.movements.push(newMovement);
        return newMovement;
    }

    update(id, changes) {
        const movement = this.movements.find((m) => m.id === Number(id));

        if (!movement) {
            throw new Error("Movement no encontrado");
        }

        const { description } = changes;

        if (description) movement.description = description;

        return movement;
    }

    delete(id) {
        const movementIndex = this.movements.findIndex((m) => m.id === Number(id));

        if (movementIndex === -1) {
            throw new Error("Movement no encontrado");
        }

        return this.movements.splice(movementIndex, 1)[0];
    }
}

module.exports = InventoryMovementsService;