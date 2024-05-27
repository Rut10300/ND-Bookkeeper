import service from "./service.js";
import wardsRepository from '../repositories/wards.repository.js'
class wardsService extends service {
    constructor(repository) {
        super(repository);
    }
   
}
export default new wardsService(wardsRepository);