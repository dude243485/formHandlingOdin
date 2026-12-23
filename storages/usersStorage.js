
class UsersStorage {
    constructor() {
        this.storage = {}
        this.id = 0
    }

    addUser({ firstName, lastName, email, age, bio }) {
        const id = this.id;
        this.storage[id] = { id, firstName, lastName, email, age, bio }
        this.id++;
    }

    getUsers() {
        return Object.values(this.storage);
    }

    getUser(id) {
        return this.storage[id];
    }

    updateUser(id, { firstName, lastName, email, age, bio }) {
        this.storage[id] = { id: Number(id), firstName, lastName, email, age, bio }
    }

    deleteUser(id) {
        delete this.storage[id];
    }

    searchUsers({ name = "", email = "" }) {
        const n = name.toLowerCase();
        const e = email.toLowerCase();

        return this.getUsers().filter((user) =>
            `${user.firstName} ${user.lastName}`.toLowerCase().includes(n)
            && user.email.toLowerCase().includes(e)
        );
    }
}

export default new UsersStorage();