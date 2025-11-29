import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{ type :String, required:true },
    email:{ type :String, required:true, unique:true },
    passwordHash:{ type :String, required:true },
    registration_date:{ type:Date, default:Date.now },
    role: { type: String, enum: ['student','club_admin','admin'], default: 'student', required: true },

});

const User = mongoose.model("User", userSchema);
export default User;