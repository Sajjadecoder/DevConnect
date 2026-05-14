const { DataTypes } = require('sequelize');
const sequelize = require('../config/db.js');
// ── User ──────────────────────────────────────────────────────────────────────
const User = sequelize.define('User', {
  id:       { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name:     { type: DataTypes.STRING,  allowNull: false },
  email:    { type: DataTypes.STRING,  allowNull: false, unique: true },
  password: { type: DataTypes.STRING,  allowNull: false },
  role:     { type: DataTypes.ENUM('user', 'developer'), allowNull: false },
});

// ── Project ───────────────────────────────────────────────────────────────────
const Project = sequelize.define('Project', {
  id:              { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title:           { type: DataTypes.STRING,  allowNull: false },
  description:     { type: DataTypes.TEXT,    allowNull: false },
  techStack:       { type: DataTypes.STRING,  allowNull: false },  // comma-separated or JSON string
  estimatedBudget: { type: DataTypes.FLOAT,   allowNull: false },
  status:          { type: DataTypes.ENUM('open', 'in_progress', 'completed'), defaultValue: 'open' },
  userId:          { type: DataTypes.INTEGER, allowNull: false },
});

// ── Bid ───────────────────────────────────────────────────────────────────────
const Bid = sequelize.define('Bid', {
  id:          { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  projectId:   { type: DataTypes.INTEGER, allowNull: false },
  developerId: { type: DataTypes.INTEGER, allowNull: false },
  bidAmount:   { type: DataTypes.FLOAT,   allowNull: false },
  message:     { type: DataTypes.TEXT,    allowNull: false },
});

// ── Associations ──────────────────────────────────────────────────────────────
User.hasMany(Project, { foreignKey: 'userId' });
Project.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Bid, { foreignKey: 'developerId' });
Bid.belongsTo(User, { as: 'developer', foreignKey: 'developerId' });

Project.hasMany(Bid, { foreignKey: 'projectId' });
Bid.belongsTo(Project, { foreignKey: 'projectId' });

module.exports = { sequelize, User, Project, Bid };
