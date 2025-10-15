import { connectDB } from "./lib/connectDB.js";
import { User } from "./lib/userModel.js";

export async function initRegister({ email, password, databaseURI }) {
    if (!email || !password || !databaseURI)
        throw new Error("email, password va databaseURI kiritilishi shart!");

    await connectDB(databaseURI);

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        console.log(`⚠️ Foydalanuvchi allaqachon ro‘yxatdan o‘tgan: ${email}`);
        return;
    }

    const newUser = await User.create({ email, password });
    console.log(`✅ Foydalanuvchi ro‘yxatdan o‘tkazildi: ${newUser.email}`);
}
