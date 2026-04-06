const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Project = sequelize.define('Project', {
  // Translatable fields stored as JSON objects
  name: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: { ru: "", uz: "", en: "" }
  },
  description: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: { ru: "", uz: "", en: "" }
  },
  type: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: { ru: "", uz: "", en: "" }
  },
  // Images (not translatable)
  img: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: {
      title_img: "",
      images: []
    }
  },
});

module.exports = Project;
