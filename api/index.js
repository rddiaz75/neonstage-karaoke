const { handleApi } = require("../lib/karaoke-engine");

module.exports = async function handler(req, res) {
  const urlObj = new URL(req.url, `https://${req.headers.host || "localhost"}`);
  return handleApi(req, res, urlObj);
};
