import express from 'express';
import wardsController from '../Controllers/wards.controller.js';
const router = express.Router();
router.use(express.json());

router.get('/', (req, res, next) => {
    wardsController.getAll(req, res, next);
});

router.post('/', (req, res, next) => {
    console.log('routes create');
    wardsController.create(req, res, next);
});


router.get('/:id', (req, res, next) => {
    wardsController.getById(req, res, next)
});


router.put('/:id', (req, res, next) => {
    wardsController.update(req, res, next)
});

router.delete('/:id', (req, res, next) => {
    wardsController.delete(req, res, next)
});

export default router;