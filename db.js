const { Sequelize } = require('sequelize');

const db = new Sequelize("postgres://postgres:root@localhost:5432/task_api");

module.exports = db;  

const User = require('./models/User');
const Task = require('./models/Task');

User.hasMany(Task);
Task.belongsTo(User);