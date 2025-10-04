const axios = require('axios');
const SimulationResult = require('../models/SimulationResult');


// calls python microservice
exports.runSimulation = async (req, res) => {
try {
const { caseId, scenario } = req.body;
// call python microservice
const simUrl = process.env.SIM_URL || 'http://simulation-service:5000/simulate';
const response = await axios.post(simUrl, { caseId, scenario });


// save result
const sr = new SimulationResult({ caseId, inputScenario: scenario, predictions: response.data.predictions, rankedSolutions: response.data.ranked });
await sr.save();


res.json({ saved: true, result: sr });
} catch (err) {
console.error(err);
res.status(500).json({ error: err.message });
}
};