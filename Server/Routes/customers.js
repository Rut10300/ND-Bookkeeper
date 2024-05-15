import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
dotenv.config({ path: "../.env" });
import customersController from '../Controlles/CustomersController.js';
const router = express.Router();
router.use(express.json());

router.get('/', async (req, res) => {
    try {
        const result = await customersController.getAllCustomers();
        if (result.hasError) {
            res.status(404).send('Error');
        }
        else {
            res.status(200).send(['success get all customers', result.data]);
        }
    } catch (error) {
        res.status(500).send('Internal Server Error');
    }
});


router.get('/:customerId', async (req, res) => {
    const customerId = req.params.customerId;
    try {
        const result = await customersController.getUserById(customerId);
        if (result.hasError) {
            res.status(404).send('Error');
        }
        else {
            res.status(200).send([`success get customer by id: ${customerId}`, result]);
        }
    } catch (error) {
        res.status(500).send('Internal Server Error');
    }
});

router.get('/:customerId/:typeInformetion', async (req, res) => {
    const customerId = req.params.customerId;
    const type = req.params.typeInformetion;
    try {
        var result;
        switch (type) {
            case 'posts':
                result = await postsDataBase.getPostById(customerId);
                break;
            case 'todos':
                result = await todosDataBase.getTodoById(customerId);
                break;
            case 'comments':
                result = await commentsDataBase.getCommentById(customerId);
                break;
            default:
                break;
        }
        if (result.hasError) {
            res.status(404).send('Error');
        }
        else {
            res.status(200).send([`success get  ${type} by id: ${customerId}`, result.data]);
        }
    } catch (error) {
        res.status(500).send('Internal Server Error');
    }
});



router.put('/:customerId', async (req, res) => {
    const customerId = req.params.customerId;
    const updatedUserData = req.body;
    try {
        const result = await customersController.updateUser(customerId, updatedUserData);
        if (result.affectedRows > 0) {
            res.status(200).send(`User with ID ${customerId} updated successfully`);
        } else {
            res.status(404).send(`User with ID ${customerId} not found`);
        }
    } catch (error) {
        res.status(500).send('Internal Server Error');
    }
});

router.delete('/:customerId', async (req, res) => {
    const customerId = req.params.customerId;
    try {
        const result = await customersController.deleteUser(customerId);
        if (result.affectedRows > 0) {
            res.status(200).send(`User with ID ${customerId} deleted successfully`);
        } else {
            res.status(404).send(`User with ID ${customerId} not found`);
        }
    } catch (error) {
        console.error('Error deleting customer:', error);
        res.status(500).send('Internal Server Error');
    }
});

router.post('/register', async (req, res) => {
    debugger;
    const newUser = req.body;
    try {
        const find = await customersController.getUserByUsername(newUser.customername);
        if (find.affectedRows != 0) {
            console.log("ll");
        }
        const resultRegister = await customersController.addUser(newUser);
        if (resultRegister.insertId > 0) {
            res.status(201).send(`User added with ID: ${customerId}`);
        } else {
            res.status(404).send('User already registered');
        }
    } catch (error) {
        res.status(500).send('Internal Server Error');
    }
});


router.post('/login', async (req, res) => {
    const customerName = req.body.customername;
    const password = req.body.password;
    try {
        console.log("before");
        const result = await customersController.getUserDetails(customerName, password);
        console.log(result);
        console.log("after");
        console.log("result: " + JSON.stringify(result));
        if (result.hasError) {
            res.status(404).send('Error');
        }
        else {
            console.log("re");
            res.status(200).send(JSON.stringify(result));
        }
    } catch (error) {
        res.status(500).send('Internal Server Error');
    }
});



export default router;