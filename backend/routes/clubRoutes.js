import express from "express";
import auth from "../middleware/auth.js";
import { getAllClubs , joinClubRequests , createClub , updateClub , deleteClub} from "../controllers/web/clubcontroller.js";
import { getClubMemberships } from "../controllers/admin/membership.js";

const router = express.Router();

router.get("/", getAllClubs);

router.post("/create", auth, createClub);

router.put("/:clubId/update", auth, updateClub);

router.post("/:clubId/join", auth, joinClubRequests);

router.get("/:clubId/memberships", auth, getClubMemberships);

router.delete("/:clubId/delete", auth, deleteClub);

export default router;
