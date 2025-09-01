const express = require('express');
const { logMiddleware } = require('../loggingmiddleware/logmiddleware');
const shortner = require('./routes');

const app = express();
app.use(express.json());



app.use('/', shortner);

const PORT =8000;
app.listen(PORT, () =>
     console.log(`Server running on port ${PORT}`));