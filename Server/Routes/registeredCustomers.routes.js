import dotenv from 'dotenv';
import express from 'express';
import RegisterCustomersController from '../Controllers/registeredCustomers.controller.js';
const router = express.Router();
router.use(express.json());

router.get('/', (req, res, next) => {
    console.log('get all registered customers');
    RegisterCustomersController.getAll(req, res, next);
});
router.get('/where_email=:email', (req, res, next) => {
    console.log("klkj");
    RegisterCustomersController.getByEmail(req, res, next);
});
router.get('/forgot_password_:email', (req, res, next) => {
    console.log("kjk");
    console.log(req.params.email)
    RegisterCustomersController.forgotPassword(req, res, next);
});
router.post('/', (req, res, next) => {
    RegisterCustomersController.create(req, res, next);
});


router.get('/:id', (req, res, next) => {
    RegisterCustomersController.getById(req, res, next)
});


router.put('/:id', (req, res, next) => {
    RegisterCustomersController.update(req, res, next)
});

router.delete('/:id', (req, res, next) => {
    RegisterCustomersController.delete(req, res, next)
});

export default router;