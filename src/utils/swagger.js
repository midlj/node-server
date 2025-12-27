const swaggerDocument = require('../../swagger.json');
const swaggerUi = require('swagger-ui-express');

module.exports = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
};