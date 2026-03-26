import mongoose from "mongoose";

const userModelSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    id : {
        type : Number,
        required : true
    },
    image : {
        type : [String]
    }
})

const userModel = mongoose.model('userlist', userModelSchema)

export default userModel