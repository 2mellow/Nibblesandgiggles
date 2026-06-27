const { onRequest } = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const db = require("./db")

exports.helloWorld = onRequest(
  (request, response) => {
    logger.info("Hello logs!", { structuredData: true });
    response.send("Hello from Firebase!");
  });

exports.insertData = onRequest(
  { cors: true },
  async (req, res) => {
    const table = req.query.table; // Get table name from query
    const data = req.body;         // Data from request body
    console.log(table, data)
    try {
      const results = await db.insertData(table, data)
      res.json({ success: true, id: results });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  });

exports.updateData = onRequest(
  { cors: true },
  async (req, res) => {
    const table = req.query.table;
    const { data, condition } = req.body;
    console.log(table, data, condition)

    try {
      const results = await db.updateData(table, data, condition)
      res.json({ success: true, data: results });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  });

exports.deleteData = onRequest(
  { cors: true },
  async (req, res) => {
    const table = req.query.table;
    const condition = req.body;
    try {
      const results = await db.deleteData(table, condition)
      res.json({ success: true, data: results });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  });


exports.fetchData = onRequest(
  { cors: true },
  async (req, res) => {
    const table = req.query.table;
    try {
      const results = await db.fetchData(table)
      res.json({ success: true, data: results });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  });
