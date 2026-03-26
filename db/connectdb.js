import mongoose from "mongoose";

const connectDB = async (DATABASE_URL) => {
    try {
        const DB_OPTION = {
            dbName: "userDB"
        }
        await mongoose.connect(DATABASE_URL, DB_OPTION)
        console.log("Connection Successful")
    }
    catch (err) {
        console.log(err)
    }
}

export default connectDB