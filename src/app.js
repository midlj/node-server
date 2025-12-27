require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const routes = require("./routes");
const swaggerSetup = require("./utils/swagger");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());
app.use(helmet());

app.use(cors());
app.use(morgan("dev"));

app.use("/api", routes);

// Swagger docs
swaggerSetup(app);

// Error handler
app.use(errorHandler);

module.exports = app;
