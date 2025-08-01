'use strict';

const {
  Model
} = require('sequelize');
const {hashPassword} = require('../helpers/hashbcrypt')
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      User.hasMany(models.Item, {foreignKey: "authorId"})
    }
  }
  User.init({
    username: DataTypes.STRING,
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        msg: "email sudah digunakan"
      },
      validate: {
        isEmail: {
          msg: "format email needed"
        },
        notNull: {
          msg: "email is required"
        }
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "password is required"
        },
        len: {
          args: [5, 12],
          msg: "password must be filled 5-12 character"
        }
      }
    },
    role: DataTypes.STRING,
    phoneNumber: DataTypes.STRING,
    address: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'User',
  });
  
  User.beforeCreate((data, option) =>{
    data.password = hashPassword(data.password)
  });


  return User;
};