import { connection } from "../config/db.js";
import { DataTypes } from "sequelize";
import { SubCatagories } from "./subCatagory.model.js";

const Products = connection.define("Products", {
  product_id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  brand:{
    type:DataTypes.STRING
  },
  title:{
    type:DataTypes.TEXT,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  price: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  product_image: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  weight:{
    type:DataTypes.STRING,
    allowNull:false
  },
  // subCatagory: {
  //   type: DataTypes.INTEGER,
  //   allowNull: false,
  // },
});

//Product specification table
const ProductSpecification = connection.define("ProductSpecification", {
  spec_id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  key: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  value: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});



// 2. Define the Association (This is the key step)
SubCatagories.hasMany(Products, {
  foreignKey: "subcategory_id", // This creates the `subcategory_id` foreign key in the `Product` table
  onDelete:"CASCADE"
});
Products.belongsTo(SubCatagories, {
  foreignKey: "subcategory_id", // This also defines the foreign key on the Product side
});

// Relation
Products.hasMany(ProductSpecification, { foreignKey: "product_id", onDelete: "CASCADE" });
ProductSpecification.belongsTo(Products, { foreignKey: "product_id" });

export { Products,ProductSpecification };
