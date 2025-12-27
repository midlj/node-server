require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");

app.use("/api", routes);

// Swagger docs
swaggerSetup(app);

// Error handler
app.use(errorHandler);

module.exports = app;
