import express from 'express';
import articlesController from '../Controllers/articles.controller.js';
const router = express.Router();
router.use(express.json());

router.get('/', (req, res, next) => {
    articlesController.getAll(req, res, next);
});

router.post('/', (req, res, next) => {
    console.log('routes create');
    articlesController.create(req, res, next);
});


router.get('/:id', (req, res, next) => {
    articlesController.getById(req, res, next)
});


router.put('/:id', (req, res, next) => {
    articlesController.update(req, res, next)
});

router.delete('/:id', (req, res, next) => {
    articlesController.delete(req, res, next)
});

export default router;