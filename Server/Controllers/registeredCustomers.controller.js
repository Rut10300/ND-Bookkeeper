import Controller from "./controller.js";
import RegisteredCustomerdService from '../Services/registeredCustomers.service.js'
import PasswordsServices from "../Services/passwords.services.js";
import NewCustomerdService from "../Services/newCustomers.services.js"
import accountManagementServices from "../Services/accountManagement.services.js";

class RegisterCustomersController extends Controller {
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
    async create(req, res, next) {
        try {
            const data = req.body;
            console.log(RegisteredCustomerdService);
            //const RegisteredCustomerdService1=RegisteredCustomerdService
            const result = await RegisteredCustomerdService.create(data);
          if (result != -1) {
                return res.status(200).send(`${result}`);
            } else {
                return res.status(404).send('failed to add');
            }
        } catch (error) {
            return res.status(500).send('Internal Server Error');
        }
        }
        catch (error) {
            return res.status(500).send('Internal Server Error');
        }
    async forgotPassword(req,res,next){
        try {
            const email = req.params.email;
            //const RegisteredCustomerdService1=RegisteredCustomerdService
            const result = await accountManagementServices.forgotPassword(email);
          if (!result.hasError) {
                return res.status(200).send(`${result}`);
            } else {
                return res.status(404).send('failed to add');
            }
        } catch (error) {
            return res.status(500).send('Internal Server Error');
        }
        }
        catch (error) {
            return res.status(500).send('Internal Server Error');
        }

    }



export default new RegisterCustomersController(RegisteredCustomerdService);