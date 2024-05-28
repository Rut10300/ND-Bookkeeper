import Service from "./service.js";
import WardsRepository from '../Repositories/wards.repository.js'
class WardsService extends Service {
    constructor(repository) {
        super(repository);
    }
   
}
export default new WardsService(WardsRepository);