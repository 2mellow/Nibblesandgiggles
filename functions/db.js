const host = "kilos1.c7c2mmm4w1nc.eu-north-1.rds.amazonaws.com";
const user = "admin";
const password = "admin0720724960";
const database = "studio";

const mysql = require('mysql2/promise');

async function getConnection() {
    return await mysql.createConnection({
        host,
        user,
        password,
        database,
    });
}
async function insertData(table, data) {
    try {
        const connection = await getConnection()
        // Dynamically create placeholders and columns
        const columns = Object.keys(data).join(', ');
        const placeholders = Object.keys(data).map(() => '?').join(', ');
        const values = Object.values(data);

        const query = `INSERT INTO ${table} (${columns}) VALUES (${placeholders})`;
        const [result] = await connection.execute(query, values);

        console.log('Insert successful, ID:', result.insertId);
        await connection.end();
        return result.insertId
    } catch (error) {
        console.error('Error inserting data:', error);
    }
}

async function updateData(table, data, condition) {
    try {
        const connection = await getConnection()

        // Dynamically create SET clause for columns to update
        const setClause = Object.keys(data).map(key => `${key} = ?`).join(', ');
        const setValues = Object.values(data);

        // Dynamically create WHERE clause for condition
        const whereClause = Object.keys(condition).map(key => `${key} = ?`).join(' AND ');
        const whereValues = Object.values(condition);

        const query = `UPDATE ${table} SET ${setClause} WHERE ${whereClause}`;
        const [result] = await connection.execute(query, [...setValues, ...whereValues]);

        console.log('Rows updated:', result.affectedRows);
        await connection.end();
        return result.affectedRows
    } catch (error) {
        console.error('Error updating data:', error);
    }
}

async function deleteData(table, condition) {
    try {
        const connection = await getConnection()

        // Dynamically create WHERE clause for condition
        const whereClause = Object.keys(condition).map(key => `${key} = ?`).join(' AND ');
        const whereValues = Object.values(condition);

        const query = `DELETE FROM ${table} WHERE ${whereClause}`;
        const [result] = await connection.execute(query, whereValues);

        console.log('Rows deleted:', result.affectedRows);
        await connection.end();
        return result.affectedRows
    } catch (error) {
        console.error('Error deleting data:', error);
    }
}

async function fetchData(table) {
    try {
        const connection = await getConnection()
        let query = `SELECT * FROM ${table}`;
        if (table === 'Order_Items') {
            query = `SELECT A.id, order_id, food_id, quantity, A.price, B.name AS order_name, B.phone as order_phone, C.name AS food_name   
                    FROM Order_Items A 
                    INNER JOIN Orders B ON A.order_id = B.id 
                    INNER JOIN Foods C ON A.food_id = C.id 
            `
        }
        const [result] = await connection.execute(query);
        console.log('Data:', result);
        await connection.end();
        return result
    } catch (error) {
        console.error('Error deleting data:', error);
    }
}

exports.insertData = insertData
exports.deleteData = deleteData
exports.updateData = updateData
exports.fetchData = fetchData
