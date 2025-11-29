import mongoose from "mongoose";

const clubSchema = new mongoose.Schema({
    club_id:{ type :String, required:true, unique:true },
    name:{ type :String, required:true },
    description:{ type :String, required:true },
    creationDate:{ type:Date, default:Date.now },    
    faculty_incharge_id:[{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required:true }],
});

clubSchema.path('faculty_incharge_id').validate(function(value) {
    return value && value.length > 0;
}, 'At least one faculty in charge is required');

const Club = mongoose.model("Club", clubSchema);
export default Club;