const usersRouter = require("./usersRouter");
const categoriesRouter = require("./categoriesRouter");
const brandsRouter = require("./brandsRouter");
const productsRouter = require("./productsRouter");
const suppliersRouter = require("./suppliersRouter");
const inventoryMovementsRouter = require("./inventoryMovementsRouter");

function routerApi(app) {
    app.use("/users", usersRouter);
    app.use("/categories", categoriesRouter);
    app.use("/brands", brandsRouter);
    app.use("/products", productsRouter);
    app.use("/suppliers", suppliersRouter);
    app.use("/inventory-movements", inventoryMovementsRouter);
}

module.exports = routerApi;