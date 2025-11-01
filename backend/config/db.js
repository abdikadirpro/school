

import mongoose  from "mongoose";
import { DbURL } from "./config.js";
import chalk from 'chalk'

const connectDB = async()=>{
    try{
   // sucess
   await mongoose.connect(DbURL);
   console.log(` ${chalk.green.bold('connected to the database :',DbURL)}`)
    }catch(e){
    // error
    console.log(`error connecting to the database :${e}`);
    process.exit(1);
    }
}

export default connectDB;