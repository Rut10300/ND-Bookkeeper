import Controller from "./controller.js";
import MessagesService from '../Services/messages.services.js';
class MessagesController extends Controller {
    constructor(service) {
        super(service);
    }
    async create(req, res, next) {
        console.log('controlle created');
        const newData = req.body;
        console.log(newData);
        try {
            const result = await MessagesService.create(newData);
            console.log(result);
            if (result.insertId != -1) {
                return res.status(200).send(`${result.insertId}`);
            } else {
                return res.status(404).send('failed to add');
            }
        } catch (error) {
            return res.status(500).send('Internal Server Error');
        }

    }
}

export default new MessagesController(MessagesService);