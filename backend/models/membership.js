import mongoose from "mongoose";

const membershipSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    club: { type: mongoose.Schema.Types.ObjectId, ref: 'Club', required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    requestDate: { type: Date, default: Date.now },
    approvalDate: { type: Date },
    // leaveDate: { type: Date },

});

const Membership = mongoose.model("Membership", membershipSchema);
export default Membership;