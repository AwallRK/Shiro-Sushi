require("dotenv").config();
const express = require("express");
const app = express();
const port = process.env.PORT || 3005;
const cors = require("cors");
const Controller = require("./controllers/controller");
const authentication = require("./middlewares/authentication");
const errorHandler = require("./middlewares/errorHandler");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.post("/login", Controller.login);
app.get("/food", Controller.getAllFood);
app.get("/food/:id", Controller.getDetailFood);
app.use(authentication);
app.post("/register", Controller.register);
app.post("/food", Controller.addNewFood);
app.put("/food/:id", Controller.updateFood);
app.delete("/food/:id", Controller.deleteFood);

app.get("/categories", Controller.getAllCategory);
app.get("/categories/:id", Controller.getDetailCategory);
app.put("/categories/:id", Controller.updateCategory);
app.post("/categories", Controller.addNewCategory);
app.delete("/categories/:id", Controller.deleteCategory);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
