
class Controller {
    constructor(service) {
        this.service = service;
    }
    async create(req, res, next) {
        console.log('controlle created');
        const newData = req.body;
        console.log(newData);
        try {
            const result = await this.service.create(newData);
            console.log(result);
            if (result.insertId != -1) {
                return res.status(200).send(`${result.insertId}`);
            } else {
                return res.status(404).send('failed to add');
            }
        } catch (error) {
            return res.status(500).send('Internal Server Error');
        }

    }
    async getAll(req, res, next) {
        try {
            console.log("this.service");
            console.log(this.service);
            const result = await this.service.getAll();
            console.log(result);

            if (result.hasError) {
                res.status(404).send('Error');
            }
            else {
                res.status(200).json(result.data);
            }
        } catch (error) {
            res.status(500).send('Internal Server Error');
        }
    }
    async getById(req, res, next) {
        const id = req.params.id;
        try {
            const result = await this.service.getById(id);
            if (result.hasError) {
                res.status(404).send('Error');
            }
            else {
                res.status(200).send(result.data);
            }
        } catch (error) {
            res.status(500).send('Internal Server Error');
        }
    }

    async update(req, res, next) {
        const id = req.params.id;
        const updatedData = req.body;
        try {
            const result = await this.service.update(updatedData);
            if (result.affectedRows > 0) {
                res.status(200).send(`${id}`);
            } else {
                res.status(404).send(`${id} not found`);
            }
        } catch (error) {
            res.status(500).send('Internal Server Error');
        }
    }
    async delete(req, res, next) {
        const id = req.params.id;
        try {
            const result = await this.service.delete(id);
            if (result.affectedRows > 0) {
                res.status(200).send(`${id} deleted successfully`);
            } else {
                res.status(404).send(`${id} not found`);
            }
        } catch (error) {
            res.status(500).send('Internal Server Error');
        }
    }
}
export default Controller;