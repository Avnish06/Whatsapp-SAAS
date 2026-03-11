import mongoose from "mongoose";

export const db = async () => {
      try {
            await mongoose.connect(`${process.env.MONGODB_URL}`)
            console.log("Mongodb Connected Successfully")
      } catch (error) {
            console.error("Mongodb Connection error:", error)
            throw error;
      }
}