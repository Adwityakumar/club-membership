import 'dotenv/config';
import express from 'express';
// import helmet from 'helmet';
import cors from 'cors';
// import morgan from 'morgan';
import connectDB from './config/db.js';
// import cookieParser from 'cookie-parser';


import userRoutes from './routes/userRoutes.js';
import clubRoutes from './routes/clubRoutes.js';
// import eventRoutes from './routes/eventRoutes.js';
import membershipRoutes from './routes/membershipRoutes.js';
// import announcementRoutes from './routes/announcementRoutes.js';

// import errorHandler from './middleware/errorHandler.js';
// import rateLimiter from './middleware/rateLimiter.js';

// Connect to MongoDB
connectDB();

const app = express();
// const allowedOrigins = ['http://localhost:5173', 'http://localhost:3000'];

// Middleware
app.use(express.json());
// app.use(cookieParser());
// app.use(helmet());
app.use(cors());
// app.use(morgan('dev'));
// app.use(rateLimiter);

//Scripts
import seedAdmin from './scripts/seedAdmin.js';
import seedClubs from './scripts/seedClub.js';

seedAdmin();
seedClubs();

// Routes
app.use('/api/users', userRoutes);
app.use('/api/clubs', clubRoutes);
// app.use('/api/events', eventRoutes);
app.use('/api/memberships', membershipRoutes);
// app.use('/api/announcements', announcementRoutes);

app.get('/', (req, res) => {
  res.cookie("Name", "CookieValue");
  res.send('Cookie is running...');

});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
