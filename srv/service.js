const cds = require('@sap/cds');
const { Parser } = require('json2csv');

module.exports = cds.service.impl(async function () {
  const { Users } = this.entities;
  
this.on('CREATE', Users, async (req) => {
  const { name, age, gender, location, contactNumber, skill, interests } = req.data;

  // Optional: validate data
  if (!name || !contactNumber) {
    return req.reject(400, "Name and ContactNumber are required.");
  }

  const result = await cds.run(INSERT.into(Users).entries(req.data));
  return result;
});


  this.on('exportCSV', async () => {
    const users = await SELECT.from(Users);
    const parser = new Parser();
    return parser.parse(users);
  });
});
