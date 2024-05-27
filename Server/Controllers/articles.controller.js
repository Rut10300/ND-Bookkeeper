import controller from "./controller.js";
import articlesService from '../Services/articles.services.js';
class articlesController extends controller {
    constructor(service) {
        super(service);
    }
}

export default new articlesController(articlesService);