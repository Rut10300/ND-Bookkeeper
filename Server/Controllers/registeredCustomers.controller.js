import controller from "./controller.js";
import registeredCustomerdService from '../Services/registeredCustomers.service.js';
import passwordsServices from "../Services/passwords.services.js";
import bcrypt from 'bcrypt';

class registerCustomersController extends controller {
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
                res.status(200).send(result.data);
            }
        } catch (error) {
            res.status(500).send('Internal Server Error');
        }
    }
    async create(req, res, next) {
        console.log('controller create');
        try {
            const result = await this.service.create(req.body);
            console.log(result + " " + result.insertId);
            if (result.insertId != -1) {
                console.log('send 200');
                const insertId =  await result.insertId;
                const hashPassword=await hashPasswordWithUserId(req.body.password);
                const savePasswordeResponse = await passwordsServices.create({id:insertId,password:hashPassword})
                if (!savePasswordeResponse.hasError) {
                    return res.status(200).send(`${insertId}`);
                } else {
                    return res.status(404).send('failed to add');
                }
            }
        } catch (error) {
            return res.status(500).send('Internal Server Error');
        }

    }

}
async function hashPasswordWithUserId(password) {
   const saltRounds = 10;
  try {
      const hashedPassword = await bcrypt.hash(password, saltRounds);
      console.log('Hashed password:', hashedPassword);
      return hashedPassword;
  } catch (error) {
      console.error('Error hashing password:', error);
  }
}

export default new registerCustomersController(registeredCustomerdService);