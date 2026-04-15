const faker = require("faker");

class ProductsService {
    constructor() {
        this.categories = [];
        this.brands = [];
        this.products = [];
        this.nextCategoryId = 1;
        this.nextBrandId = 1;
        this.nextProductId = 1;

        this.generateCategories();
        this.generateBrands();
        this.generateProducts();
    }

    generateCategories() {
        for (let i = 0; i < 10; i++) {
            this.categories.push({
                id: this.nextCategoryId++,
                categoryName: faker.commerce.department(),
            });
        }
    }

    generateBrands() {
        for (let i = 0; i < 10; i++) {
            this.brands.push({
                id: this.nextBrandId++,
                brandName: faker.company.companyName(),
            });
        }
    }

    generateProducts() {
        for (let i = 0; i < 30; i++) {
            const categoryId = this.categories[faker.random.number({ min: 0, max: this.categories.length - 1 })].id;
            const brandId = this.brands[faker.random.number({ min: 0, max: this.brands.length - 1 })].id;

            this.products.push({
                id: this.nextProductId++,
                image: faker.image.imageUrl(),
                productName: faker.commerce.productName(),
                description: faker.commerce.productDescription(),
                price: Number(faker.commerce.price()),
                stock: faker.random.number({ min: 0, max: 200 }),
                categoryId,
                brandId,
            });
        }
    }

    categoryExists(id) {
        return this.categories.some((c) => c.id === Number(id));
    }

    brandExists(id) {
        return this.brands.some((b) => b.id === Number(id));
    }

    getAll() {
        return this.products;
    }

    getById(id) {
        const product = this.products.find((p) => p.id === Number(id));
        if (!product) {
            throw new Error("Product no encontrado");
        }
        return product;
    }

    getByCategory(categoryId) {
        if (!this.categoryExists(categoryId)) {
            throw new Error("categoryId no existe");
        }

        return this.products.filter((p) => p.categoryId === Number(categoryId));
    }

    getByBrand(brandId) {
        if (!this.brandExists(brandId)) {
            throw new Error("brandId no existe");
        }

        return this.products.filter((p) => p.brandId === Number(brandId));
    }

    create(data) {
        const { image, productName, description, price, stock, categoryId, brandId } = data;

        if (!productName || price == null || stock == null || categoryId == null || brandId == null) {
            throw new Error("Faltan campos obligatorios: productName, price, stock, categoryId, brandId");
        }

        if (!this.categoryExists(categoryId)) {
            throw new Error("categoryId no existe");
        }

        if (!this.brandExists(brandId)) {
            throw new Error("brandId no existe");
        }

        const newProduct = {
            id: this.nextProductId++,
            image: image || faker.image.imageUrl(),
            productName,
            description: description || "",
            price: Number(price),
            stock: Number(stock),
            categoryId: Number(categoryId),
            brandId: Number(brandId),
        };

        this.products.push(newProduct);
        return newProduct;
    }

    update(id, changes) {
        const product = this.products.find((p) => p.id === Number(id));

        if (!product) {
            throw new Error("Product no encontrado");
        }

        const { image, productName, description, price, stock, categoryId, brandId } = changes;

        if (categoryId != null && !this.categoryExists(categoryId)) {
            throw new Error("categoryId no existe");
        }

        if (brandId != null && !this.brandExists(brandId)) {
            throw new Error("brandId no existe");
        }

        if (image) product.image = image;
        if (productName) product.productName = productName;
        if (description) product.description = description;
        if (price != null) product.price = Number(price);
        if (stock != null) product.stock = Number(stock);
        if (categoryId != null) product.categoryId = Number(categoryId);
        if (brandId != null) product.brandId = Number(brandId);

        return product;
    }

    delete(id) {
        const productIndex = this.products.findIndex((p) => p.id === Number(id));

        if (productIndex === -1) {
            throw new Error("Product no encontrado");
        }

        return this.products.splice(productIndex, 1)[0];
    }
}

module.exports = ProductsService;