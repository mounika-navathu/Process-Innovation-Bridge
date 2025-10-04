const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const SimulationResultSchema = new Schema({
caseId: { type: Schema.Types.ObjectId, ref: 'Case' },
inputScenario: Object,
predictions: Object,
rankedSolutions: [Object],
createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('SimulationResult', SimulationResultSchema);