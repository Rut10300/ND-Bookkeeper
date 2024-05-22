import newCustomersCrud from '../Services/newCustomersCrud.js';

const Controller = {
    createNewCustomer: async (customer) => {
        return await newCustomersCrud.createNewCustomer(customer);
    },
    getAllNewCustomers: async () => {
        return await newCustomersCrud.getAllNewCustomers();
    },
    getNewCustomerById: async (id) => {
        return await newCustomersCrud.getNewCustomerById(id);
    },
    getNewCustomerByEmail: async (email) => {

        return await newCustomersCrud.getNewCustomerByEmail(email);
    },
    updateNewCustomer: async (customer) => {
        return await newCustomersCrud.updateNewCustomer(customer);
    },
    deleteNewCustomer: async (id) => {
        return await newCustomersCrud.deleteNewCustomer(id);
    },
    checkPassword: async (email, password) => {
        return await newCustomersCrud.checkPassword(email, password);
    }
}
export default Controller;