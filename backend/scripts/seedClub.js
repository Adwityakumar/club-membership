import mongoose from "mongoose";
import Club from "../models/club.js"; // Adjust the path as needed

const clubsData = [
    {
        club_id: "club001",
        name: "Science Club",
        description: "A club promoting science education and experiments.",
        creationDate: new Date("2023-01-10"),
        faculty_incharge_id: [new mongoose.Types.ObjectId("68dedb53a5d70bd2c54004ac")]
    },
    {
        club_id: "club002",
        name: "Drama Club",
        description: "Building skills in acting and stagecraft with regular performances.",
        creationDate: new Date("2022-06-15"),
        faculty_incharge_id: [new mongoose.Types.ObjectId("68dedc3e3ab11f504396ab2e")]
    },
    {
        club_id: "club003",
        name: "Sports Club",
        description: "Organizing sports events and fitness training sessions.",
        creationDate: new Date("2023-03-20"),
        faculty_incharge_id: [new mongoose.Types.ObjectId("68dedc673ab11f504396ab31")]
    },
    {
        club_id: "club004",
        name: "Photography Club",
        description: "Learn photography techniques and participate in photo walks.",
        creationDate: new Date("2022-11-01"),
        faculty_incharge_id: [new mongoose.Types.ObjectId("68dedc873ab11f504396ab34")]
    },
    {
        club_id: "club005",
        name: "Literature Club",
        description: "Discussing classic and modern literature with guest speakers.",
        creationDate: new Date("2023-05-05"),
        faculty_incharge_id: [new mongoose.Types.ObjectId("68dedcaa3ab11f504396ab37")]
    }
];


const seedClubs = async () => {
    try {
        const count = await Club.countDocuments();
        if (count === 0) {
            await Club.insertMany(clubsData);
            console.log("Clubs seeded successfully!");
        } else {
            console.log("Clubs collection is not empty, skipping seeding.");
        }
    }
    catch (error) {
        console.error("Error seeding clubs:", error);
        process.exit(1);
    }
};

export default seedClubs;

