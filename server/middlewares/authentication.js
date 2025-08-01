const { User } = require("../models");
const { convertToken } = require("../helpers/jwt");

async function authentication (req, res, next) {
  try {

    const { access_token } = req.headers;
    if (!access_token) {
      throw { name: "invalidToken" };
    }

    const payload = convertToken(access_token);
    const { id } = payload;
    const user = await User.findByPk(id);

    if (!user) {
      throw { name: "invalidToken" };
    }

    req.user = {
        id: user.id,
        role: user.role,
        username: user.username
    }

    next();
  } catch (err) {
    next(err)
  }
};

module.exports = authentication;
