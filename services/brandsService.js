const faker = require("faker");

class BrandsService {
    constructor() {
        this.brands = [];
        this.nextId = 1;
        this.generate();
    }

    generate() {
        for (let i = 0; i < 10; i++) {
            this.brands.push({
                id: this.nextId++,
                brandName: faker.company.companyName(),
                description: faker.lorem.sentence(),
                active: faker.datatype.boolean(),
            });
        }
    }

    getAll() {
        return this.brands;
    }

    getById(id) {
        const brand = this.brands.find((b) => b.id === Number(id));
        if (!brand) {
            throw new Error("Brand no encontrada");
        }
        return brand;
    }

    create(data) {
        const { brandName, description, active } = data;

        if (!brandName) {
            throw new Error("Falta brandName");
        }

        const newBrand = {
            id: this.nextId++,
            brandName,
            description,
            active,
        };

        this.brands.push(newBrand);
        return newBrand;
    }

    update(id, changes) {
        const brand = this.brands.find((b) => b.id === Number(id));

        if (!brand) {
            throw new Error("Brand no encontrada");
        }

        const { brandName, description, active } = changes;

        if (brandName) brand.brandName = brandName;
        if (description) brand.description = description;
        if (active !== undefined) brand.active = active;

        return brand;
    }

    delete(id) {
        const brandIndex = this.brands.findIndex((b) => b.id === Number(id));

        if (brandIndex === -1) {
            throw new Error("Brand no encontrada");
        }

        return this.brands.splice(brandIndex, 1)[0];
    }
}

module.exports = BrandsService;