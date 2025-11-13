import { Catagories } from "../model/catagory.model.js";
import { SubCatagories } from "../model/subCatagory.model.js";
import { Products, ProductSpecification } from "../model/product.model.js";
import { supabase } from "../config/supabase.config.js";
import {connection} from "../config/db.js"
import { v4 as uuidv4 } from "uuid";
import  Orders  from "../model/orders.model.js";
import  User  from "../model/user.model.js";
import Addresses from "../model/addresses.model.js";

const addSubcatagory = async (req, res) => {
  try {
    const { sub_catagory, catagoryName } = req.body;

    //find catagory
    const catagory = await Catagories.findOne({
      where: { name: catagoryName },
    });

    //check if catagroy exists
    if (!catagory) {
      return res.status(404).json({ Message: "Catagory not found" });
    }

    const data = await SubCatagories.create({
      name: sub_catagory,
      catagory_id: catagory.id,
    });

    res.send(data);
  } catch (error) {
    console.error(error);
  }
};

const addCatagory = async (req, res) => {
  const { name } = req.body;

  if(!name)  return res.json({err:"no data recieve"})

  try {
    const result = await Catagories.create({
      name: name,
    });
  
    res.send(result);
    
  } catch (error) {
     
     
  }

};

const uploadProduct = async (req, res) => {
  const transaction = await connection.transaction(); // ✅ Start transaction
  try {
    const file = req.file;
    const { name, brand, title, weight, price, description, catagory, sub_Catagory, specification } = req.body;

    // ✅ Convert specification JSON string to array of objects
    let specsArr = [];
    if (specification) {
      const parsed = JSON.parse(specification);
      specsArr = Object.entries(parsed).map(([key, value]) => ({ key, value }));
    }

    // ✅ Check file
    if (!file) {
      return res.status(400).json({ message: "No image file provided." });
    }

    // ✅ Unique file path
    const filePath = `product-images/${uuidv4()}-${file.originalname}`;

    // ✅ Upload image
    const { data, error } = await supabase.storage
      .from("products")
      .upload(filePath, file.buffer, { contentType: file.mimetype });

    if (error) throw new Error("Supabase upload failed");

    // ✅ Public URL
    const { data: publicUrlData } = supabase.storage
      .from("products")
      .getPublicUrl(data.path);

    // ✅ Find subcategory
    const result = await Catagories.findOne({
      where: { name: catagory },
      include: [
        {
          model: SubCatagories,
          as: "subcatagories",
          where: { name: sub_Catagory },
        },
      ],
    });

    if (!result || !result.subcatagories.length) {
      return res.status(404).json({ message: "Category or Subcategory not found" });
    }

    const subCatagory_id = result.subcatagories[0].id;

    // ✅ Create product
    const newProduct = await Products.create(
      {
        id:uuidv4(),
        title,
        brand,
        name,
        price,
        product_image: publicUrlData.publicUrl,
        description,
        weight,
        subcategory_id: Number(subCatagory_id),
      },
      { transaction }
    );

    // ✅ Insert specifications with product_id
    if (specsArr.length > 0) {
      const specsWithProductId = specsArr.map((s) => ({
        ...s,
        product_id: newProduct.product_id,
      }));
      await ProductSpecification.bulkCreate(specsWithProductId, { transaction });
    }

    // ✅ Commit transaction
    await transaction.commit();

    res.status(200).json({
      message: "Product uploaded successfully!",
      product: newProduct,
      imageUrl: publicUrlData.publicUrl,
    });

  } catch (error) {
    console.error("Server error:", error);

    // ✅ Rollback transaction on failure
    if (transaction) await transaction.rollback();

    res.status(500).json({ message: "Something went wrong on the server.", error: error.message });
  }
};

const getOrders = async (req,res)=>{
    const data = await User.findOne({
      
      where:{status:"Pending"}    
    })

    if(getOrders.length === 0){
      res.status(404).json({message:"No orders found"})
    }
  
    res.send(data)
}

export {
  addCatagory,
  addSubcatagory,
  uploadProduct,
  getOrders
};
