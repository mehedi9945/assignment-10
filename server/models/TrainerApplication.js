import mongoose from 'mongoose';

const trainerApplicationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  userImage: { type: String },
  experience: { type: Number, required: true },
  specialty: { type: String, required: true },
  availableTime: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  adminFeedback: { type: String, default: '' },
  appliedAt: { type: Date, default: Date.now }
});

export default mongoose.model('TrainerApplication', trainerApplicationSchema);
