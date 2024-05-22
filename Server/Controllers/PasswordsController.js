import passwordCrud from '../Services/passwordsCrud.js';
 const Controller = {

    checkPassword: async (id,password) => {
        return await passwordCrud.checkPassword(id,password);
    }

};


export default Controller;