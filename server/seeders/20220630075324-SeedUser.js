'use strict';
const {hashPassword} = require('../helpers/hashbcrypt')
module.exports = {
  async up (queryInterface, Sequelize) {
    
    const userjson = require('../data/Users.json')
    const users = userjson.map((user)=>{
      const {username, email, password, role, phoneNumber, address} = user;
      return {
        username,
        email,
        password: hashPassword(password),
        role,
        phoneNumber,
        address,
        createdAt: new Date (),
        updatedAt: new Date ()
      }
    })

    await queryInterface.bulkInsert("Users", users, {})
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', users, {});
  }
};
