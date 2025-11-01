
import mongoose from "mongoose";
import validator from 'validator'
import bcrypt from 'bcrypt'
// user modal
const {Schema} = mongoose;

const userSchema = new Schema({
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
   password: {
    type: String,
   
    required: true,  // fix from require
    unique: true,
    select: false,
    validate: [
        {
            validator: value => validator.isStrongPassword(value, {
                minLength: 6,
                minLowercase: 1,
                minUppercase: 0, // allow no uppercase
                minNumbers: 1,
                minSymbols: 1
            }),
            message: 'Password must contain at least 1 number and 1 symbol'
        }
    ]
}

},{timestamps:true});

userSchema.pre('save', async function(next) {
    if(!this.isModified('password')){
        return next();
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password,salt);
    next();
    
});

userSchema.methods.comparePassword = async function(givenPassword){
    return await bcrypt.compare(givenPassword,this.password);
};

const User =mongoose.model('user', userSchema);
export default User;
