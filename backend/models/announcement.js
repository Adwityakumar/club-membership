import mongoose from "mongoose";

const announcementSchema = new mongoose.Schema({
    announcement_id:{ type :String, required:true, unique:true },
    club_id:{ type: mongoose.Schema.Types.ObjectId, ref: 'Club' },
    title:{ type :String, required:true },
    description:{ type :String, required:true },
    date:{ type:Date, required:true },
    time:{ type:String, required:true },
    author_id:{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required:true },

});

const Announcement = mongoose.model("Announcement", announcementSchema);
export default Announcement;