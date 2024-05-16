import CustomerCrud from '../Services/CustomersCrud.js';

 const Controller = {

    createCustomer: async (Customer) => {
        return await CustomerCrud.createCustomer(Customer);
    },

    getAllCustomers: async () => {
        return await CustomerCrud.getAllCustomers();
    },

    getCustomerById: async (id) => {
        return await CustomerCrud.getCustomerById(id);
    },

    getCustomerByEntity_number: async (entity_number) => {
        return await CustomerCrud.getCustomerByEntity_number(entity_number);
    },

    getCustomerByEmail: async (email) => {
        return await CustomerCrud.getCustomerByEmail(email);
    },

    updateCustomer: async (updatedCustomerData) => {
        return await CustomerCrud.updateCustomer(updatedCustomerData);
    },

    deleteCustomer: async (id) => {
        return await CustomerCrud.deleteCustomer(id);
    }

};


export default Controller;