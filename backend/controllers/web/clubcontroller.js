import Club from "../../models/club.js";
import Membership from "../../models/membership.js";

// GET all clubs
export const getAllClubs = async (req, res) => {
  try {
    const clubs = await Club.find().populate('faculty_incharge_id', 'name email');
    res.status(200).json({ clubs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET single club by ID
export const getClubById = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    if (!club) return res.status(404).json({ error: "Club not found" });
    res.json(club);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//Club join request
export const joinClubRequests = async (req, res) => {
  try {
    const clubId = req.params.clubId;
    const userId = req.user.userId || req.user._id; // Depending on your JWT payload

    // Check if club exists
    const club = await Club.findById({_id: clubId});
    if (!club) return res.status(404).json({ error: "Club not found" });

    // Prevent club admins from joining their own club
    if (
      req.user.role === "club_admin"
      && Array.isArray(club.faculty_incharge_id)
      &&club.faculty_incharge_id.map(id => id.toString()).includes(userId.toString())
    ) {
      return res.status(403).json({ error: "Club Admins cannot join their own club." });
    }

    // Prevent duplicate pending request
    const existing = await Membership.findOne({
      user: userId,
      club:clubId,
      status: "pending"
    });
    if (existing) {
      return res.status(409).json({ error: "Already requested and pending approval" });
    }

    // Create the join request
    const request = await Membership.create({
      user: userId,
      club:clubId,
      status: "pending"
    });

    await request.populate("club", "name");

    res.status(201).json({
      message: "Join request sent",
      request: {
        club: request.club._id,
        status: request.status
      }
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to send join request" });
  }
};


// Admin-only routes below

// POST create new club
export const createClub = async (req, res) => {
  try {
    const club = new Club(req.body);
    console.log("Creating club with data:", req.body);
    await club.save();
    await club.populate('faculty_incharge_id', 'name email');
    res.status(201).json(club);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// PUT update club
export const updateClub = async (req, res) => {
  try {
    const clubId = req.params.clubId;
    const { name, description, faculty_incharge_id } = req.body; // include all expected fields

    // Validate faculty_incharge_id
    if (!Array.isArray(faculty_incharge_id) || faculty_incharge_id.length === 0) {
      return res.status(400).json({ error: "At least one faculty in charge is required." });
    }

    // Prepare update object
    const updateFields = { name, description, faculty_incharge_id };
    const club = await Club.findByIdAndUpdate(
      clubId,
      updateFields,
      { new: true, runValidators: true }
    ).populate('faculty_incharge_id', 'name email'); // populate for frontend

    if (!club) {
      return res.status(404).json({ error: "Club not found." });
    }

    res.json({ message: "Club updated successfully.", club });
  } catch (error) {
    res.status(500).json({ error: "Error updating club." });
  }
};

// DELETE club
export const deleteClub = async (req, res) => {
  try {
    await Club.findByIdAndDelete(req.params.clubId);
    await Membership.deleteMany({ club: req.params.clubId });
    res.status(200).json({message: "Club and its members deleted successfully." ,success: true });
  } catch (err) {
    
    res.status(400).json({ error: err.message });
  }
};
