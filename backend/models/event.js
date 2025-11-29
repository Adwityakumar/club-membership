import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
    event_id:{ type :String, required:true, unique:true },
    name:{ type :String, required:true },
    description:{ type :String, required:true },
    club_id:{ type: mongoose.Schema.Types.ObjectId, ref: 'Club', required:true },
    date:{ type:Date, required:true },
    time:{ type:String, required:true },
    venue:{ type:String, required:true },

});

const Event = mongoose.model("Event", eventSchema);
export default Event;