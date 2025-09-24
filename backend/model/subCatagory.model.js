import { connection } from "../config/db.js";
import {Catagories} from "./catagory.model.js";
import { DataTypes } from "sequelize";

const SubCatagories = connection.define("SubCatagories",{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
    
    },
    name:{
        type:DataTypes.STRING,
        unique:true,
        allowNull:false,
    },
});

Catagories.hasMany(SubCatagories, {
  foreignKey: "catagory_id",
  as: "subcatagories"
});

SubCatagories.belongsTo(Catagories, {
  foreignKey: "catagory_id",
  as: "catagory"
});

export {SubCatagories};


