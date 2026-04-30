const express = require("express");
const app = express();
const port = 3000;

const todos=require('./src/routes/todo.route');
app.use(express.json());
app.use('/todos',todos);

app.listen(port, () => console.log(`Example app listening on port ${port}!`));
