// backend/utils/jobQueue.js
//
// Minimal in-memory job queue for background tasks like triggering simulations.
// For production use Redis/Bull or a message broker instead.

const simulateController = require('../controllers/simulateController');

// Internal queue array and a flag to prevent concurrent runners.
const queue = [];
let running = false;

/**
 * Enqueue a job.
 * @param {Object} job - e.g. { type: 'simulate_case', caseId: '...' }
 */
function enqueue(job) {
  queue.push(job);
  processQueue(); // kick off processing if idle
}

/**
 * Process jobs sequentially from the queue.
 */
async function processQueue() {
  if (running) return; // already processing
  running = true;

  while (queue.length) {
    const job = queue.shift();
    try {
      if (job.type === 'simulate_case') {
        // directly invoke the simulation controller with fake req/res
        await simulateController.runSimulation(
          { body: { caseId: job.caseId, extra: job.extra || {} } },
          { json: () => {} }, // fake res.json to swallow output
          (err) => { if (err) console.error(err); } // fake next()
        );
      } else {
        console.warn('Unknown job type:', job.type);
      }
    } catch (err) {
      console.error('Job processing error:', err);
    }
  }

  running = false;
}

module.exports = { enqueue };
