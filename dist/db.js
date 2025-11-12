import mongoose, { model, Schema } from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
mongoose.connect(process.env.MONGO_URL);
console.log(process.env.MONGO_URL);
const UserSchema = new Schema({
    username: { type: String, unique: true, required: true },
    password: { type: String, required: true }
});
const contentSchmea = new Schema({
    content: { type: String, required: true },
    userId: { type: mongoose.Types.ObjectId, required: true, ref: 'User' },
    link: { type: String, required: true },
    tag: [{ type: mongoose.Types.ObjectId, ref: 'Tag', required: true }]
});
export const contentModel = model('Content', contentSchmea);
export const userModel = model("User", UserSchema);
//# sourceMappingURL=db.js.map