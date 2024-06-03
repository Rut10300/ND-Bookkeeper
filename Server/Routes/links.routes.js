import express from 'express';
import LinksController from '../Controllers/links.controller.js';
const router = express.Router();
router.use(express.json());

router.get('/', (req, res, next) => {
    LinksController.getAll(req, res, next);
});

router.post('/', (req, res, next) => {
    console.log('routes create');
    LinksController.create(req, res, next);
});


router.get('/:id', (req, res, next) => {
    LinksController.getById(req, res, next)
});


router.put('/:id', (req, res, next) => {
    console.log("hi routr");
    LinksController.update(req, res, next)
});

router.delete('/:id', (req, res, next) => {
    LinksController.delete(req, res, next)
});

export default router;