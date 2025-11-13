import { Catagories } from "../model/catagory.model.js";
import { SubCatagories } from "../model/subCatagory.model.js";
import { Products, ProductSpecification } from "../model/product.model.js";
import { Orders } from "../model/orders.model.js";
import { v4 } from "uuid";
import { User } from "../model/user.model.js";
import Addresses from "../model/addresses.model.js"

const getProductData = async (req, res) => {
  try {
    const { category, subCategory } = req.params;

    const data = await Catagories.findAll({
      where: { name: category },

      include: [
        {
          model: SubCatagories,
          as: "subcatagories",
          where: { name: subCategory },
          include: [{ model: Products }],
        },
      ],
    });

    res.status(200).json({ status: "ok", data });
  } catch (error) {
    return res.status(500).json({ error });
  }
};

const showProduct = async (req, res) => {
  try {
    const products = await Products.findAll();

    // products.forEach((data,index)=>{

    //   console.log(data.price , `index:$`);

    // html = `

    //       <div style="border: 1px solid #ccc; padding: 20px; max-width: 500px;">
    //           <h1 style="color: #333;">${data.name} - b${data.brand}</h1>
    //           <img src="${data.product_image}" alt="${data.name}" style="width: 200px; display: block; margin-bottom: 10px;">
    //           <p><strong>Price:</strong> ₹${data[0].price}</p>
    //           <p><strong>Description:</strong> ${data[0].description}</p>
    //           <p><strong>Weight:</strong> ${data[0].weight}</p>
    //       </div>

    //   `;

    // })

    // console.log(products[0]);

    res.send(products);

    //   temp.forEach( (val,index)=>{
    //   temp = val[index];
    //   console.log(`brand:${val},title:${temp},price:${temp}`);

    // })

    // res.json({products:products})
  } catch (error) {
    res.status(500).json({ err: error });
  }
};

const getProductById = async (req, res) => {
  const id = Number(req.params.id);

  try {
    const data = await Products.findAll({
      where: { product_id: id },
      include: [{ model: ProductSpecification }],
    });

    if (!data) {
      return res.status(404).send("<h1>Product not found</h1>");
    }

    // Build HTML with inline CSS
    //   const html = `
    //   <!DOCTYPE html>
    //   <html>
    //   <head>
    //       <title>${data[0].title}</title>
    //   </head>
    //   <body style="font-family: Arial, sans-serif; margin: 20px;">
    //       <div style="border: 1px solid #ccc; padding: 20px; max-width: 500px;">
    //           <h1 style="color: #333;">${data[0].name} - b${data[0].brand}</h1>
    //           <img src="${data[0].product_image}" alt="${data[0].name}" style="width: 200px; display: block; margin-bottom: 10px;">
    //           <p><strong>Price:</strong> ₹${data[0].price}</p>
    //           <p><strong>Description:</strong> ${data[0].description}</p>
    //           <p><strong>Weight:</strong> ${data[0].weight}</p>

    //           <h3>Specifications:</h3>
    //           <ul style="list-style: none; padding: 0;">
    //               ${data[0]["ProductSpecifications"].map(spec => `
    //                   <li style="padding: 5px 0; border-bottom: 1px solid #eee;">
    //                       <strong>${spec.key}:</strong> ${spec.value}
    //                   </li>
    //               `).join('')}
    //           </ul>
    //       </div>
    //   </body>
    //   </html>
    //   `;
    //  res.send(html);
    res.send(data);
  } catch (error) {
    console.error(error);

    res.status(500).json({ error: error });
  }
};

const searchProduct = async (req, res) => {
  const { search, price } = req.body;

  //check if data recieved or not
  if (!search) return res.status(402).json({ Message: "No data recieved" });

  let whereCondition = {
    name: { [Op.iLike]: `%${search}%` },
  };

  //Add Price field in where condition in case if user wants to search with price filter
  if (price && !isNaN(price)) {
    whereCondition.price = { [Op.lte]: parseInt(price, 10) };
  }

  try {
    const result = await Products.findAll({
      where: whereCondition,
    });
    res.status(200).json({ Message: "ok", result: result });
  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ error: "Database query failed" });
  }
};

