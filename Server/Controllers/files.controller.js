import Controller from "./controller.js";
import dotenv from 'dotenv';
import FilesService from '../Services/files.services.js';
import fs from 'fs';
import path from 'path'
import fileUpload from 'express-fileupload'
dotenv.config({ path: "../.env" });

class FilesController extends Controller {
    constructor(service) {
        super(service);
    }

    async downloadFile(req, res, next) {
        try {
            console.log('download file');
            const file_id = req.params.file_id;
            const result = await this.service.getById(file_id);
            console.log(file_id);
            console.log(`${result.data[0].save_path}`, `${result.data[0].name}`);
            res.download(result.data[0].save_path, result.data[0].name);
        } catch (error) {
            res.status(500).send('Internal Server Error');
        }
    }
    async getAllGeneral(req, res, next) {
        try {
            const result = await this.service.getAllGeneral();
            if (!result.hasError) {
                console.log(result.data);
                res.status(200).send(result.data);
            }
        } catch (error) {
            res.status(500).send('Internal Server Error');
        }
    }
    async create(req, res, next) {
        console.log('controller create');
        const file = req.file;
        const name = req.body.name;
        const from_id = req.body.from_id;
        console.log("p" + file);
        try {
            console.log("befor save to folder");
            const path = await uploadFile(file, from_id, name);
            console.log(path);
            const newData = {
                name: name,
                save_path: path,
                is_general: 1
            }
            const result = await this.service.create(newData);
            if (result.insertId != -1) {
                console.log('send 200');
                return res.status(200).send(`${result.insertId}`);
            } else {
                return res.status(404).send('failed to add');
            }
        } catch (error) {
            return res.status(500).send('Internal Server Error');
        }

    }
}

async function uploadFile(file, from_id, name) {
    try {
        console.log(process.env.FILESLOCATION);
        const uploadDir = path.join(process.env.FILESLOCATION, `${from_id}`); // Relative path to the images directory

        // Read the file buffer from the file object
        const fileBuffer = file.buffer;

        // Construct the full path to save the file
        const filePath = path.join(uploadDir, name);

        // Write the file buffer to the specified file path
        await fs.promises.writeFile(filePath, fileBuffer);

        return filePath.replace(/\\/g, '/');
    } catch (error) {
        console.error('Error uploading product image:', error);
        throw error; // Re-throw the error to handle it in the caller function
    }
}

export default new FilesController(FilesService);


