import mongoose from "mongoose";

try {
    await mongoose.connect(process.env.MONGO_URI!, {dbName:"Demo"})
    console.log("Mongodb Connected")
} catch(error) {
    console.error("Mongodb Connection Error:", error);
    process.exit(1);
}