import User from '../../models/user.js';
import Membership from '../../models/membership.js';
import bcrypt from 'bcryptjs'; // Use bcryptjs for pure JS, else bcrypt
import jwt from 'jsonwebtoken';


//Get all users (admin only) // role = clubadmin
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({ role: 'club_admin' }).select('-passwordHash');
        res.status(200).json({ users });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Registration
export const register = async (req, res) => {
    try {
        console.log(req.body);
        const { name, email, password, role } = req.body;
        if (!name || !email || !password || !role) {
            return res.status(400).json({ error: 'All fields required' });
        }
        const existing = await User.findOne({ email });
        if (existing) return res.status(409).json({ error: 'Email already exists' });
        const passwordHash = await bcrypt.hash(password, 12);
        const user = new User({ name, email, role, passwordHash });
        await user.save();
        res.status(201).json({ success:true, message: 'User registered!' });
    } catch (err) {
        console.error("Registration error:", err);
        res.status(400).json({ error: err.message });
    }
};

// Login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ error: 'Invalid credentials' });
        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });
        const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '4h' });
        res.json({ user: { _id: user._id, name: user.name, email: user.email, role: user.role }, token });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Profile
export const profile = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select('-passwordHash');
        res.json(user);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Club Requests
export const clubRequests = async (req, res) => {
    try {
    // Fetch by user._id (from JWT payload)
    const userId = req.user.userId || req.user._id; // support both JWT conventions

    const requests = await Membership.find({ user: userId })
      .select("club status")
      .populate("club", "name")  // populate club name (optional, but helpful for UI)
      .lean();

    // Example result:
    // [{ club: { _id, name }, status }, ...]
    res.json({ requests });
  } catch (error) {
    res.status(500).json({ error: "Failed to get club requests" });
  }
};

// Memberships
export const memberships = async (req, res) => {
  try {
    const userMemberships = await Membership.find({ user: req.user.userId }).populate('club').lean();
    res.status(200).json({ userMemberships });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
