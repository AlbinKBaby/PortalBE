// server.js
require("dotenv").config();
const express = require("express");
require("./DB/connection");
const cors = require("cors");
const router = require("./Routes/router");

const portalServer = express();

portalServer.use(cors());
portalServer.use(express.json());

// All API routes start with /api
portalServer.use("/api", router);

const PORT = 5000;
portalServer.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
