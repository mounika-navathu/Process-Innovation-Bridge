const Case = require('../models/Case');
const Expert = require('../models/Expert');
const { parsePlainLanguage } = require('../utils/openaiClient');


exports.create = async (req, res) => {
const { description, userId } = req.body;
const parsed = await parsePlainLanguage(description);


// simple match: experts with at least one keyword in skills
const skills = parsed.keywords.map(k => k.toLowerCase());
const experts = await Expert.find({ skills: { $in: skills } }).limit(5);


const c = new Case({ user: userId, description, parsed, recommendedExperts: experts.map(e=>e._id) });
await c.save();


res.json({ case: c, experts });
};


exports.get = async (req, res) => {
const c = await Case.findById(req.params.id).populate('recommendedExperts');
res.json(c);
};