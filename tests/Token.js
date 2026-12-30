const fs = require('fs');
const rawjson = fs.readFileSync('state.json', 'utf-8');
const statedata = JSON.parse(rawjson);
const token=statedata.origins[0].localStorage[0].value;
console.log(token)


