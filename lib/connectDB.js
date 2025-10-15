import mongoose from "mongoose";

export async function connectDB(uri) {
    try {
        await mongoose.connect(uri);
        console.log("✅ MongoDB bilan ulanish o‘rnatildi");
    } catch (error) {
        console.error("❌ MongoDB ulanishda xatolik:", error.message);
    }
}
