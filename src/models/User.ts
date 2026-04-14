import { Schema, model } from 'mongoose';

const userSchema = new Schema({
     username: { type: String, required: true, unique: true },
     email: { type: String, required: true, unique: true, lowercase: true },
     password: { type: String, required: true, select: false },
 }, { timestamps: true });

// Schema hook

export default model('User', userSchema);