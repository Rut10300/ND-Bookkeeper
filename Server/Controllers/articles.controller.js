import Controller from "./controller.js";
import dotenv from 'dotenv';
import ArticlesService from '../Services/articles.services.js';
import fs from 'fs';
import path from 'path'
dotenv.config({ path: "../.env" });
class ArticlesController extends Controller {
    constructor(service) {
        super(service);
    }
    async getAll(req, res) {
        const articles = await this.service.getAll();
        const processedArticles = [];
        for (const article of articles.data) {
            const filePath = article.save_path;
            const fileContent = await readFile(`${process.env.FILESLOCATION}/articles/${filePath}`);
            const articleContentLines = fileContent.split('\n'); // Split file content into lines
            const processedArticle = {
                id:article.id,
                title: article.title,
                content: articleContentLines.join('\n'), // Join lines with newlines
            };
            processedArticles.push(processedArticle);
        }
        res.status(200).json(processedArticles);
    }
    async  create(req, res, next) {
        console.log(req);
        try {
            const file = req.file;
            const title = req.body.title// Use title from body if provided, otherwise use original filename
            if (file.mimetype !== 'text/plain') {
                return res.status(400).send('Invalid file type: ' + file.mimetype);
            }
    
            const content = await file.buffer.toString('utf8'); // Read file content as text
    
            const filePath = await uploadFile(file, title); // Save the file temporarily (if needed)
            const save_path = filePath; // Set save_path based on filePath
    
            const newData = {
                title: title,
                save_path: save_path,
            };
    
            const result = await this.service.create(newData);
            if (result.insertId != -1) {
                return res.status(200).send(`${result.insertId}`);
            } else {
                return res.status(404).send('failed to add');
            }
        } catch (error) {
            return res.status(500).send('Internal Server Error');
        }
    }

}
async function readFile(filePath) {
    return new Promise((resolve, reject) => {
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                reject(err);
                return;
            }
            resolve(data);
        });
    });
}

async function uploadFile(file, name) {
    try {
        const uploadDir = path.join(process.env.FILESLOCATION, `articles`); // Relative path to the articles directory
        console.log(uploadDir);
        // Read the file buffer from the file object
        const fileBuffer = file.buffer;
        console.log(fileBuffer);
        // Construct the full path to save the file
        const filePath = path.join(uploadDir, name);

        // **Optional:** If you need to save the TXT file temporarily on the server, uncomment this line
        await fs.promises.writeFile(filePath, fileBuffer);
        console.log(filePath);
        return name;
    } catch (error) {
        console.error('Error uploading article:', error);
        throw error; // Re-throw the error to handle it in the caller function
    }

}


export default new ArticlesController(ArticlesService);