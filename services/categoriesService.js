const faker = require("faker");

class CategoriesService {
    constructor() {
        this.categories = [];
        this.nextId = 1;
        this.generate();
    }

    generate() {
        for (let i = 0; i < 10; i++) {
            this.categories.push({
                id: this.nextId++,
                categoryName: faker.commerce.department(),
                description: faker.lorem.sentence(),
                active: faker.datatype.boolean(),
            });
        }
    }

    getAll() {
        return this.categories;
    }

    getById(id) {
        const category = this.categories.find((c) => c.id === Number(id));
        if (!category) {
            throw new Error("Category no encontrada");
        }
        return category;
    }

    create(data) {
        const { categoryName, description, active } = data;

        if (!categoryName) {
            throw new Error("Falta categoryName");
        }

        const newCategory = {
            id: this.nextId++,
            categoryName,
            description,
            active,
        };

        this.categories.push(newCategory);
        return newCategory;
    }

    update(id, changes) {
        const category = this.categories.find((c) => c.id === Number(id));

        if (!category) {
            throw new Error("Category no encontrada");
        }

        const { categoryName, description, active } = changes;

        if (categoryName) category.categoryName = categoryName;
        if (description) category.description = description;
        if (active !== undefined) category.active = active;

        return category;
    }

    delete(id) {
        const categoryIndex = this.categories.findIndex((c) => c.id === Number(id));

        if (categoryIndex === -1) {
            throw new Error("Category no encontrada");
        }

        return this.categories.splice(categoryIndex, 1)[0];
    }
}

module.exports = CategoriesService;