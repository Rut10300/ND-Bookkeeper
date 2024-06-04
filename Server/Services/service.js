
class Service {
    constructor(repository) {
        console.log("repository: " + repository);
        return this.repository = repository;
    }
    async create(data) {
        try {
            return this.repository.create(data);
        }
        catch (err) {
            console.log(err);
        }
    }
    async getAll() {
        try {
           return this.repository.getAll();
            
        }
        catch (err) {
            console.log(err);
        }
    }
    async getById(id) {
        try {
            return this.repository.getById(id);
        }
        catch (err) {
            return console.log(err);
        }
    }
  
    async update(data) {
        try {
            return this.repository.update(data);
        }
        catch (err) {
            console.log(err);
        }
    }
    async delete(id) {
        try {
            return this.repository.delete(id);
        }
        catch (err) {
            console.log(err);
        }
    }
}
export default Service;