import { Schema, model } from 'mongoose';

const TodoSchema = new Schema({
    content: { type: String, required: true },
    completed: { type: Boolean, default: false }
});

export default model('Todo', TodoSchema);