import Service from "./service.js";
import MessagesRepository from '../Repositories/messages.repository.js'
class MessagesService extends Service {
    constructor(repository) {
        super(repository);
    }
   
}
export default new MessagesService(MessagesRepository);