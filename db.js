const sql = require('mssql');

let pool;

async function getPool() {
    if (!pool) {
        pool = sql.connect({
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            server: process.env.DB_HOST,
            database: process.env.DB_NAME,

            options: {
                encrypt: false,
                trustServerCertificate: true
            }
        });
    }
    return pool;
}

// insert inn db

async function insertData(data) {
    try {
        const pool = await getPool();
        const result = await pool.request().query('INSERT INTO line_values (id, description, do1, do2, name, status) VALUES (1,0.000000, 1.000000, 1.000000, 0.000000, 1.000000)');
        console.log('Data inserted successfully:', result);
        setTimeout(() => {
            readData();
        }, 1000);
    } catch (error) {
        console.error('Error inserting data:', error);
    }
}
//  read data

async function readData() {
    try {
        const pool = await getPool();
        const result = await pool.request().query('SELECT * FROM line_values ');
        console.log('Data db read :', result.recordset[0]);
        return result.recordset[0];


    }
    catch (error) {
        console.error('Error reading data:', error);
    }
}

async function updateData(data) {
    try {
        const parsedata = {};
        data.variable.forEach(item => {
            const key = item.id.split('.')[1];
            parsedata[key] = item.value;
        });
        console.log("parsed data:", parsedata);

        const pool = await getPool();

        const result = await pool.request()
            .input('do1', sql.Float, parsedata.DO1)
            .input('id', sql.Int, 1)
            .query('UPDATE line_values SET do1 = @do1 WHERE id = @id');
        console.log('Data updated successfully:', result);
        console.log("data base data");
        await readData();

    } catch (error) {
        console.error('Error updating data:', error);
    }
}

module.exports = {
    insertData,
    readData,
    updateData
};

