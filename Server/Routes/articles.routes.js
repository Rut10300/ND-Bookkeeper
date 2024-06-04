import express from 'express';
import ArticlesController from '../Controllers/articles.controller.js';
const router = express.Router();
import multer from 'multer';
const upload = multer();
router.use(express.json());

router.get('/', (req, res, next) => {
    ArticlesController.getAll(req, res, next);
});

router.post('/', (req, res, next) => {
    console.log('routes create');
    ArticlesController.create(req, res, next);
});

router.get('/:id', (req, res, next) => {
    ArticlesController.getById(req, res, next)
});


router.put('/:id', (req, res, next) => {
    ArticlesController.update(req, res, next)
});

router.delete('/:id', (req, res, next) => {
    console.log('delete article');
    ArticlesController.delete(req, res, next)
});

router.post('/upload',upload.single('file'),(req, res, next) => {
    console.log("l");
    ArticlesController.create(req, res, next)
});
export default router;