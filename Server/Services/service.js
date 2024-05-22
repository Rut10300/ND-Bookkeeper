
class service {
    constructor(repository) {
        this.repository = repository;
    }
    async create(data) {
        try {
            this.repository.create(data);
        }
        catch (err) {
            console.log(err);
        }
    }
    async getAll() {
        try {
            this.repository.getAll();
        }
        catch (err) {
            console.log(err);
        }
    }
    async getById(id) {
        try {
            this.repository.getById(id);
        }
        catch (err) {
            console.log(err);
        }
    }
    async getByEmail(email) {
        try {
            this.repository.getByEmail(email);
        }
        catch (err) {
            console.log(err);
        }
    }
    async update(data) {
        try {
            this.repository.update(data);
        }
        catch (err) {
            console.log(err);
        }
    }
    async delete(id) {
        try {
            this.repository.delete(id);
        }
        catch (err) {
            console.log(err);
        }
    }
}
export default service;