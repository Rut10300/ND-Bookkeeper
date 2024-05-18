import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
dotenv.config({ path: "../.env" });
import customersController from '../Controlles/CustomersController.js';
const router = express.Router();
router.use(express.json());

router.get('/', async (req, res) => {
    console.log('i a hear');
    try {
        const result = await customersController.getAllCustomers();
        if (result.hasError) {
            res.status(404).send('Error');
        }
        else {
            console.log('hoo '+result.data);
            res.status(200).send(result.data);
        }
    } catch (error) {
        res.status(500).send('Internal Server Error');
    }
});

router.get('/:customerId', async (req, res) => {
    const customerId = req.params.customerId;
    try {
        const result = await customersController.getCustomerById(customerId);
        if (result.hasError) {
            res.status(404).send('Error');
        }
        else {
            res.status(200).send(result.data);
        }
    } catch (error) {
        res.status(500).send('Internal Server Error');
    }
});


router.put('/:customerId', async (req, res) => {
    const customerId = req.params.customerId;
    const updatedCustomerData = req.body;
    try {
        const result = await customersController.updateCustomer(updatedCustomerData);
        if (result.affectedRows > 0) {
            res.status(200).send(`customer with ID ${customerId} updated successfully`);
        } else {
            res.status(404).send(`customer with ID ${customerId} not found`);
        }
    } catch (error) {
        res.status(500).send('Internal Server Error');
    }
});

router.delete('/:customerId', async (req, res) => {
    const customerId = req.params.customerId;
    try {
        const result = await customersController.deleteCustomer(customerId);
        console.log(result);
        if (result.affectedRows > 0) {
            res.status(200).send(`customer with ID ${customerId} deleted successfully`);
        } else {
            res.status(404).send(`customer with ID ${customerId} not found`);
        }
    } catch (error) {
        console.error('Error deleting customer:', error);
        res.status(500).send('Internal Server Error');
    }
});

router.post('/signup', async (req, res) => {
    debugger;
    const newCustomer = req.body;
    try {
        const find = await customersController.getCustomerByEmail(newCustomer.email);
        if (find.data != null) {
            console.log("badd");
        }
        const resultRegister = await customersController.createCustomer(newCustomer);
        if (resultRegister.insertId > 0) {
            res.status(200).send(`${resultRegister.insertId}`);
        } else {
            res.status(404).send('customer already registered');
        }
    } catch (error) {
        res.status(500).send('Internal Server Error');
    }
});

router.post('/login', async (req, res) => {
    const customerName = req.body.customername;
    const password = req.body.password;
    try {
        const result = await customersController.getCustomerDetails(customerName, password);
        if (result.hasError) {
            res.status(404).send('Error');
        }
        else {
            res.status(200).send(JSON.stringify(result));
        }
    } catch (error) {
        res.status(500).send('Internal Server Error');
    }
});



export default router;