const order = async (req, res) => {
  try {

    const {
      // phoneNo,
      // pinCode,
      // state,
      // city,
      // address,
      // alt_Phone,
      // addressType,
      product_id,
      decode_user
    } = req.body;

    // 1. Required fields check
    if (
      ! decode_user ||
      // !pinCode ||
      // !state ||
      // !city ||
      // !address ||
      // !addressType ||
      // !phoneNo ||
      !product_id
    ) {
      return res.status(400).json({
        error: "All required fields must be filled.",
      });
    }

    // 2. Pin code validation (Indian 6-digit)
    // if (!/^\d{6}$/.test(pinCode)) {
    //   return res.status(400).json({ error: "Invalid pin code format." });
    // }

    // // 3. Alternative phone validation (if provided)
    // if (alt_Phone && !/^\d{10}$/.test(alt_Phone)) {
    //   return res
    //     .status(400)
    //     .json({ error: "Invalid alternative phone number." });
    // }

    // // 4. Address validation
    // if (address.length < 8) {
    //   return res.status(400).json({ error: "Address is too short." });
    // }

    // // 5. Address type validation
    // const validAddressTypes = ["home", "work"];
    // if (!validAddressTypes.includes(addressType.toLowerCase())) {
    //   return res
    //     .status(400)
    //     .json({ error: "Address type must be either home or work." });
    // }

    //    const avail_services =  await fetch('https://api.rapidshyp.com/rapidshyp/apis/v1/serviceabilty_check',{
    //     method:"POST",
    //       headers:{
    //         "rapidshyp-token":"4f542cb1ee499eba09448bd8b5bf6150aa05b85e88136a15ef7b73c4315132fd",
    //         "Content-Type":"application/json"
    //       },
    //       body:JSON.stringify({
    //          "Pickup_pincode": "400008",
    // "Delivery_pincode": "110003",
    // "cod": true,
    // "total_order_value": 100,
    // "weight": 0.25

    //       })

    //      })

    //     const data = await avail_services.json();

    // console.log("Courier Response:", data);

    // return res.status(200).json({
    //   message: "Order details validated successfully.",
    //   data: {
    //     name,
    //     pinCode,
    //     state,
    //     city,
    //     address,
    //     alt_Phone,
    //     landmark,
    //     addressType,
    //   },
    // });
    // res.json(data);
    // console.log("done");

      



    //Check if address exist or not
    const userAddess = await Addresses.findOne({
      attributes:['phone1','phone2','state','city','pinCode','address','addressType','FullName'],
      where:{user_id:decode_user}
    });




    if(!userAddess){
      return res.redirect(`${process.env.FRONTEND_URL}/create-address`)
      //frontend address create krke dobara ye route hit krega
    }

    // console.log(userAddess.dataValues);
    
    const payload = {
           order_id: v4(),
        name: customer_name,
        user_id: decode_user,
        ...userAddess.dataValues
    }
    
    
   console.log(payload);
   
    
    //CREATE USER ORDER
     await Orders.create(payload);

    res.status(200).json({status:true,message:"Order Created Successfully"})

     
  
  } catch (error) {
    console.log(error);

    return res
      .status(500)
      .json({ error: "Cannot create error try again" });
  }
};

const createAddress = async (req, res) => {
  const {   
     phoneNo,
      pinCode,
      FullName,
      state,
      city,
      address,
      alt_Phone,
      addressType,
      decode_user } = req.body;

  try {
    
       
    
        // 1. Required fields check
    if (
      ! decode_user ||
      ! FullName ||
      !pinCode ||
      !state ||
      !city ||
      !address ||
      !addressType ||
      !phoneNo 
    ) {
      return res.status(400).json({
        error: "All required fields must be filled.",
      });
    }

      //  2. Pin code validation (Indian 6-digit)
    if (!/^\d{6}$/.test(pinCode)) {
      return res.status(400).json({ error: "Invalid pin code format." });
    }

    // 3. Alternative phone validation (if provided)
    if (alt_Phone && !/^\d{10}$/.test(alt_Phone)) {
      return res
        .status(400)
        .json({ error: "Invalid alternative phone number." });
    }

    // 4. Address validation
    if (address.length < 8) {
      return res.status(400).json({ error: "Address is too short." });
    }

    // 5. Address type validation
    const validAddressTypes = ["home", "work"];
    if (!validAddressTypes.includes(addressType.toLowerCase())) {
      return res
        .status(400)
        .json({ error: "Address type must be either home or work." });
    }


    await Addresses.create({
        phone1: phoneNo,
        phone2: alt_Phone ? alt_Phone : null,
        state: state,
        FullName:FullName,
        city: city,
        pinCode: pinCode,
        address: address,
        addressType: addressType,
        user_id:decode_user
    })

    res.status(200).json({status:true,message:"Address creatd Successfully"})
    
  } catch (error) {
    console.error(error);
    return res.status(500).json({msg:"something went wrong"})
  }
};

export {
  getProductData,
  searchProduct,
  showProduct,
  getProductById,
  order,
  createAddress,
};
