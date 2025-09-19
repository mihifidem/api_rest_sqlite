const express = require('express');
const bodyParser  =require('body-parser');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
app.use(bodyParser.json());

app.use('/api/v1/tasks',taskRoutes);

const PORT = 3002

app.listen(PORT, ()=>
console.log(`Servidor corriendo en http://localhost:${PORT}`));