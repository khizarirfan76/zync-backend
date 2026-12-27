// Entry point used only on Vercel. On a computer the app still starts from server.js.
const bufferModule = require('buffer'); if (!bufferModule.SlowBuffer) bufferModule.SlowBuffer = bufferModule.Buffer; // needed for Node 25+
const mongoose = require("mongoose");
const { server } = require("../app");

const database = mongoose.connect(process.env.DB_URL);

module.exports = async (req, res) => {
  await database;
  server.emit("request", req, res);
};
