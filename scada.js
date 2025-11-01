const DigestFetch = require('digest-fetch');

const { XMLParser } = require('fast-xml-parser');
const fetch = require('node-fetch');


require('dotenv').config();

const URL = process.env.SCADA_BASE_URL + process.env.SCADA_VALUES_PATH;
const forceURL = process.env.SCADA_BASE_URL + process.env.SCADA_FORCE_PATH;

// digest-fetch uses node-fetch under the hood only with auth
const client = new DigestFetch("admin", "1234");

async function fetchVariable() {
    try {

        const response = await client.fetch(URL, {
            //const response = await fetch(URL, {
            method: 'GET',
            headers: { 'Content-Type': 'application/xml' }
        });
        const xml = await response.text();
        const parser = new XMLParser();
        const json = parser.parse(xml);
        return json.values
    } catch (error) {
        console.error('Error fetching variable:', error);
    }
};

async function forcevariable(data) {
    try {
        console.log("forcing data:", data);
        const xml = ['<forceVariables>'];
        xml.push('  <forceVar>');
        xml.push(`    <forceName>line.DO1</forceName>`);
        xml.push(`    <forceValue>${data.do1}</forceValue>`);
        xml.push('  </forceVar>');
        xml.push('</forceVariables>');
        const response = await client.fetch(forceURL, {
            //const response = await fetch(forceURL, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/xml"
            },
            body: xml.join('\n')
        });

        console.log('forcing status:', response);


        setTimeout(async () => {
            await fetchVariable();
        }, 2000);


    }

    catch (error) {
        console.error('Error forcing variable:', error);
    };
};

module.exports = {
    fetchVariable,
    forcevariable
}