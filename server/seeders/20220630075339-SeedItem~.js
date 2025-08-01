'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    const itemsjson = require('../data/Foods.json')
    const items = itemsjson.map((item)=>{
      const {name, description, price, imgUrl, authorId, categoryId} = item;
      return {
        name,
        description,
        price,
        imgUrl,
        authorId,
        categoryId,
        createdAt: new Date (),
        updatedAt: new Date ()
      }
    })

    await queryInterface.bulkInsert("Items", items, {})
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
     await queryInterface.bulkDelete('Items', null, {});
  }
};
