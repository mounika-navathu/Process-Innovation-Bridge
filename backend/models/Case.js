const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const CaseSchema = new Schema({
user: { type: Schema.Types.ObjectId, ref: 'User' },
description: String,
parsed: Object,
recommendedExperts: [{ type: Schema.Types.ObjectId, ref: 'Expert' }],
createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('Case', CaseSchema);