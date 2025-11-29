import Event from '../../models/event';

// GET all events
exports.getAllEvents = async (req, res) =>{
    try {
        const events = await Event.find();
        res.json(events);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
};

// GET all events with optional club_id filter
exports.getAllEventsByClub = async (req, res) => {
  try {
    const query = req.query.club_id ? { club: req.query.club_id } : {};
    const events = await Event.find(query).populate("club", "name");
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET single event by ID
exports.getEventById = async (req, res)=>{
    try{
        const event = await Event.findById(req.params.id).populate('club_id', 'name description');
        if(!event) return res.status(404).json({error: "Event not found"});
        res.json(event);
    }catch(err){
        res.status(500).json({error: err.message})
    }
};

// POST create new event
exports.createEvent = async(req, res)=>{
    try {
        const {event_id, name, description, club_id, date, time, venue} = req.body;
        if (!event_id || !name || !description || !club_id || !date || !time || !venue) {
            return res.status(400).json({error: "All fields are required"});
        }
        const event = new event(req.body);
        await event.save();
        res.status(201).json(club);
    } catch (err) {
        res.status(400).json({error: err.message});
    }
};

// PUT update event
exports.updateEvent = async(req, res)=>{
    try {
        const event = await Event.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if(!event) return res.status(404).json({error: "Event not found"});
        res.json(event);
    } catch (err) {
        res.status(400).json({error: err.message});
    }   
};

// DELETE event
exports.deleteEvent = async(req, res)=>{
    try {
        const event = await Event.findByIdAndDelete(req.params.id);
        if (!event) return res.status(404).json({ error: "Event not found" });
        res.json({success: true});
    } catch (err) {
        res.status(400).json({error: err.message});
    }
};