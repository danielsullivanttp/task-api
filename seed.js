const User = require('./models/User');
const Task = require('./models/user');
const dbConnection = require('./db');

dbConnection.sync({force: true});

User.create({
    name: "Danny S.",
    email: "daniel.sullivan.ttp@gmail.com",
    password: "root"
})