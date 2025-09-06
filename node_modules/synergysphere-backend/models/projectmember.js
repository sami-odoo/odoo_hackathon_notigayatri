// models/projectMember.js
const { DataTypes } = require("sequelize"); //defines models in JavaScript
const sequelize = require("../config/db");
const User = require("./user");
const Project = require("./project");

const ProjectMember = sequelize.define("ProjectMember", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "member", // default role
  },
  joinedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});

// 🔗 Relationships
User.belongsToMany(Project, { through: ProjectMember });
Project.belongsToMany(User, { through: ProjectMember });

ProjectMember.belongsTo(User);
ProjectMember.belongsTo(Project);

module.exports = ProjectMember;
