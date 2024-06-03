import Controller from "./controller.js";
import SendedFilesService from '../Services/sendedFiles.services.js';
class SendedFilesController extends Controller {
    constructor(service) {
        super(service);
    }
    async getByToId(req,res,next){
         const to_id = req.params.to_id;
         console.log(to_id+' controller');
        try {

            const result = await this.service.getByToId(to_id);
            if (result.hasError) {
                return res.status(404).send('Error');
            }
            else {
                console.log("result.data");
                console.log(result.data);

                return res.status(200).json(result.data);
            }
        } catch (error) {
            return res.status(500).send('Internal Server Error');
        }
    }
}

export default new SendedFilesController(SendedFilesService);