
class controller {
    constructor(service) {
        this.service = service;
    }
    async create(req, res, next) {
        const newData = req.body;
        try {
            const result = await this.service.update(newData);
            if (result.affectedRows > 0) {
                res.status(200).send(result.insertId);
            } else {
                res.status(404).send('failed to add');
            }
        } catch (error) {
            res.status(500).send('Internal Server Error');
        }

    }
    async getAll(req, res, next) {
        try {
            console.log("com");
            const result = await this.service.getAll();
            console.log(result);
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
                res.status(200).send(`${id} updated successfully`);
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
            const result = await this.service.delete(idd);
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
export default controller;