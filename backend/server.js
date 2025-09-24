import dotenv from 'dotenv';
dotenv.config();
import { app } from './app.js';
import {router as adminRouter} from './router/admin.router.js';
import { router as userRouter } from './router/user.router.js';
import cors from "cors";



app.use(cors({
  origin:["http://localhost:5500","http://localhost:3000"],
  credentials:true,
}))


app.get('/', async(request,response)=>{
   res.send("hello welcome to E-commerce App");   
})

app.use('/admin',adminRouter);
app.use('/user',userRouter);



app.listen(8080,()=>{
    console.log("server is listening on 8080");
    
})