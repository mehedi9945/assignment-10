import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['User', 'Trainer', 'Admin'], default: 'User' },
  status: { type: String, enum: ['Active', 'Blocked'], default: 'Active' },
  image: { type: String, default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('User', userSchema);
