import mongoose from "mongoose";

const eventRegistrationSchema = new mongoose.Schema({
    registration_id:{ type :String, required:true, unique:true },
    event_id:{ type: mongoose.Schema.Types.ObjectId, ref: 'Event', required:true },
    user_id:{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required:true },
    registrationDate:{ type:Date, default:Date.now },
    status: { type: String, enum: ['registered', 'cancelled'], default: 'registered' },

});

const EventRegistration = mongoose.model("EventRegistration", eventRegistrationSchema);
export default EventRegistration;