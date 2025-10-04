// Minimal parser stub. In production, replace with call to OpenAI or LLM.
async function parsePlainLanguage(text) {
// Very naive rule-based parse: extract keywords and mock params.
const lower = text.toLowerCase();
const params = {};
if (lower.includes('temperature')) params.temperature = 120;
if (lower.includes('curing')) params.step = 'curing';
// keywords
const keywords = text.match(/\b(temperature|pressure|curing|resin|mixing)\b/gi) || [];
return { keywords, params, summary: 'Parsed stub: ' + text.slice(0,200) };
}


module.exports = { parsePlainLanguage };