import { router } from "../app.js";
import {addCatagory,addSubcatagory,uploadProduct,getOrders} from "../controller/admin.controller.js";
import  {upload } from '../middleware/multer.middleware.js';



router.post('/add-catagory',addCatagory);

router.post('/add-subCatagory',addSubcatagory);
router.post('/upload-product',upload.single('image'),uploadProduct);
router.get('/get-orders',getOrders);


export {router};