const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const ExpertSchema = new Schema({
name: String,
skills: [String],
bio: String,
rating: { type: Number, default: 4.5 },
available: { type: Boolean, default: true }
});


module.exports = mongoose.model('Expert', ExpertSchema);