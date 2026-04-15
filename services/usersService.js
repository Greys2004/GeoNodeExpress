const faker = require("faker");

class UsersService {
    constructor() {
        this.users = [];
        this.nextId = 1;
        this.generate();
    }

    generate() {
        for (let i = 0; i < 20; i++) {
            this.users.push({
                id: this.nextId++,
                name: faker.name.findName(),
                username: faker.internet.userName(),
                password: faker.internet.password(),
            });
        }
    }

    getAll() {
        return this.users;
    }

    getById(id) {
        const user = this.users.find((u) => u.id === Number(id));
        if (!user) {
            throw new Error("User no encontrado");
        }
        return user;
    }

    create(data) {
        const { name, username, password } = data;

        if (!name || !username || !password) {
            throw new Error("Faltan datos del user");
        }

        const newUser = {
            id: this.nextId++,
            name,
            username,
            password,
        };

        this.users.push(newUser);
        return newUser;
    }

    update(id, changes) {
        const user = this.users.find((u) => u.id === Number(id));

        if (!user) {
            throw new Error("User no encontrado");
        }

        const { name, username, password } = changes;

        if (name) user.name = name;
        if (username) user.username = username;
        if (password) user.password = password;

        return user;
    }

    delete(id) {
        const userIndex = this.users.findIndex((u) => u.id === Number(id));

        if (userIndex === -1) {
            throw new Error("User no encontrado");
        }

        return this.users.splice(userIndex, 1)[0];
    }
}

module.exports = UsersService;