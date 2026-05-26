const path = require("path");
const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const swaggerDefinition = {
    openapi: "3.0.0",
    info: {
        title: "Practica 1 API",
        version: "1.0.0",
        description: "Documentación de la API de Practica 1 con Swagger",
    },
    tags: [
        { name: "Users", description: "Operaciones relacionadas con usuarios" },
        { name: "Categories", description: "Operaciones relacionadas con categorías" },
        { name: "Brands", description: "Operaciones relacionadas con marcas" },
        { name: "Products", description: "Operaciones relacionadas con productos" },
        { name: "Suppliers", description: "Operaciones relacionadas con proveedores" },
        { name: "Inventory Movements", description: "Operaciones relacionadas con movimientos de inventario" },
    ],
    servers: [
        {
            url: "http://localhost:3000",
            description: "Servidor local",
        },
    ],
};

const options = {
    definition: swaggerDefinition,
    apis: [path.join(__dirname, "routes", "*.js")],
};

const swaggerSpec = swaggerJSDoc(options);

function setupSwagger(app) {
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

module.exports = setupSwagger;