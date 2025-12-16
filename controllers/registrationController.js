const Registration = require("../models/Registration");

exports.registerEvent = async (req, res) => {
  const registration = await Registration.create(req.body);
  res.json(registration);
};
