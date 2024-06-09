import express from 'express';
import newCustomerController from '../Controllers/temporaryPasswords.controller.js';
const router = express.Router();
router.use(express.json());

router.get('/', (req, res, next) => {
    newCustomerController.getAll(req, res, next);
});

router.post('/', (req, res, next) => {
    console.log('routes create');
    newCustomerController.create(req, res, next);
});


router.get('/:id', (req, res, next) => {
    newCustomerController.getById(req, res, next)
});


router.put('/:id', (req, res, next) => {
    newCustomerController.update(req, res, next)
});

router.delete('/:id', (req, res, next) => {
    newCustomerController.delete(req, res, next)
});


export default router;