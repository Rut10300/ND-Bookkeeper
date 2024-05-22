import dotenv from 'dotenv';
import express from 'express';
import registerCustomersController from '../Controllers/registeredCustomers.controller.js';
const router = express.Router();
router.use(express.json());

router.get('/', (req, res, next) => {
    registerCustomersController.getAll(req, res, next);
  });
  

router.get('/:id', registerCustomersController.getById);


router.put('/:id', registerCustomersController.update);

router.delete('/:id', registerCustomersController.delete);

export default router;