import express from 'express';
import FilesController from '../Controllers/files.controller.js';
const router = express.Router();
import multer from 'multer';
const upload = multer();
router.use(express.json());

router.get('/', (req, res, next) => {
    FilesController.getAll(req, res, next);
});
router.get('/general_files', (req, res, next) => {
    FilesController.getAllGeneral(req, res, next);

});
router.post('/', (req, res, next) => {
    console.log('routes create');
    FilesController.create(req, res, next);
});


router.get('/general_files/download/:file_id', (req, res, next) => {
    FilesController.downloadFile(req, res, next);
});
router.post('/upload', upload.single('file'), (req, res, next) => {
    console.log("kl");
    FilesController.upload(req, res, next);
});
router.post('/general_files/upload', upload.single('file'), (req, res, next) => {
    console.log("up r");
    FilesController.create(req, res, next);
});
router.get('/:id', (req, res, next) => {
    FilesController.getById(req, res, next)
});


router.put('/:id', (req, res, next) => {
    FilesController.update(req, res, next)
});

router.delete('/:id', (req, res, next) => {
    FilesController.delete(req, res, next)
});

export default router;