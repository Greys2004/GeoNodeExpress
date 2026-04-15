const faker = require("faker");

class SuppliersService {
    constructor() {
        this.suppliers = [];
        this.nextId = 1;
        this.generate();
    }

    generate() {
        for (let i = 0; i < 10; i++) {
            this.suppliers.push({
                id: this.nextId++,
                supplierName: faker.company.companyName(),
                contactName: faker.name.findName(),
                phone: faker.phone.phoneNumber(),
                email: faker.internet.email(),
                address: faker.address.streetAddress(),
                active: faker.datatype.boolean(),
            });
        }
    }

    getAll() {
        return this.suppliers;
    }

    getById(id) {
        const supplier = this.suppliers.find((s) => s.id === Number(id));
        if (!supplier) {
            throw new Error("Supplier no encontrado");
        }
        return supplier;
    }

    create(data) {
        const { supplierName, contactName, phone, email, address, active } = data;

        if (!supplierName || !contactName || !phone || !email || !address) {
            throw new Error("Faltan datos del supplier");
        }

        const newSupplier = {
            id: this.nextId++,
            supplierName,
            contactName,
            phone,
            email,
            address,
            active,
        };

        this.suppliers.push(newSupplier);
        return newSupplier;
    }

    update(id, changes) {
        const supplier = this.suppliers.find((s) => s.id === Number(id));

        if (!supplier) {
            throw new Error("Supplier no encontrado");
        }

        const { supplierName, contactName, phone, email, address, active } = changes;

        if (supplierName) supplier.supplierName = supplierName;
        if (contactName) supplier.contactName = contactName;
        if (phone) supplier.phone = phone;
        if (email) supplier.email = email;
        if (address) supplier.address = address;
        if (active !== undefined) supplier.active = active;

        return supplier;
    }

    delete(id) {
        const supplierIndex = this.suppliers.findIndex((s) => s.id === Number(id));

        if (supplierIndex === -1) {
            throw new Error("Supplier no encontrado");
        }

        return this.suppliers.splice(supplierIndex, 1)[0];
    }
}

module.exports = SuppliersService;