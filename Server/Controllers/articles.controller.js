import Controller from "./controller.js";
import ArticlesService from '../Services/articles.services.js';
class ArticlesController extends Controller {
    constructor(service) {
        super(service);
    }
}

export default new ArticlesController(ArticlesService);