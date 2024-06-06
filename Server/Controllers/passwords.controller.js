import Controller from "./controller.js";
import PasswordsService from '../Services/passwords.services.js';
import bcrypt from 'bcrypt';
class PasswordsController extends Controller {
    constructor(service) {
        super(service);
    }
    async verifyPassword(req, res, next) {
        const id = req.params.id;
        const password = req.body.password;
        console.log('comtroller verify password ' + id + password);
        try {
            const result = await this.service.getById(id);
            const isPasswordOk = await bcrypt.compare(password, result.data[0].password);
            console.log('isPasswordOk', isPasswordOk);
            if (result.hasError) {
                res.status(404).send('Error');
            }
            else if (!isPasswordOk) {
                return res.status(403).send('Error')
            }
            else {
                res.status(200).send(result.data);
            }
        } catch (error) {
            res.status(500).send('Internal Server Error');
        }
    }

    async update(req, res, next) {
        const id = req.params.id;
        const updatedData = req.body;
        try {
            const hashPassword = await bcrypt.hash(updatedData.password, 10)
            const result = await this.service.update({ id: id, password: hashPassword });
            if (result.affectedRows > 0) {
                res.status(200).send(`${id}`);
            } else {
                res.status(404).send(`${id} not found`);
            }
        } catch (error) {
            res.status(500).send('Internal Server Error');
        }
    }

}


export default new PasswordsController(PasswordsService);