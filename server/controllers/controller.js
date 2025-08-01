const { comparedPassword } = require("../helpers/hashbcrypt");
const { generateToken } = require("../helpers/jwt");
const { Op } = require("sequelize");
const { User, Item, Category, Ingredient, sequelize } = require("../models");

class Controller {
  static async login(req, res, next) {
    try {
      const { email, password } = req.body;
      if (!email) {
        throw { name: "Email is required" };
      }
      if (!password) {
        throw { name: "Password is required" };
      }
      const foundUser = await User.findOne({
        where: { email },
      });

      if (!foundUser) {
        throw { name: "Invalid username/password" };
      }
      const isValid = comparedPassword(password, foundUser.password);
      if (!isValid) {
        throw { name: "Invalid username/password" };
      }

      const payload = {
        id: foundUser.id,
        username: foundUser.username,
        role: foundUser.role,
      };
      const token = generateToken(payload);
      res.status(200).json({
        access_token: token,
      });
    } catch (err) {
      next(err);
    }
  }

  static async getAllFood(req, res, next) {
    try {
      const foods = await Item.findAll({
        include: [
          { model: User, attributes: ["username"] },
          { model: Category, attributes: ["name"] },
        ],
        order: [["id", "ASC"]],
        attributes: {
          exclude: ["createdAt", "updatedAt"],
        },
      });

      res.status(200).json(foods);
    } catch (err) {
      next(err);
    }
  }

  static async getAllCategory(req, res, next) {
    try {
      const categories = await Category.findAll({
        order: [["id", "ASC"]],
        attributes: {
          exclude: ["createdAt", "updatedAt"],
        },
      });

      res.status(200).json(categories);
    } catch (err) {
      next(err);
    }
  }
  static async getDetailFood(req, res, next) {
    try {
      const id = +req.params.id;
      if (!id) {
        throw { name: "Bad Request" };
      }

      const food = await Item.findOne({
        where: {
          id,
        },
        include: [
          { model: User, attributes: ["username"] },
          { model: Category, attributes: ["name"] },
          { model: Ingredient, attributes: ["name"] },
        ],
        attributes: {
          exclude: ["createdAt", "updatedAt"],
        },
      });
      if (!food) {
        throw { name: "Data not Found" };
      }

      res.status(200).json(food);
    } catch (err) {
      next(err);
    }
  }
  static async register(req, res) {
    try {
      const { username, email, password, phoneNumber, address } = req.body;
      const newAdmin = await User.create({
        username,
        email,
        password,
        role: "admin",
        phoneNumber,
        address,
      });
      res.status(201).json({
        statusCode: 201,
        message: "create New Admin succeed",
        User: {
          id: newAdmin.id,
          email: newAdmin.email,
        },
      });
    } catch (err) {
      next(err);
    }
  }
  static async addNewFood(req, res, next) {
    const t = await sequelize.transaction();
    try {
      const { name, description, price, imgUrl, categoryId, ingredient } =
        req.body;
      const { id: authorId } = req.user;
      const role = req.user.role;
      if (role !== "admin") {
        throw { name: "Forbidden" };
      }

      const newFood = await Item.create(
        {
          name,
          description,
          price,
          imgUrl,
          authorId,
          categoryId,
        },
        { transaction: t }
      );

      const newIngrendients = await Ingredient.create(
        {
          itemId: newFood.id,
          name: ingredient,
        },
        { transaction: t }
      );

      await t.commit();

      res.status(201).json("New Food has been added");
    } catch (err) {
      t.rollback();
      next(err);
    }
  }
  static async addNewCategory(req, res, next) {
    try {
      const { name } = req.body;
      const newCategory = await Category.create({
        name,
      });

      res.status(201).json(newCategory);
    } catch (err) {
      next(err);
    }
  }
  static async updateFood(req, res, next) {
    const t = await sequelize.transaction();
    try {
      const id = +req.params.id;
      const role = req.user.role;
      const authorId = req.user.id

      if (role !== "admin") {
        throw { name: "bukan admin" };
      }

      if (!id) {
        throw { name: "Bad Request" };
      }

      const { name, description, price, imgUrl, categoryId, ingredient } =
        req.body;
      const food = await Item.update(
        { name, description, price, imgUrl, authorId, categoryId },
        {
          where: { id: id },
          returning: true,
          transaction: t,
        }
      );
      const ingredientUpdate = await Ingredient.update(
        {
          name: ingredient,
        },
        {
          where: { itemId: id },
          transaction: t,
        }
      );
      await t.commit();
      if (food[0] === 0) {
        throw { name: "Data not Found" };
      }
      res.status(200).json({
        statusCode: 200,
        message: "Data Food updated",
        Food: food[1][0],
      });
    } catch (err) {
      next(err);
    }
  }
  static async deleteFood(req, res, next) {
    try {
      const foodId = +req.params.id;
      const role = req.user.role;

      if (role !== "admin") {
        throw { name: "Forbidden" };
      }

      if (!foodId) {
        throw { name: "Bad Request" };
      }

      const foodBeforeDelete = await Item.findByPk(foodId);
      const food = await Item.destroy({
        where: {
          id: foodId,
        },
      });
      if (!foodBeforeDelete) {
        throw { name: "Data not Found" };
      }
      res.status(200).json({
        statusCode: 200,
        message: "Delete Food Success",
        Food: foodBeforeDelete,
      });
    } catch (err) {
      console.log(err);
      next(err);
    }
  }
  static async deleteCategory(req, res, next) {
    try {
      const id = +req.params.id;
      const role = req.user.role;

      if (role !== "admin") {
        throw { name: "Forbidden" };
      }

      if (!id) {
        throw { name: "Bad Request" };
      }

      const deleteAllCategoryFood = await Item.destroy({
        where: {
          categoryId: id,
        },
      });

      const deleteCategory = await Category.destroy({
        where: {
          id,
        },
      });
      if (!deleteCategory) {
        throw { name: "Data not Found" };
      }

      res.status(200).json({
        statusCode: 200,
        message: "Delete Category Success",
      });
    } catch (err) {
      next(err);
    }
  }

  static async getDetailCategory(req, res, next) {
    try {
      const id = +req.params.id;
      if (!id) {
        throw { name: "Bad Request" };
      }

      const category = await Category.findOne({
        where: {
          id,
        },
        attributes: {
          exclude: ["createdAt", "updatedAt"],
        },
      });
      if (!category) {
        throw { name: "Data not Found" };
      }

      res.status(200).json(category);
    } catch (err) {
      next(err);
    }
  }
  static async updateCategory(req, res, next) {
    try {
      const id = +req.params.id;
      const role = req.user.role;

      if (role !== "admin") {
        throw { name: "bukan admin" };
      }

      if (!id) {
        throw { name: "Bad Request" };
      }

      const { name } =
        req.body;
      const category = await Category.update(
        { name },
        {
          where: { id: id },
          returning: true
        }
      );
   
      if (category[0] === 0) {
        throw { name: "Data not Found" };
      }
      res.status(200).json({
        statusCode: 200,
        message: "Data Category updated",
        category: category[1][0],
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = Controller;
