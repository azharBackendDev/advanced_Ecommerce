import e from "express";

export  const app = e();
app.use(e.json());
app.use(e.urlencoded({extended:true}));

export const router = e.Router();


