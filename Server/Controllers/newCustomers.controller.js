import Controller from "./controller.js";
import NewCustomersService from '../Services/newCustomers.services.js'
class NewCustomersController extends Controller {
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

    async checkPassword(req, res, next) {
        const email = req.body.email;
        const password = req.body.password;

        try {
            const result = await this.service.getByEmailAndPassword(email,password);
            if (result.hasError) {
                res.status(404).send('Error');
            }
            else {
                const d=await result.data;
                const result2 = await this.service.delete(d[0].id);

                return res.status(200).json(result.data[0]);
            }
        } catch (error) {
            res.status(500).send('Internal Server Error');
        }
    }
}

export default new NewCustomersController(NewCustomersService);