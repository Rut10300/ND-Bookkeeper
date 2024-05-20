import dotenv from 'dotenv';
dotenv.config({ path: "../.env" });
import { Connect, prepareResult } from './globalDBFunctions.js';

async function checkPassword(id, password) {
    var connection = await Connect();
    const createCustomerQuery = `select * from passwords where id = ${id} and password =${password}`;
    try {
        const [result] = await connection.query(createCustomerQuery)
        if (result.length != 0) {
            return prepareResult(false, 0, 0, result)
        }
        else {
            return prepareResult(true, 0, 0);
        }

    }
    catch (err) {
        console.log(err);
    }
}
export default {
    checkPassword

};