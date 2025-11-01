
import mongoose from "mongoose";
import validator from 'validator'
import bcrypt from 'bcrypt'
// user modal
const {Schema} = mongoose;

const userAdmisSchema = new Schema({
    email:{
        type:String,
        toLowerCase:true,
        unique:true,
        required:true,
        validator:[validator.isEmail,'please enter a valid email'],

    },
    username:{
        type:String,
        toLowerCase:true,
        unique:true,
        required:true
    },
    phone:{
        type:String,
        toLowerCase:true,
        unique:true,
        required:true
    },
  password: {
  type: String,
  required: true,
  select: false,
  validate: [
    {
      validator: value => validator.isStrongPassword(value, {
        minLength: 4,
        minLowercase: 1,
        minUppercase: 0,
        minNumbers: 1,
        minSymbols: 1
      }),
      message: 'Password must contain at least 1 number and 1 symbol'
    }
  ]
}


},{timestamps:true});

userAdmisSchema.pre('save', async function(next) {
    if(!this.isModified('password')){
        return next();
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password,salt);
    next();
    
});

userAdmisSchema.methods.comparePassword = async function(givenPassword){
    return await bcrypt.compare(givenPassword,this.password);
};

const UserAdmis =mongoose.model('UserAdmis', userAdmisSchema);
export default UserAdmis;
