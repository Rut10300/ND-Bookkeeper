
import service from "./service.js";
import registeredCustomerRepository from '../repositories/registeredCustomers.repository.js'
class registeredCustomersService extends service {
    constructor(repository) {
        super(repository);
    }
    async getByEmail(email) {
        try {
            console.log('customer service');
            return  this.repository.getByEmail(email);
        }
        catch (err) {
            console.log(err);
        }
    }
}
export default new registeredCustomersService(registeredCustomerRepository);
// createCustomer( {
//     nickname: '12313213',
//     first_name: 'jjj',
//     last_name: 'Smith',
//     email: 'jaqddh@xe.com',
//     phone: '123-456-7890',
//     cellphone: '987-654-3210',
//     city: 'New York',
//     street: '123 Main Street',
//     building_number: 5,
//     entity: 'ACME Corp.',
//     entity_number: '23132'
//   })

//getAllCustomers();


//getCustomerById(13);


//getCustomerByEmail('jasj5ככs5v66ככddh@xe.com');




// updateCustomer({
    //     id: 9,
    //     nickname: '12313213',
    //     first_name: 'jjj',
    //     last_name: 'Smith',
    //     email: 'חדש',
    //     phone: '123-456-7890',
    //     cellphone: '987-654-3210',
    //     city: 'New d',
    //     street: '123 Main Street',
    //     building_number: 5,
    //     entity: 'ACME hhhhhhhhhhhhhhhh.',
    //     entity_number: '132'
    // })
   
    
    //deleteCustomer(13)
    
    // export default {
    //     createCustomer,
    //     getAllCustomers,
    //     getCustomerById,
    //     //getCustomerByEntity_number,
    //     getCustomerByEmail,
    //     deleteCustomer,
    //     updateCustomer
    // };
    
    // //getCustomerByEntity_number(5);
    // async function getCustomerByEntity_number(entity_number) {
    //     var connection = await Connect();
    //     const createCustomerQuery = `SELECT * FROM registered_customers where entity_number = ${entity_number}`
    //     try {
    //         connection.query(createCustomerQuery, function (err, result) {
    //             if (err) throw err;
    //             if (result.length != 0) {
    //                 return prepareResult(false, 0, 0, result)
    //             }
    //             else {
    //                 return prepareResult(true, 0, 0);
    //             }
    //         });
    //     }
    //     catch (err) {
    //         console.log(err);
    //     }
    // }