const { DataTypes } = require('sequelize');
const db = require('../db');   // KEEP THIS

const Task = db.define('Task', {
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  priority: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: "todo"
  }
});

module.exports = Task;