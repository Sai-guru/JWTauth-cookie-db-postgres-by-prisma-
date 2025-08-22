import express from 'express';
import {register,login,getAllUsers} from './routes';
import morgan from "morgan";
import cookieParser from "cookie-parser";
import {authMiddleware,adminOnly} from './middlewares/middleware'

const app  =  express();
import dotenv from 'dotenv';
dotenv.config();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());

app.use('/auth',register);
app.use('/auth',login);


//just raw check ..no logical
app.use('/AdminAuth',authMiddleware,adminOnly,getAllUsers);



app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});