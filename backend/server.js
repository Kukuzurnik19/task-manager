const express = require('express');
const cors = require('cors');
const tasksRouter = require('./crud');

const app = express();
app.use(cors());
app.use(express.json());

app.use(tasksRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});