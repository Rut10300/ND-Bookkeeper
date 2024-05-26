import dotenv from 'dotenv';
import express from 'express';
import passwordsController from '../Controllers/passwords.controller.js';
const router = express.Router();
router.use(express.json());

router.get('/', (req, res, next) => {
    passwordsController.getAll(req, res, next);
});

router.post('/', (req, res, next) => {
    console.log('routes create');
    passwordsController.create(req, res, next);
});


router.get('/:id', (req, res, next) => {
    passwordsController.getById(req, res, next)
});


router.put('/:id', (req, res, next) => {
    passwordsController.update(req, res, next)
});

router.delete('/:id', (req, res, next) => {
    passwordsController.delete(req, res, next)
});

export default router;