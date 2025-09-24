import { router } from "../app.js";
import {getProductById,getProductData,searchProduct,showProduct,order} from "../controller/user.controller.js"


router.get('/get-product-byCategory/:category/:subCategory',getProductData);
router.get('/get-product-byid/:id',getProductById)
router.get('/show-product',showProduct)
router.get('/search',searchProduct)
router.post('/order',order)

export {router};