import { connection,DataTypes } from "../config/db.js";

const Order = connection.define('Order',{
    order_id:{
        type:DataTypes.STRING,
        unique:true,
        allowNull:false
   
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    phoneNo:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
    },
    state:{
        type:DataTypes.STRING,
        allowNull:false,
        
    },
    city:{
        type:DataTypes.STRING,
        allowNull:false
    },
    pinCode:{
        type:DataTypes.STRING,
        allowNull:false
    },
    


})