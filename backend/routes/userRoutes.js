import express from 'express';
import { register, login, profile ,clubRequests, memberships ,getAllUsers} from '../controllers/web/usercontroller.js';

import auth from '../middleware/auth.js';


const router = express.Router();


// Get all users (admin-only)
router.get('/', auth, getAllUsers);

// Registration
router.post('/register', register);

// Login
router.post('/login', login);

// Get own profile (protected)
router.get('/profile', auth, profile);

router.get('/clubRequests', auth, clubRequests);

router.get('/memberships', auth, memberships)



// Optionally, admin-only: get all users
// import { getAllUsers } from '../controllers/userController.js';
// router.get('/', auth, getAllUsers);

export default router;

