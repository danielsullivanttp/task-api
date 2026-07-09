const express = require('express')
const app = express();
const dbConnection = require ('./db')

app.use(express.json());

app.get('/health', (req, res) =>{
    res.json({status: "ok"})
})

dbConnection.sync();

app.listen(3000, () => console.log('Server running on port 3000'))