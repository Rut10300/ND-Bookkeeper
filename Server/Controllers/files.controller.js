import controller from "./controller.js";
import filesService from '../Services/files.services.js';
import multer from 'multer'
import fs from 'fs';
import path from 'path'
class filesController extends controller {
    constructor(service) {
        super(service);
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
        const { name, from_id, fileData } = req.body;
        try {
            console.log("befor save to folder");
            console.log( req.body);
            saveSelectedFile(from_id, fileData);
            // const result = await this.service.create(newData);
            // console.log(result + " " + result.insertId);
            // if (true) {
            //     console.log('send 200');
            //     return res.status(200).send('1');
            // } else {
            //     return res.status(404).send('failed to add');
            // }
        } catch (error) {
            return res.status(500).send('Internal Server Error');
        }

    }
}
const storage = multer.diskStorage({
    destination: './uploads/', // Replace with your desired upload directory path
    filename: (req, file, cb) => {
        const uniqueFileName = `${Date.now()}-${file.originalname}`;
        cb(null, uniqueFileName);
    },
});
async function saveFile(filePath, file) {
    let fileContent;
   if (file instanceof File) {
      // Handle File object (assuming from client-side upload)
      fileContent = await file.arrayBuffer();
    } else if (file instanceof Buffer) {
      // Handle Buffer object (e.g., from Multer)
      fileContent = file;
    } else {
      // Handle other cases (throw error or handle differently)
      throw new Error('Unsupported file format');
    }
  
    await fs.promises.writeFile(filePath, fileContent);
    console.log(`File saved successfully to ${filePath}`);
  }
  
  async function saveSelectedFile(from_id, selectedFile) {
    const fileName = selectedFile.name; // Get file name
    const savePath = `./savedFiles/${from_id}/${fileName}`; // Construct save path
  
    try {
      await saveFile(savePath, selectedFile);
    } catch (error) {
      console.error(`Error saving file: ${error}`);
    }
}

export default new filesController(filesService);