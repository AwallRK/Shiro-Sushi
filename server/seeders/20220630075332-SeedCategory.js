'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    const categoryjson = require('../data/Categories.json')
    const categories = categoryjson.map((e)=>{
      const {category} = e;
      return {
        name: category,
        createdAt: new Date (),
        updatedAt: new Date ()
      }
    })

    await queryInterface.bulkInsert("Categories", categories, {})
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
     await queryInterface.bulkDelete('Categories', null, {});
  }
};
