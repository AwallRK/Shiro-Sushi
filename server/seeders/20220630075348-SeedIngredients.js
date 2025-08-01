'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    const ingredientsjson = require('../data/Ingredients.json')
    const ingredients = ingredientsjson.map((ingredient)=>{
      const {itemId, name} = ingredient;
      return {
        itemId,
        name,
        createdAt: new Date (),
        updatedAt: new Date ()
      }
    })

    await queryInterface.bulkInsert("Ingredients", ingredients, {})
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Ingredients', null, {});
  }
};
