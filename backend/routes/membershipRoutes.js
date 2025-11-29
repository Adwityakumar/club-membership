import express from 'express';
import auth from '../middleware/auth.js';
import { getAllMemberships , updateMembershipStatus} from '../controllers/admin/membership.js';

const router = express.Router();

router.get('/', auth, getAllMemberships);

router.put('/:membershipId/:decision', auth, updateMembershipStatus);

export default router;