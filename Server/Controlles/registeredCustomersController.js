import registeredCustomersCrud from '../Services/registeredCustomersCrud.js';

 const Controller = {

    createCustomer: async (Customer) => {
        return await registeredCustomersCrud.createCustomer(Customer);
    },

    getAllCustomers: async () => {
        return await registeredCustomersCrud.getAllCustomers();
    },

    getCustomerById: async (id) => {
        return await registeredCustomersCrud.getCustomerById(id);
    },

    getCustomerByEntity_number: async (entity_number) => {
        return await registeredCustomersCrud.getCustomerByEntity_number(entity_number);
    },

    getCustomerByEmail: async (email) => {
        return await registeredCustomersCrud.getCustomerByEmail(email);
    },

    updateCustomer: async (updatedCustomerData) => {
        return await registeredCustomersCrud.updateCustomer(updatedCustomerData);
    },

    deleteCustomer: async (id) => {
        return await registeredCustomersCrud.deleteCustomer(id);
    }

};


export default Controller;