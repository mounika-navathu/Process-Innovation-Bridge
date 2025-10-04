const Expert = require('../models/Expert');


exports.list = async (req, res) => {
const experts = await Expert.find().limit(50);
res.json(experts);
};


exports.create = async (req, res) => {
const e = new Expert(req.body);
await e.save();
res.json(e);
};