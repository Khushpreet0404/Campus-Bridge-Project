import mongoose from 'mongoose'

const db = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Database connected");
    }
    catch(err){
        console.log(err.message);
        process.exit(1);
    } 
};

export default db;