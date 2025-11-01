const { fetchVariable, forcevariable } = require('./scada');
const { insertData, readData, updateData } = require('./db');
async function main() {

    //scada operations 
    //await forcevariable();
    //await fetchVariable();

    //db operation
    //await insertData();
    //await readData();

    // from db to scada force data
    // const data = await readData();
    // await forcevariable(data);

    //from scada to db insert data  
    const data = await fetchVariable();
    await updateData(data);


}

main();