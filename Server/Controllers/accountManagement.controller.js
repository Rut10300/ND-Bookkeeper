import registeredCustomerdService from '../Services/registeredCustomers.service.js';
import passwordsServices from '../Services/passwords.services.js';
class accountManagementController{
    constructor(service){
        this.service = service;
    }
    async checkPassword(id,password){
        return await this.service.checkPassword(id,password);
    }

}
