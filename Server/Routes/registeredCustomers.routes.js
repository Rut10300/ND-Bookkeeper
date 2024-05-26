import dotenv from 'dotenv';
import express from 'express';
import registerCustomersController from '../Controllers/registeredCustomers.controller.js';
const router = express.Router();
router.use(express.json());

router.get('/', (req, res, next) => {
    registerCustomersController.getAll(req, res, next);
});

router.post('/', (req, res, next) => {
    console.log('routes create');
    registerCustomersController.create(req, res, next);
});


router.get('/:id', (req, res, next) => {
    registerCustomersController.getById(req, res, next)
});


router.put('/:id', (req, res, next) => {
    registerCustomersController.update(req, res, next)
});

router.delete('/:id', (req, res, next) => {
    registerCustomersController.delete(req, res, next)
});

export default router;