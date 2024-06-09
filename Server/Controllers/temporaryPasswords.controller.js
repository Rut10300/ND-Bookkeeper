import Controller from "./controller.js";
import TemporaryPasswordsService from '../Services/temporaryPasswords.services.js'
class TemporaryPasswordsController extends Controller {
    constructor(service) {
        super(service);
    }
    async getByEmail(req, res, next) {
        const email = req.params.email;
        try {
            const result = await this.service.getByEmail(email);
            if (result.hasError) {
                res.status(404).send('Error');
            }
            else {
                return res.status(200).json(result.data);
            }
        } catch (error) {
            res.status(500).send('Internal Server Error');
        }
    }

    
}

export default new TemporaryPasswordsController(TemporaryPasswordsService);