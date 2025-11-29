import Membership from '../../models/membership.js';

export const getAllMemberships = async (req, res) => {
  try {
    const memberships = await Membership.find()
      .populate('user')
      .populate('club');
    res.status(200).json({ memberships });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateMembershipStatus = async (req, res) => {
  try {
    const { membershipId, decision } = req.params;
    if (!['approved', 'rejected'].includes(decision)) {
      return res.status(400).json({ error: 'Invalid decision' });
    }
    const membership = await Membership.findById(membershipId);
    if (!membership) {
      return res.status(404).json({ error: 'Membership not found' });
    }
    membership.status = decision;
    membership.approvalDate = new Date(Date.now());
    await membership.save();
    res.status(200).json({ message: `Membership ${decision}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getClubMemberships = async (req, res) => {
  try {
    const { clubId } = req.params;
    const memberships = await Membership.find({ club: clubId }).populate('user');
    res.status(200).json({ memberships });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};